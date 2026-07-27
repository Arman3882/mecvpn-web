import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-[#050b14] px-8 py-16">
      <div className="mx-auto max-w-6xl">

        <div className="rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#101923] to-[#071018] p-10 text-center shadow-[0_0_40px_rgba(16,255,180,0.08)]">

          <div className="mb-6 flex justify-center">
            <Logo />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-400/80">
            Secure • Private • Unlimited
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Your privacy.
            <br />
            Your freedom.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Join MEC VPN and protect your digital life with a secure,
            private and powerful connection.
          </p>

          <button className="mt-8 rounded-xl bg-emerald-400 px-10 py-4 font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-emerald-300 hover:shadow-[0_0_35px_rgba(16,255,180,0.6)] active:scale-95">
            Get MEC VPN
          </button>

        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-gray-800 pt-8 text-sm text-gray-500 md:flex-row">

          <div>
            © 2026 MEC VPN. All rights reserved.
          </div>

          <div className="flex gap-6">

            <a
              href="#"
              className="transition-colors duration-300 hover:text-emerald-400"
            >
              Privacy
            </a>

            <a
              href="#"
              className="transition-colors duration-300 hover:text-emerald-400"
            >
              Terms
            </a>

            <a
              href="#"
              className="transition-colors duration-300 hover:text-emerald-400"
            >
              Support
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}