"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf } from "lucide-react";

type Step = {
  number: string;
  title: string;
  desc: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Clinical Assessment",
    desc: "Full biomarker panel including kidney function, inflammatory markers, and tumour indicators. Nephrologist and oncology review before any protocol begins.",
  },
  {
    number: "02",
    title: "Integrated Protocol Design",
    desc: "A coordinated treatment plan built across nephrology and oncology support. Every intervention is reviewed against your existing medications and lab results.",
  },
  {
    number: "03",
    title: "Treatment & Lab Monitoring",
    desc: "Active treatment with regular lab reviews at defined intervals. If markers shift, the protocol adapts. Not a fixed plan — a responsive one.",
  },
  {
    number: "04",
    title: "Long-term Recovery Plan",
    desc: "Discharge protocol built on your stabilised biomarkers, with a clear maintenance schedule and defined thresholds for follow-up.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-[#f8f6f2] py-20 px-6">
      <div className="max-w-[1350px] mx-auto">

        {/* MAIN CARD */}
        <div className="relative rounded-[40px] overflow-hidden px-10 md:px-16 lg:px-20 py-16 md:py-20 lg:py-24 bg-gradient-to-br from-[#0a1628] via-[#1B3A6B] to-[#162e1f] shadow-[0_60px_160px_rgba(0,0,0,0.5)]">

          {/* GLOW */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[-250px] left-[-150px] w-[600px] h-[600px] bg-[#8BC34A]/20 blur-[160px] rounded-full" />
          </div>

          {/* HEADER */}
          <div className="relative z-10 mb-20 max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Leaf size={16} className="text-[#8BC34A]" />
              <span className="text-sm uppercase tracking-[0.3em] text-white/60">
                Our Protocol
              </span>
            </div>

            <h2 className="text-white text-[40px] md:text-[56px] lg:text-[64px] leading-[1.1] font-light">
              From diagnosis to recovery —
              <br />
              <span className="text-[#8BC34A]">
                one integrated path
              </span>
            </h2>

            <div className="mt-8 w-32 h-[2px] bg-white/20" />
          </div>

          {/* STEPS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#8BC34A]/40 transition-all duration-500 min-h-[260px] flex flex-col justify-between"
              >
                <div>
                  <p className="text-white/50 text-base mb-4">
                    {s.number}
                  </p>

                  <h3 className="text-white text-[22px] font-semibold mb-4">
                    {s.title}
                  </h3>

                  <p className="text-white/60 text-[15px] leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 h-[2px] w-0 bg-[#8BC34A] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6">
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-white/20 border border-white/30"
                  />
                ))}
              </div>

              <p className="text-white/70 text-base">
                Trusted by 10,000+ patients across India and 900+ overseas patients
              </p>
            </div>

            <Link
              href="/contact"
              className="px-8 py-4 bg-[#8BC34A] text-white rounded-full text-base font-medium hover:scale-[1.05] transition flex items-center gap-2"
            >
              Start Consultation →
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}