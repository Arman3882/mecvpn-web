import { FaApple, FaWindows, FaAndroid } from "react-icons/fa6";

const platforms = [
  {
    name: "iOS",
    note: "iPhone & iPad",
    icon: FaApple,
  },
  {
    name: "Android",
    note: "Phones & tablets",
    icon: FaAndroid,
  },
  {
    name: "Windows",
    note: "Windows 10 / 11",
    icon: FaWindows,
  },
  {
    name: "macOS",
    note: "Intel & Apple Silicon",
    icon: FaApple,
  },
];

export default function Download() {
  return (
    <section id="download" className="bg-[#050b14] px-8 py-24">
      <div className="mx-auto max-w-6xl">

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Download
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Protect every device
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Install MEC VPN on your favorite platform and connect in seconds.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform) => {
            const Icon = platform.icon;

            return (
              <button
                key={platform.name}
                className="group rounded-2xl border border-gray-800 bg-[#0b1118] p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-[0_0_35px_rgba(16,255,180,0.15)]"
              >
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-400/20">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-semibold">
                  {platform.name}
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {platform.note}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-400 transition-all duration-300 group-hover:gap-3">
                  Download
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}