import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { verifySessionToken } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("mec_session")?.value;

  if (!token) {
    redirect("/login");
  }

  const session = await verifySessionToken(token);

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.userId,
    },
    select: {
      id: true,
      email: true,
      createdAt: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              MEC VPN
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Личный кабинет
            </h1>

            <p className="mt-2 text-slate-400">
              Добро пожаловать, {user.email}
            </p>
          </div>

          <LogoutButton />
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Подписка</p>

            <h2 className="mt-3 text-xl font-semibold">
              Нет активной подписки
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Выберите подходящий тариф для подключения VPN.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Устройства</p>

            <h2 className="mt-3 text-3xl font-bold">0</h2>

            <p className="mt-2 text-sm text-slate-500">
              Подключённые устройства появятся здесь.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Статус VPN</p>

            <h2 className="mt-3 text-xl font-semibold text-slate-300">
              Не подключён
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Конфигурация пока не создана.
            </p>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Данные аккаунта</h2>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <span className="text-slate-400">Email</span>
              <span>{user.email}</span>
            </div>

            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <span className="text-slate-400">Дата регистрации</span>
              <span>
                {user.createdAt.toLocaleDateString("ru-RU")}
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}