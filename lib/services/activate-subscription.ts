import { randomUUID } from "node:crypto";

import { prisma } from "@/lib/prisma";
import { createVlessClient } from "@/lib/xui";

type ActivateSubscriptionInput = {
  userId: string;
  planId: string;
  inboundId: number;
  deviceName?: string;
  platform?: string;
};

export async function activateSubscription(
  input: ActivateSubscriptionInput,
) {
  const user = await prisma.user.findUnique({
    where: {
      id: input.userId,
    },
    select: {
      id: true,
      email: true,
    },
  });

  if (!user) {
    throw new Error("Пользователь не найден");
  }

  const plan = await prisma.plan.findFirst({
    where: {
      id: input.planId,
      isActive: true,
    },
  });

  if (!plan) {
    throw new Error("Активный тариф не найден");
  }

  const startedAt = new Date();
  const expiresAt = new Date(startedAt);

  expiresAt.setUTCDate(
    expiresAt.getUTCDate() + plan.durationDays,
  );

  const xuiEmail = [
    user.id,
    Date.now(),
    randomUUID().slice(0, 8),
  ].join("-");

  const createdClient = await createVlessClient({
    inboundId: input.inboundId,
    email: xuiEmail,
    expiryTime: expiresAt.getTime(),
    limitIp: plan.deviceLimit,
  });

  try {
    return await prisma.$transaction(async (tx) => {
      const subscription = await tx.subscription.create({
        data: {
          userId: user.id,

          // Старое поле пока оставляем заполненным
          // для совместимости с текущей базой.
          plan: plan.name,

          planId: plan.id,
          status: "ACTIVE",
          startedAt,
          expiresAt,
        },
      });

      const device = await tx.device.create({
        data: {
          userId: user.id,
          subscriptionId: subscription.id,
          name: input.deviceName?.trim() || "Основное устройство",
          platform: input.platform?.trim() || null,
          uuid: createdClient.uuid,
          email: createdClient.email,
          subId: createdClient.subId || null,
          inboundId: createdClient.inboundId,
          expiresAt,
        },
      });

      return {
        subscription,
        device,
        plan,
      };
    });
  } catch (error) {
    console.error(
      "VPN-клиент создан в 3X-UI, но сохранение в базе не удалось:",
      {
        userId: user.id,
        xuiEmail,
        uuid: createdClient.uuid,
        error,
      },
    );

    throw new Error(
      "Клиент создан в 3X-UI, но сохранить подписку в базе не удалось",
    );
  }
}
