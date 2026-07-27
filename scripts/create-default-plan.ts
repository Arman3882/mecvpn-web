import { prisma } from "../lib/prisma";

async function main() {
  const plan = await prisma.plan.upsert({
    where: {
      name: "MEC Premium",
    },
    update: {
      description: "VPN-подписка на 30 дней",
      durationDays: 30,
      deviceLimit: 1,
      priceCents: 500,
      currency: "USD",
      isActive: true,
    },
    create: {
      name: "MEC Premium",
      description: "VPN-подписка на 30 дней",
      durationDays: 30,
      deviceLimit: 1,
      priceCents: 500,
      currency: "USD",
      isActive: true,
    },
  });

  console.log("Тариф готов:");
  console.log(plan);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
