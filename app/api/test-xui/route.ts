import { NextResponse } from "next/server";
import { getXuiInbounds } from "@/lib/xui";

export async function GET() {
  try {
    const inbounds = await getXuiInbounds();

    return NextResponse.json({
      success: true,
      count: inbounds.length,
      inbounds: inbounds.map((inbound) => ({
        id: inbound.id,
        remark: inbound.remark,
        protocol: inbound.protocol,
        port: inbound.port,
        enable: inbound.enable,
      })),
    });
  } catch (error) {
    console.error("3X-UI test failed:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown 3X-UI error",
      },
      { status: 500 },
    );
  }
}