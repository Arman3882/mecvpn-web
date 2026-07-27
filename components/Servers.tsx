const servers = [
  { flag: "🇩🇪", country: "Germany", city: "Frankfurt", ping: "18 ms" },
  { flag: "🇳🇱", country: "Netherlands", city: "Amsterdam", ping: "24 ms" },
  { flag: "🇫🇮", country: "Finland", city: "Helsinki", ping: "31 ms" },
  { flag: "🇺🇸", country: "United States", city: "New York", ping: "82 ms" },
];

export default function Servers() {
  return (
    <section className="bg-[#050b14] px-8 py-24">
      <div className="mx-auto max-w-6xl rounded-3xl border border-gray-800 bg-[#0b1118] p-8 md:p-12">

        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Global Network
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Fast routes worldwide
            </h2>
          </div>

          <p className="max-w-xl text-gray-400">
            Choose a reliable location and get a stable connection for everyday use.
          </p>
        </div>

        {/* Statistics */}
        <div className="mb-10 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-gray-800 bg-[#080d13] p-6 text-center">
            <div className="text-3xl font-bold text-emerald-400">
              120+
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Servers
            </div>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#080d13] p-6 text-center">
            <div className="text-3xl font-bold text-emerald-400">
              65+
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Countries
            </div>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#080d13] p-6 text-center">
            <div className="text-3xl font-bold text-emerald-400">
              99.9%
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Uptime
            </div>
          </div>

        </div>

        {/* Server list */}
        <div className="grid gap-4 md:grid-cols-2">

          {servers.map((server) => (

            <div
              key={`${server.country}-${server.city}`}
              className="flex items-center justify-between rounded-2xl border border-gray-800 bg-[#080d13] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-[0_0_30px_rgba(16,255,180,0.15)]"
            >

              <div>

                <div className="flex items-center gap-3 font-semibold">
                  <span className="text-xl">
                    {server.flag}
                  </span>

                  {server.country}
                </div>

                <div className="mt-1 text-sm text-gray-500">
                  {server.city}
                </div>

              </div>

              <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">

                <div className="flex items-center gap-2">

                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>

                  {server.ping}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}