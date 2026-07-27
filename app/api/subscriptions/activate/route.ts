import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

import { activateSubscription } from "@/lib/services/activate-subscription";

function isValidSecret(receivedSecret: string | null) {
  const expectedSecret = process.env.XUI_TEST_SECRET;

  if (!expectedSecret || !receivedSecret) {
    return false;
  }

  const receivedBuffer = Buffer.from(receivedSecret);
  const expectedBuffer = Buffer.from(expectedSecret);

  if (receivedBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(receivedBuffer, expectedBuffer);
}

export async function POST(request: Request) {
  try {
    const secret = request.headers.get("x-mec-admin-secret");

    if (!isValidSecret(secret)) {
      return NextResponse.json(
        { error: "Доступ запрещён" },
        { status: 403 },
      );
    }

    const body = await request.json();

    const userId =
      typeof body.userId === "string" ? body.userId.trim() : "";

    const planId =
      typeof body.planId === "string" ? body.planId.trim() : "";

    const inboundId =
      typeof body.inboundId === "number"
        ? body.inboundId
        : Number(body.inboundId);

    const deviceName =
      typeof body.deviceName === "string"
        ? body.deviceName.trim()
        : undefined;

    const platform =
      typeof body.platform === "string"
        ? body.platform.trim()
        : undefined;

    if (!userId || !planId) {
      return NextResponse.json(
        { error: "Необходимо указать userId и planId" },
        { status: 400 },
      );
    }

    if (!Number.isInteger(inboundId) || inboundId <= 0) {
      return NextResponse.json(
        { error: "Некорректный inboundId" },
        { status: 400 },
      );
    }

    const result = await activateSubscription({
      userId,
      planId,
      inboundId,
      deviceName,
      platform,
    });

    return NextResponse.json(
      {
        success: true,
        message: "VPN-подписка успешно активирована",
        subscription: {
          id: result.subscription.id,
          status: result.subscription.status,
          startedAt: result.subscription.startedAt,
          expiresAt: result.subscription.expiresAt,
        },
        device: {
          id: result.device.id,
          name: result.device.name,
          platform: result.device.platform,
          inboundId: result.device.inboundId,
        },
        plan: {
          id: result.plan.id,
          name: result.plan.name,
          durationDays: result.plan.durationDays,
          deviceLimit: result.plan.deviceLimit,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Subscription activation error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Не удалось активировать подписку";

    return NextResponse.json(
      { error: message },
      { status: 500 },
    );
  }
}
