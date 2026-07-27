import { prisma } from "../lib/prisma";

async function main() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      role: true,
    },
  });

  const plans = await prisma.plan.findMany({
    select: {
      id: true,
      name: true,
      durationDays: true,
      deviceLimit: true,
      isActive: true,
    },
  });

  console.log("\nПользователи:");
  console.table(users);

  console.log("\nТарифы:");
  console.table(plans);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
