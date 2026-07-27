import { Check } from "lucide-react";

const plans = [
    {
        name: "Free",
        price: "$0",
        description: "Try MEC VPN with basic protection.",
        features: [
            "1 device",
            "Limited speed",
            "Basic servers"
        ]
    },
    {
        name: "Premium",
        price: "$5.99",
        description: "The best choice for everyday privacy.",
        features: [
            "5 devices",
            "High-speed servers",
            "Unlimited bandwidth",
            "Priority support"
        ],
        popular: true
    },
    {
        name: "Ultimate",
        price: "$9.99",
        description: "Maximum power and flexibility.",
        features: [
            "Unlimited devices",
            "All locations",
            "Advanced features",
            "Premium support"
        ]
    }
];


export default function Pricing() {
    return (
        <section className="bg-[#050b14] px-8 py-20">

            <h2 className="mb-12 text-center text-4xl font-bold">
                Choose Your Plan
            </h2>


            <div className="grid gap-8 md:grid-cols-3">

                {plans.map((plan) => (
<div
    key={plan.name}
    className={`rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(16,255,180,0.15)] ${                            plan.popular
                                ? "scale-105 border-emerald-400 bg-[#101923] shadow-[0_0_40px_rgba(16,255,180,0.18)]"
                                : "border-gray-800 bg-[#0b1118]"
                        }`}
                    >

                        {plan.popular && (
                            <div className="mb-6 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300">
                                MOST POPULAR
                            </div>
                        )}


                        <h3 className="text-2xl font-bold">
                            {plan.name}
                        </h3>


                        <div className="mt-4 text-4xl font-bold">
                            {plan.price}
                            <span className="text-lg text-gray-400">
                                /month
                            </span>
                        </div>


                        <p className="mt-4 text-gray-400">
                            {plan.description}
                        </p>


                        <ul className="mt-6 space-y-3 text-gray-300">

                             {plan.features.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-3 text-gray-300"
                                >
                                    <Check
                                    size={18}
                                    className="text-emerald-400 flex-shrink-0"
                                />
                                {item}
                                </li>
                            ))}

                        </ul>


                        <button
                            className="mt-8 w-full rounded-xl bg-emerald-400 py-3 font-bold text-black shadow-[0_0_25px_rgba(16,255,180,0.5)] transition-all duration-300 hover:scale-[1.03] hover:bg-emerald-300 hover:shadow-[0_0_40px_rgba(16,255,180,0.8)] active:scale-[0.98]"
                        >
                            Get Started
                        </button>

                    </div>
                ))}

            </div>

        </section>
    );
}