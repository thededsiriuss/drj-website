"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";

// NOTE: Replace placeholder values with real data from client team before launch
const stats = [
  {
    value: "—",
    unit: "%",
    label: "of CKD patients see measurable creatinine improvement within 90 days",
    note: "[DATA PENDING]",
  },
  {
    value: "10,000",
    unit: "+",
    label: "Patients treated across CKD, cancer, and lifestyle conditions",
    note: "",
  },
  {
    value: "35",
    unit: "+",
    label: "Years of clinical practice in nephrology-supportive and integrative care",
    note: "",
  },
  {
    value: "—",
    unit: "%",
    label: "of cancer support patients report reduced side effect burden within 4 weeks",
    note: "[DATA PENDING]",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-[#0F2347] py-24 px-6 relative overflow-hidden">

      {/* Blue glow */}
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-[#2B52A0]/20 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-200px] left-[-100px] w-[500px] h-[500px] bg-[#1B3A6B]/30 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto">

        <FadeIn direction="up" className="mb-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#52B788] font-semibold mb-5">
            Clinical Outcomes
          </p>
          <h2 className="text-[38px] md:text-[50px] font-light text-white leading-[1.1] tracking-tight">
            Numbers that matter
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-[#0F2347] px-8 py-10 hover:bg-[#1B3A6B]/40 transition-colors duration-300"
            >
              <div className="flex items-end gap-1 mb-4">
                <span className="text-[52px] md:text-[60px] font-light text-white leading-none">
                  {stat.value}
                </span>
                <span className="text-[24px] text-[#52B788] font-light mb-2">
                  {stat.unit}
                </span>
              </div>
              <p className="text-white/55 text-[14px] leading-relaxed">
                {stat.label}
              </p>
              {stat.note && (
                <p className="mt-3 text-[#52B788]/60 text-[11px] uppercase tracking-[0.15em]">
                  {stat.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
