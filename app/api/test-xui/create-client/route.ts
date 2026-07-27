import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createVlessClient } from "@/lib/xui";

const TEST_SECRET = process.env.XUI_TEST_SECRET;

type RequestBody = {
  userId?: string;
  name?: string;
  email?: string;
  inboundId?: number;
};

export async function POST(request: NextRequest) {
  try {
    if (!TEST_SECRET) {
      throw new Error("XUI_TEST_SECRET is missing");
    }

    const suppliedSecret = request.headers.get("x-test-secret");

    if (suppliedSecret !== TEST_SECRET) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const body = (await request.json()) as RequestBody;

    const userId = body.userId?.trim();
    const name = body.name?.trim() || "Новое устройство";
    const inboundId = body.inboundId ?? 1;

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "userId is required",
        },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        email: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User was not found",
        },
        { status: 404 },
      );
    }

    const clientEmail =
      body.email?.trim() ||
      `${user.id}-${Date.now()}@mecvpn.local`;

    const existingDevice = await prisma.device.findUnique({
      where: {
        email: clientEmail,
      },
    });

    if (existingDevice) {
      return NextResponse.json(
        {
          success: false,
          error: "A device with this email already exists",
        },
        { status: 409 },
      );
    }

    const expiryTime =
      Date.now() + 30 * 24 * 60 * 60 * 1000;

    const xuiClient = await createVlessClient({
      inboundId,
      email: clientEmail,
      expiryTime,
      totalBytes: 0,
      limitIp: 1,
    });

    const device = await prisma.device.create({
      data: {
        userId: user.id,
        name,
        uuid: xuiClient.uuid,
        email: xuiClient.email,
        subId: xuiClient.subId || null,
        inboundId: xuiClient.inboundId,
        expiresAt: new Date(xuiClient.expiryTime),
      },
    });

    return NextResponse.json({
      success: true,
      device: {
        id: device.id,
        userId: device.userId,
        name: device.name,
        uuid: device.uuid,
        email: device.email,
        subId: device.subId,
        inboundId: device.inboundId,
        expiresAt: device.expiresAt,
        createdAt: device.createdAt,
      },
    });
  } catch (error) {
    console.error("Create VPN client failed:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown client creation error",
      },
      { status: 500 },
    );
  }
}