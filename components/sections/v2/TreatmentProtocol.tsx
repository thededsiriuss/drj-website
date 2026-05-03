"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface Props {
  minimal?: boolean;
}

const steps = [
  {
    number: "01",
    title: "Clinical Assessment",
    full: "Full biomarker panel, nephrologist and oncology review, baseline organ function mapping. No protocol starts without this.",
    minimal: "Full biomarker panel and clinical evaluation.",
  },
  {
    number: "02",
    title: "Integrated Protocol Design",
    full: "A coordinated treatment plan is built across nephrology and oncology support. Every intervention is reviewed against your existing medications and lab results — nothing is added in isolation.",
    minimal: "One coordinated plan. Across every relevant discipline.",
  },
  {
    number: "03",
    title: "Treatment & Lab Monitoring",
    full: "Active treatment with regular lab reviews at defined intervals. Kidney function, inflammatory markers, and tumour indicators are tracked throughout. If something shifts, the protocol shifts with it.",
    minimal: "Active treatment tracked against your markers throughout.",
  },
  {
    number: "04",
    title: "Long-term Recovery Plan",
    full: "Discharge doesn't mean the end of care. A maintenance protocol and follow-up schedule is built around your stabilised biomarkers — with clear thresholds for when to return.",
    minimal: "Maintenance protocol built on your stable biomarkers.",
  },
];

export default function TreatmentProtocol({ minimal = false }: Props) {
  return (
    <section className="bg-[#EEF3FB] py-24 px-6">
      <div className="max-w-[1280px] mx-auto">

        {/* Main card */}
        <div className="relative rounded-[36px] overflow-hidden px-10 md:px-16 lg:px-20 py-16 md:py-20 bg-[#0F2347] shadow-[0_40px_120px_rgba(15,35,71,0.4)]">

          {/* Blue glow */}
          <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-[#2B52A0]/25 blur-[180px] rounded-full pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 mb-16 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#52B788] font-semibold mb-5">
              Our Protocol
            </p>
            <h2 className="text-white text-[38px] md:text-[52px] leading-[1.1] font-light tracking-tight">
              {minimal ? (
                "Four steps. One clear path."
              ) : (
                <>
                  A clear path from diagnosis
                  <br />
                  <span
                    className="italic text-white/80"
                    style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                  >
                    through to recovery
                  </span>
                </>
              )}
            </h2>
          </div>

          {/* Steps */}
          <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                className="group p-7 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#52B788]/30 hover:bg-white/8 transition-all duration-400 min-h-[220px] flex flex-col"
              >
                <p className="text-white/30 text-[12px] font-medium tracking-[0.15em] mb-4">
                  {s.number}
                </p>
                <h3 className="text-white text-[18px] font-semibold mb-3 leading-snug">
                  {s.title}
                </h3>
                <p className="text-white/55 text-[14px] leading-relaxed flex-grow">
                  {minimal ? s.minimal : s.full}
                </p>
                <div className="mt-5 h-[1px] w-0 bg-[#52B788] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA strip */}
          <div className="relative z-10 mt-14 flex flex-col md:flex-row items-center justify-between gap-6 bg-white/5 border border-white/10 rounded-2xl px-8 py-6">
            <p className="text-white/60 text-[15px]">
              Trusted by 10,000+ patients across India and 900+ overseas patients
            </p>
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-white text-[#0F2347] rounded-full font-semibold text-[12px] uppercase tracking-[0.12em] hover:bg-white/92 transition flex-shrink-0"
            >
              Start Your Protocol
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
