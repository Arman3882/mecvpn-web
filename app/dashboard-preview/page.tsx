import {
  CalendarDays,
  Laptop,
  MapPin,
  Plus,
  ShieldCheck,
  Signal,
} from "lucide-react";

import Logo from "@/components/Logo";

const devices = [
  {
    name: "Samsung S24",
    platform: "Android",
    location: "Amsterdam",
    country: "Netherlands",
    flag: "🇳🇱",
    status: "Protected",
  },
  {
    name: "MacBook Pro",
    platform: "macOS",
    location: "Frankfurt",
    country: "Germany",
    flag: "🇩🇪",
    status: "Protected",
  },
];

export default function DashboardPreviewPage() {
  return (
    <main className="min-h-screen bg-[#050b14] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-280px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-400/[0.06] blur-[150px]" />
        <div className="absolute bottom-[-300px] right-[-200px] h-[600px] w-[600px] rounded-full bg-cyan-400/[0.04] blur-[160px]" />
      </div>

      <header className="relative z-10 border-b border-white/[0.06] bg-[#050b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Logo />

          <nav className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <span className="font-semibold text-emerald-300">
              Dashboard
            </span>
            <span>Download</span>
            <span>Support</span>
          </nav>

          <button className="rounded-xl border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-gray-500 hover:text-white">
            Log out
          </button>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-14">
        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">
            MEC VPN Dashboard
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Welcome back.
          </h1>

          <p className="mt-3 max-w-2xl text-gray-400">
            Manage your subscription, protected devices and VPN connection.
          </p>
        </section>

        <section className="relative mt-9 overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.09] via-[#091522] to-[#07111c] p-8 shadow-[0_0_50px_rgba(16,185,129,0.08)]">
          <div className="absolute right-[-120px] top-[-120px] h-[360px] w-[360px] rounded-full bg-emerald-400/10 blur-[110px]" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                Protected
              </div>

              <p className="mt-6 text-sm text-gray-400">
                Current plan
              </p>

              <h2 className="mt-2 text-4xl font-black">
                MEC Premium
              </h2>

              <p className="mt-3 max-w-lg text-gray-400">
                High-speed encrypted protection with access to all premium locations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[380px]">
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Devices
                </p>
                <p className="mt-2 text-2xl font-bold">
                  2 <span className="text-base text-gray-500">/ 5</span>
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Remaining
                </p>
                <p className="mt-2 text-2xl font-bold text-emerald-300">
                  24 days
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-gray-800 bg-[#08111d]/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">VPN Status</p>
              <ShieldCheck size={20} className="text-emerald-400" />
            </div>
            <p className="mt-4 text-xl font-bold text-emerald-300">
              Active
            </p>
          </article>

          <article className="rounded-2xl border border-gray-800 bg-[#08111d]/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Devices</p>
              <Laptop size={20} className="text-emerald-400" />
            </div>
            <p className="mt-4 text-xl font-bold">2 / 5</p>
          </article>

          <article className="rounded-2xl border border-gray-800 bg-[#08111d]/80 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Expiration</p>
              <CalendarDays size={20} className="text-emerald-400" />
            </div>
            <p className="mt-4 text-xl font-bold">Sep 3, 2026</p>
          </article>
        </section>

        <section className="mt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-black">My Devices</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage devices protected by MEC VPN.
              </p>
            </div>

            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black shadow-[0_0_25px_rgba(16,255,180,0.3)] transition hover:bg-emerald-300">
              <Plus size={18} />
              Add device
            </button>
          </div>

          <div className="mt-6 grid gap-4">
            {devices.map((device, index) => (
              <article
                key={device.name}
                className={`rounded-2xl border p-5 transition ${
                  index === 0
                    ? "border-emerald-400/40 bg-emerald-400/[0.05] shadow-[0_0_30px_rgba(16,185,129,0.06)]"
                    : "border-gray-800 bg-[#08111d]/80"
                }`}
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-700 bg-white/[0.03]">
                      <Laptop size={22} className="text-emerald-400" />
                    </div>

                    <div>
                      <h3 className="font-bold">{device.name}</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {device.platform}
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                        <MapPin size={14} />
                        {device.flag} {device.country} · {device.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      {device.status}
                    </span>

                    <button className="rounded-xl border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-gray-500">
                      Get Config
                    </button>

                    <button className="rounded-xl border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-gray-500">
                      Change Location
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-3xl border border-gray-800 bg-[#07111c]/80 p-7">
            <p className="text-sm text-gray-500">Selected device</p>
            <h2 className="mt-2 text-2xl font-black">Samsung S24</h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-800 bg-black/20 p-5">
                <p className="text-sm text-gray-500">Location</p>
                <p className="mt-2 font-bold">🇳🇱 Amsterdam</p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-black/20 p-5">
                <p className="text-sm text-gray-500">Connection</p>
                <p className="mt-2 flex items-center gap-2 font-bold text-emerald-300">
                  <Signal size={16} />
                  Ready
                </p>
              </div>
            </div>

            <button className="mt-6 w-full rounded-xl bg-emerald-400 py-3.5 font-bold text-black shadow-[0_0_25px_rgba(16,255,180,0.25)] transition hover:bg-emerald-300">
              Download configuration
            </button>
          </article>

          <article className="rounded-3xl border border-gray-800 bg-[#07111c]/80 p-7">
            <p className="text-sm text-gray-500">Server performance</p>

            <div className="mt-5">
              <p className="text-3xl font-black">42 ms</p>
              <p className="mt-1 text-sm text-emerald-300">Excellent latency</p>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-gray-800">
              <div className="h-full w-[28%] rounded-full bg-emerald-400" />
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Amsterdam · MEC Netherlands #1
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
