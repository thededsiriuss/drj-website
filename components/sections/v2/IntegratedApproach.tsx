"use client";

import FadeIn from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "Diagnosis & Biomarker Mapping",
    full: "We don't start treatment until we understand your full biomarker profile — kidney function markers, inflammatory indicators, tumour markers, and metabolic panel. Every protocol is built on this foundation.",
    minimal: "Complete biomarker mapping before any protocol begins.",
  },
  {
    number: "02",
    title: "Coordinated Treatment Protocol",
    full: "Nephrology and oncology support are designed together, not in isolation. A single integrated protocol is built around your condition — so no intervention conflicts with another, and every step is intentional.",
    minimal: "One protocol, across nephrology and oncology. No fragmentation.",
  },
  {
    number: "03",
    title: "Ongoing Monitoring & Adaptation",
    full: "Every treatment decision is tracked against measurable lab outcomes. If markers shift, the protocol adapts. Recovery is not a fixed path — it's a continuously calibrated response to how your body responds.",
    minimal: "Lab-tracked. Adapted to your response. Not a fixed plan.",
  },
];

interface Props {
  minimal?: boolean;
}

export default function IntegratedApproach({ minimal = false }: Props) {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <FadeIn direction="up">
          <div className="max-w-[680px] mb-20">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#2D6A4F] font-semibold mb-5">
              The Approach
            </p>
            <h2 className="text-[38px] md:text-[52px] font-light text-[#0F1E38] leading-[1.1] tracking-tight">
              {minimal ? (
                <>Integrated. Not fragmented.</>
              ) : (
                <>
                  An integrated approach means
                  <br />
                  <span
                    className="italic font-light"
                    style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                  >
                    every part of your care is connected
                  </span>
                </>
              )}
            </h2>
            {!minimal && (
              <p className="mt-6 text-[#4A5E7A] text-[17px] leading-relaxed max-w-[560px]">
                Most patients with CKD or cancer are seen by multiple specialists
                who don't communicate. At Dr. Joshi's clinic, nephrology, oncology
                support, and integrative medicine are coordinated within a single
                treatment protocol — so nothing falls through the gaps.
              </p>
            )}
          </div>
        </FadeIn>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              className="group p-8 rounded-2xl border border-[#E3EAF7] bg-[#F8FAFF] hover:border-[#1B3A6B]/30 hover:bg-[#EEF3FB] transition-all duration-400"
            >
              <p className="text-[#1B3A6B]/30 text-[13px] font-medium tracking-[0.15em] mb-5">
                {pillar.number}
              </p>
              <h3 className="text-[#0F1E38] text-[20px] font-semibold leading-snug mb-4">
                {pillar.title}
              </h3>
              <p className="text-[#4A5E7A] text-[15px] leading-relaxed">
                {minimal ? pillar.minimal : pillar.full}
              </p>
              <div className="mt-8 h-[2px] w-0 bg-[#1B3A6B] group-hover:w-12 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
