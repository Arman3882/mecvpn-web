"use client";

import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Globe,
  Lock
} from "lucide-react";
const features = [
  {
    icon: <Zap size={26} strokeWidth={2.2} />,
    title: "High Speed",
    text: "Optimized routes and powerful servers deliver a fast and stable connection.",
  },
  {
    icon: <ShieldCheck size={26} strokeWidth={2.2} />,
    title: "Strong Security",
    text: "Modern encryption protects your traffic on public and private networks.",
  },
  {
    icon: <Globe size={26} strokeWidth={2.2} />,
    title: "Global Network",
    text: "Connect through reliable locations around the world.",
  },
  {
    icon: <Lock size={26} strokeWidth={2.2} />,
    title: "Privacy First",
    text: "Your connection stays private with minimal collection of technical data.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#050b14] py-28"
    >
      <motion.div 
        className="relative mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0}}
        viewport={{ once: true}}
        transition={{ duration: 0.7 }}
      >

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Why MEC VPN
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Built for privacy.
            <br />
            Designed for speed.
          </h2>

          <p className="mt-5 text-gray-400">
            A secure and reliable connection built for everyday browsing,
            work and entertainment.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-[#0b1118]/80 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-emerald-400/70 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-2xl transition-all duration-500 group-hover:scale-110 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}