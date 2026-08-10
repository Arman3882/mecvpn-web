import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  CalendarDays,
  Laptop,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import Logo from "@/components/Logo";
import { verifySessionToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import LogoutButton from "./LogoutButton";
import VpnConfigCard from "./VpnConfigCard";

function formatDate(date: Date | null) {
  if (!date) {
    return "No expiration";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getDaysLeft(expiresAt: Date | null) {
  if (!expiresAt) {
    return null;
  }

  const difference =
    expiresAt.getTime() - Date.now();

  return Math.max(
    0,
    Math.ceil(
      difference / (1000 * 60 * 60 * 24),
    ),
  );
}

export default async function DashboardPage() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get("mec_session")?.value;

  if (!token) {
    redirect("/login");
  }

  const session =
    await verifySessionToken(token);

  if (!session) {
    redirect("/login");
  }

  const now = new Date();

  const user = await prisma.user.findUnique({
    where: {
      id: session.userId,
    },

    select: {
      id: true,
      email: true,
      createdAt: true,

      subscriptions: {
        where: {
          status: "ACTIVE",

          OR: [
            {
              expiresAt: null,
            },
            {
              expiresAt: {
                gt: now,
              },
            },
          ],
        },

        include: {
          planRef: true,

          devices: {
            select: {
              id: true,
            },
          },
        },

        orderBy: {
          createdAt: "desc",
        },

        take: 1,
      },
    },
  });

  if (!user) {
    redirect("/login");
  }

  const subscription =
    user.subscriptions[0] ?? null;

  const deviceCount =
    subscription?.devices.length ?? 0;

  const deviceLimit =
    subscription?.planRef?.deviceLimit ?? 0;

  const daysLeft = getDaysLeft(
    subscription?.expiresAt ?? null,
  );

  const planName =
    subscription?.planRef?.name ??
    subscription?.plan ??
    "No active subscription";

  const planDescription =
    subscription?.planRef?.description ??
    "High-speed encrypted protection with MEC VPN.";

  const registrationDate =
    user.createdAt.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050b14] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-280px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-400/[0.06] blur-[150px]" />

        <div className="absolute bottom-[-300px] right-[-200px] h-[600px] w-[600px] rounded-full bg-cyan-400/[0.04] blur-[160px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,11,20,0.72)_100%)]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#050b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <Logo />

          <nav className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <span className="font-semibold text-emerald-300">
              Dashboard
            </span>

            <a
              href="/#download"
              className="transition hover:text-white"
            >
              Download
            </a>

            <a
              href="/#support"
              className="transition hover:text-white"
            >
              Support
            </a>
          </nav>

          <LogoutButton />
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        {/* Welcome */}
        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">
            MEC VPN Dashboard
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Welcome back.
          </h1>

          <p className="mt-3 max-w-2xl break-all text-gray-400">
            Signed in as{" "}
            <span className="text-gray-200">
              {user.email}
            </span>
          </p>
        </section>

        {/* Subscription hero */}
        <section
          className={`relative mt-9 overflow-hidden rounded-3xl border p-6 shadow-[0_0_50px_rgba(16,185,129,0.07)] sm:p-8 ${
            subscription
              ? "border-emerald-400/25 bg-gradient-to-br from-emerald-400/[0.09] via-[#091522] to-[#07111c]"
              : "border-gray-800 bg-gradient-to-br from-white/[0.025] via-[#091522] to-[#07111c]"
          }`}
        >
          {subscription ? (
            <div className="absolute right-[-120px] top-[-120px] h-[360px] w-[360px] rounded-full bg-emerald-400/10 blur-[110px]" />
          ) : null}

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] ${
                  subscription
                    ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                    : "border-gray-700 bg-black/20 text-gray-400"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    subscription
                      ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
                      : "bg-gray-500"
                  }`}
                />

                {subscription
                  ? "Protected"
                  : "Not connected"}
              </div>

              <p className="mt-6 text-sm text-gray-400">
                Current plan
              </p>

              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                {planName}
              </h2>

              <p className="mt-3 max-w-lg text-gray-400">
                {subscription
                  ? planDescription
                  : "Choose a MEC VPN plan to activate encrypted protection and connect your devices."}
              </p>

              {!subscription ? (
                <a
                  href="/#pricing"
                  className="mt-6 inline-flex rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black shadow-[0_0_25px_rgba(16,255,180,0.28)] transition hover:bg-emerald-300"
                >
                  Choose a plan
                </a>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[380px]">
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Devices
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {deviceCount}

                  {subscription &&
                  deviceLimit > 0 ? (
                    <span className="text-base text-gray-500">
                      {" "}
                      / {deviceLimit}
                    </span>
                  ) : null}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Remaining
                </p>

                <p
                  className={`mt-2 font-bold ${
                    subscription
                      ? "text-xl text-emerald-300"
                      : "text-lg text-gray-400"
                  }`}
                >
                  {subscription
                    ? daysLeft !== null
                      ? `${daysLeft} days`
                      : "Unlimited"
                    : "Inactive"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Status cards */}
        <section className="mt-5 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-gray-800 bg-[#08111d]/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                VPN Status
              </p>

              <ShieldCheck
                size={20}
                className={
                  subscription
                    ? "text-emerald-400"
                    : "text-gray-500"
                }
              />
            </div>

            <p
              className={`mt-4 text-xl font-bold ${
                subscription
                  ? "text-emerald-300"
                  : "text-gray-300"
              }`}
            >
              {subscription
                ? "Active"
                : "Not connected"}
            </p>
          </article>

          <article className="rounded-2xl border border-gray-800 bg-[#08111d]/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Devices
              </p>

              <Laptop
                size={20}
                className="text-emerald-400"
              />
            </div>

            <p className="mt-4 text-xl font-bold">
              {subscription &&
              deviceLimit > 0
                ? `${deviceCount} / ${deviceLimit}`
                : deviceCount}
            </p>
          </article>

          <article className="rounded-2xl border border-gray-800 bg-[#08111d]/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Expiration
              </p>

              <CalendarDays
                size={20}
                className="text-emerald-400"
              />
            </div>

            <p className="mt-4 text-xl font-bold">
              {subscription
                ? formatDate(
                    subscription.expiresAt,
                  )
                : "—"}
            </p>
          </article>
        </section>

        {/* Functional VPN area */}
        {subscription ? (
          <section className="mt-10">
            <div className="mb-6">
              <h2 className="text-2xl font-black">
                My Devices
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your devices, VPN locations and
                connection configurations.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-800 bg-[#08111d]/80 p-4 shadow-[0_0_40px_rgba(16,185,129,0.04)] sm:p-6">
              <VpnConfigCard />
            </div>
          </section>
        ) : (
          <section className="mt-10 rounded-3xl border border-dashed border-gray-800 bg-[#08111d]/50 px-6 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-800 bg-black/20">
              <Laptop
                size={25}
                className="text-gray-500"
              />
            </div>

            <h2 className="mt-5 text-xl font-black">
              No active subscription
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              After activating a plan, device management,
              VPN locations, QR codes and configurations
              will appear here.
            </p>

            <a
              href="/#pricing"
              className="mt-6 inline-flex rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black shadow-[0_0_25px_rgba(16,255,180,0.25)] transition hover:bg-emerald-300"
            >
              Choose a plan
            </a>
          </section>
        )}

        {/* Account */}
        <section className="mt-10">
          <h2 className="text-2xl font-black">
            Account
          </h2>

          <div className="mt-6 overflow-hidden rounded-3xl border border-gray-800 bg-[#08111d]/80">
            <div className="flex flex-col gap-4 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 bg-black/20">
                  <Mail
                    size={18}
                    className="text-emerald-400"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Email
                  </p>

                  <p className="mt-1 break-all font-semibold">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 bg-black/20">
                  <UserRound
                    size={18}
                    className="text-emerald-400"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Registration date
                  </p>

                  <p className="mt-1 font-semibold">
                    {registrationDate}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                Account active
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
