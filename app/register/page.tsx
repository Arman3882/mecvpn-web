"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Globe2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Пароли не совпадают");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Ошибка регистрации");
        return;
      }

      setMessage("Регистрация прошла успешно");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch {
      setMessage("Не удалось подключиться к серверу");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#03090f] text-white">
      {/* MEC VPN auth background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/IMG_0403.png')",
          }}
        />

        {/* Dark layer keeps the forms readable */}
        <div className="absolute inset-0 bg-[#02070c]/55" />

        {/* Emerald atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(3,9,15,0.05)_0%,rgba(3,9,15,0.28)_52%,rgba(2,7,12,0.80)_100%)]" />

        {/* Edge shading */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#02070c]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#02070c]/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[760px] flex-col items-center px-4 py-8 sm:px-6 sm:py-10">
        {/* Brand */}
        <header className="mb-7 text-center sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-400/10 shadow-[0_0_28px_rgba(16,255,180,0.16)]">
              <ShieldCheck
                size={28}
                className="text-emerald-400"
              />
            </span>

            <span className="text-3xl font-black tracking-tight sm:text-[34px]">
              MEC{" "}
              <span className="text-emerald-400">
                VPN
              </span>
            </span>
          </Link>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.32em] text-emerald-300 sm:text-xs">
            Secure • Private • Unlimited
          </p>
        </header>

        {/* Register card */}
        <section className="w-full max-w-[520px] rounded-[28px] border border-emerald-400/65 bg-[#06121c]/92 px-6 py-8 shadow-[0_0_15px_rgba(52,211,153,0.24),0_0_55px_rgba(16,185,129,0.14),inset_0_0_34px_rgba(16,185,129,0.025)] backdrop-blur-xl sm:px-9 sm:py-9">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/[0.07] shadow-[0_0_24px_rgba(52,211,153,0.15)]">
            <ShieldCheck
              size={29}
              className="text-emerald-400"
            />
          </div>

          <div className="mt-6 text-center">
            <h1 className="text-[30px] font-black tracking-tight sm:text-[34px]">
              Create account
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Join MEC VPN and protect your freedom
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Email
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#030a10]/85 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-400/60 focus:shadow-[0_0_15px_rgba(52,211,153,0.08)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                  minLength={8}
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#030a10]/85 py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-400/60 focus:shadow-[0_0_15px_rgba(52,211,153,0.08)]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (current) => !current,
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-emerald-300"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Minimum 8 characters
              </p>
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Confirm password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  id="confirm-password"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(
                      event.target.value,
                    )
                  }
                  required
                  minLength={8}
                  placeholder="Confirm your password"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#030a10]/85 py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-400/60 focus:shadow-[0_0_15px_rgba(52,211,153,0.08)]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (current) => !current,
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-emerald-300"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3.5 font-bold text-black shadow-[0_0_22px_rgba(16,255,180,0.43),0_0_52px_rgba(16,185,129,0.16)] transition duration-300 hover:bg-emerald-300 hover:shadow-[0_0_30px_rgba(16,255,180,0.66),0_0_70px_rgba(16,185,129,0.22)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="relative flex w-full items-center justify-center">
                {isLoading
                  ? "Creating account..."
                  : "Create account"}

                {!isLoading && (
                  <ArrowRight
                    size={19}
                    className="absolute right-1 transition-transform group-hover:translate-x-1"
                  />
                )}
              </span>
            </button>
          </form>

          {message && (
            <p className="mt-5 rounded-xl border border-white/10 bg-black/25 p-3 text-sm text-gray-300">
              {message}
            </p>
          )}

          <div className="mt-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
              or
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            className="mt-5 w-full rounded-xl border border-emerald-400/45 bg-[#030a10]/75 px-5 py-3.5 font-semibold text-gray-100 transition hover:border-emerald-300/70 hover:bg-emerald-400/[0.045] hover:shadow-[0_0_20px_rgba(16,185,129,0.10)]"
          >
            Continue with GitHub
          </button>

          <p className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              Sign in
            </Link>
          </p>
        </section>

        {/* Trust bar */}
        <section className="mt-7 grid w-full grid-cols-2 overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#061018]/70 shadow-[0_0_30px_rgba(16,185,129,0.03)] backdrop-blur-lg sm:grid-cols-4">
          <div className="flex min-h-[106px] flex-col items-center justify-center border-b border-r border-white/[0.07] px-3 py-4 text-center sm:border-b-0">
            <LockKeyhole
              size={25}
              className="text-emerald-400"
            />
            <p className="mt-3 text-xs leading-4 text-gray-300">
              Military Grade
              <br />
              Encryption
            </p>
          </div>

          <div className="flex min-h-[106px] flex-col items-center justify-center border-b border-white/[0.07] px-3 py-4 text-center sm:border-b-0 sm:border-r">
            <Globe2
              size={27}
              className="text-emerald-400"
            />
            <p className="mt-3 text-xs leading-4 text-gray-300">
              20+
              <br />
              Global Locations
            </p>
          </div>

          <div className="flex min-h-[106px] flex-col items-center justify-center border-r border-white/[0.07] px-3 py-4 text-center">
            <Zap
              size={27}
              className="text-emerald-400"
            />
            <p className="mt-3 text-xs leading-4 text-gray-300">
              High Speed
              <br />
              Servers
            </p>
          </div>

          <div className="flex min-h-[106px] flex-col items-center justify-center px-3 py-4 text-center">
            <ShieldCheck
              size={27}
              className="text-emerald-400"
            />
            <p className="mt-3 text-xs leading-4 text-gray-300">
              No Logs
              <br />
              Policy
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
