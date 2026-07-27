import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-8 py=32">

      <div className="absolute inset-0 z-0">
        <Image
          src="/knight4.png"
          alt="Knight"
          fill
          className="object-cover opacity-10 brightness-75"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0b1628]/40 to-[#050b14]/90" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 10%, rgba(5,11,20,0.9) 100%)",
          }}
        />
      </div>


      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center pt-70">


        <h1 className="max-w-4xl text-5xl font-black md:text-6xl leading-tight">

          Freedom is not a privilege.

          <br />

          <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
            It's your right.
          </span>

        </h1>


        <p className="mt-8 max-w-2xl text-lg text-gray-400">
          MEC VPN protects your connection with powerful encryption,
          private servers and modern security technology.
        </p>


        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <button className="rounded-xl bg-emerald-400 px-10 py-4 font-bold text-black shadow-[0_0_25px_rgba(16,255,180,0.5)] hover:shadow-[0_0_40px_rgba(16,255,180,0.8)] transition">
            Get MEC VPN
          </button>


          <button className="rounded-xl border border-gray-700 px-10 py-4">
            Learn More
          </button>

        </div>


        <div className="mt-20 grid w-full gap-5 md:grid-cols-3">


          <div className="rounded-2xl border border-gray-700 p-6 shadow-[0_0_30px_rgba(16,185,129,0.08)]">
            <div className="text-4xl font-bold text-emerald-400">
              99.9%
            </div>
            <p className="mt-2 text-gray-400">
              Server uptime
            </p>
          </div>


          <div className="rounded-2xl border border-gray-700 p-6 shadow-[0_0_30px_rgba(16,185,129,0.08)]">
            <div className="text-4xl font-bold text-emerald-400">
              20+
            </div>
            <p className="mt-2 text-gray-400">
              Global locations
            </p>
          </div>


          <div className="rounded-2xl border border-gray-700 p-6 shadow-[0_0_30px_rgba(16,185,129,0.08)]">
            <div className="text-4xl font-bold text-emerald-400">
              24/7
            </div>
            <p className="mt-2 text-gray-400">
              Support
            </p>
          </div>


        </div>


      </div>

    </section>
  );
}