"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";

const markers = [
  {
    category: "Kidney Function",
    items: [
      { name: "Serum Creatinine", pct: 72 },
      { name: "eGFR", pct: 58 },
      { name: "BUN", pct: 45 },
      { name: "Urine Protein", pct: 63 },
    ],
  },
  {
    category: "Oncology Markers",
    items: [
      { name: "CEA", pct: 40 },
      { name: "CA 125", pct: 55 },
      { name: "CA 19-9", pct: 48 },
      { name: "AFP", pct: 35 },
    ],
  },
  {
    category: "Metabolic Panel",
    items: [
      { name: "HbA1c", pct: 80 },
      { name: "Fasting Glucose", pct: 67 },
      { name: "Lipid Profile", pct: 74 },
      { name: "Liver Enzymes", pct: 52 },
    ],
  },
  {
    category: "Inflammatory",
    items: [
      { name: "CRP", pct: 43 },
      { name: "ESR", pct: 60 },
      { name: "IL-6", pct: 38 },
      { name: "Ferritin", pct: 70 },
    ],
  },
];

export default function HealthPortal() {
  return (
    <section className="bg-[#EEF3FB] py-24 px-6 overflow-hidden">
      <div className="max-w-[1280px] mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Content */}
          <FadeIn direction="left">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#2D6A4F] font-semibold mb-6">
              Health Portal
            </p>
            <h2 className="text-[38px] md:text-[50px] font-light text-[#0F1E38] leading-[1.1] tracking-tight mb-6">
              Trust your
              <br />
              <span
                className="italic"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                biomarkers.
              </span>
            </h2>
            <p className="text-[#4A5E7A] text-[17px] leading-relaxed max-w-[480px] mb-8">
              Every patient gets access to a health tracking portal where your
              kidney function, cancer markers, metabolic panel, and inflammatory
              indicators are logged and trended across your entire treatment
              journey. Not just the last visit — the full picture.
            </p>
            <ul className="space-y-3 mb-10">
              {[
                "All major biomarkers tracked in one place",
                "Trend graphs across your treatment timeline",
                "Shared with your care team in real time",
                "Reference ranges personalised to your condition and stage",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-[#0F1E38] text-[15px]">
                  <div className="mt-1 w-4 h-4 rounded-full bg-[#1B3A6B]/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1B3A6B]" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-block px-8 py-3.5 bg-[#0F2347] text-white rounded-full font-semibold text-[12px] uppercase tracking-[0.12em] hover:bg-[#1B3A6B] transition shadow-[0_8px_30px_rgba(15,35,71,0.2)]"
            >
              Learn About the Portal
            </Link>
          </FadeIn>

          {/* Right — Biomarker dashboard visual */}
          <FadeIn direction="right">
            <motion.div
              className="relative rounded-3xl bg-[#0F2347] p-8 shadow-[0_30px_80px_rgba(15,35,71,0.3)] overflow-hidden"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {/* Glow */}
              <div className="absolute top-[-100px] right-[-50px] w-[300px] h-[300px] bg-[#2B52A0]/30 blur-[120px] rounded-full pointer-events-none" />

              {/* Header */}
              <div className="relative z-10 flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/40 text-[11px] uppercase tracking-[0.2em]">Patient Dashboard</p>
                  <p className="text-white text-[16px] font-semibold mt-1">Your Biomarker Overview</p>
                </div>
                <div className="px-3 py-1.5 bg-[#52B788]/20 rounded-full">
                  <span className="text-[#52B788] text-[11px] font-semibold uppercase tracking-[0.15em]">Live</span>
                </div>
              </div>

              {/* Marker groups */}
              <div className="relative z-10 grid grid-cols-2 gap-4">
                {markers.map((group, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <p className="text-[#52B788] text-[10px] uppercase tracking-[0.2em] font-semibold mb-3">
                      {group.category}
                    </p>
                    <ul className="space-y-2">
                      {group.items.map((item, j) => (
                        <li key={j} className="flex items-center justify-between">
                          <span className="text-white/60 text-[12px]">{item.name}</span>
                          {/* Simulated trend bar — fixed values to avoid hydration mismatch */}
                          <div className="w-12 h-1 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#52B788]/60"
                              style={{ width: `${item.pct}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Bottom note */}
              <div className="relative z-10 mt-5 pt-5 border-t border-white/10">
                <p className="text-white/35 text-[12px] text-center">
                  All markers tracked across your full treatment timeline
                </p>
              </div>
            </motion.div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
