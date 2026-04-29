"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";

const pillars = [
  {
    icon: "◎",
    title: "Understand the Root",
    desc: "No two patients are the same. Every diagnosis starts from constitution, lifestyle, and history not just test reports.",
  },
  {
    icon: "◈",
    title: "Restore, Don't Suppress",
    desc: "Symptoms are the body signalling. We listen to that signal and address the source never silence it artificially.",
  },
  {
    icon: "◉",
    title: "Nature Has the Formula",
    desc: "Thousands of years of Ayurvedic pharmacopoeia, tested by time. We use authentic formulations, not synthetic substitutes.",
  },
  {
    icon: "❋",
    title: "Healing is a Lifestyle",
    desc: "A prescription alone doesn't heal. Diet, sleep, rhythm, and mindset are equally part of the protocol.",
  },
];

export default function DoctorPhilosophy() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0a1628 0%, #1B3A6B 45%, #162e1f 100%)",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-site mx-auto px-8 py-section">
        <FadeIn
          direction="up"
          className="text-center mb-14 max-w-[640px] mx-auto"
        >
          <div className="eyebrow-pill--light mx-auto w-fit mb-6">
            <span className="text-forest-light text-[10px]">✦</span>
            <span className="eyebrow-text text-white/75">
              Treatment Philosophy
            </span>
          </div>
          <h2
            className="text-white font-bold leading-tight mb-5"
            style={{
              fontSize: "clamp(28px, 3.5vw, 46px)",
              letterSpacing: "-0.02em",
            }}
          >
            Four principles that have guided 35 years of healing.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className="rounded-2xl p-7 flex flex-col"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 4px 24px -8px rgba(0,0,0,0.3)",
              }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-6"
                style={{
                  background: "rgba(58,158,114,0.15)",
                  border: "1px solid rgba(58,158,114,0.3)",
                }}
              >
                <span className="text-forest-light text-[18px]">{p.icon}</span>
              </div>
              <h3 className="text-white text-[16px] font-bold leading-snug mb-3">
                {p.title}
              </h3>
              <p className="text-white/50 text-[13px] leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
