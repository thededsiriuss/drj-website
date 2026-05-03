"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface Props {
  minimal?: boolean;
}

const conventional = [
  "Each organ treated in isolation",
  "Symptom management as the primary goal",
  "Multiple specialists, no shared protocol",
  "Reactive to lab deterioration",
  "Lifetime medication dependency",
];

const ourMethod = [
  "Whole-body integrated treatment plan",
  "Root cause and biomarker-driven recovery",
  "Single coordinated protocol across disciplines",
  "Proactive monitoring with defined response thresholds",
  "Goal: measurable recovery, not indefinite management",
];

const conventionalMinimal = [
  "Organ in isolation",
  "Symptom management",
  "No coordination between specialists",
  "Reactive",
  "Lifetime dependency",
];

const ourMethodMinimal = [
  "Whole-body integrated plan",
  "Biomarker-driven recovery",
  "Single coordinated protocol",
  "Proactive monitoring",
  "Measurable recovery",
];

export default function MethodComparison({ minimal = false }: Props) {
  const leftItems = minimal ? conventionalMinimal : conventional;
  const rightItems = minimal ? ourMethodMinimal : ourMethod;

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#4A5E7A] font-semibold mb-5">
            Treatment Method
          </p>
          <h2 className="text-[38px] md:text-[50px] font-light text-[#0F1E38] leading-[1.1] tracking-tight">
            {minimal ? (
              "Conventional method vs. ours."
            ) : (
              <>
                The conventional method
                <br />
                <span
                  className="italic"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  versus what we do differently
                </span>
              </>
            )}
          </h2>
          {!minimal && (
            <p className="mt-5 text-[#4A5E7A] text-[17px] max-w-2xl mx-auto leading-relaxed">
              Standard care manages conditions. Our integrated protocol is designed
              to achieve measurable improvement — tracked at every stage.
            </p>
          )}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-[960px] mx-auto">

          {/* Conventional */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl p-10 bg-[#F8FAFF] border border-[#E3EAF7]"
          >
            <h3 className="text-[22px] font-semibold text-[#0F1E38] mb-2">
              Conventional Method
            </h3>
            {!minimal && (
              <p className="text-[#4A5E7A] text-[14px] mb-8">
                Treats conditions as isolated problems to manage.
              </p>
            )}
            <div className={`space-y-4 ${minimal ? "mt-6" : ""}`}>
              {leftItems.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-[#4A5E7A]">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-[#E3EAF7] flex items-center justify-center flex-shrink-0">
                    <X size={11} className="text-[#7A8CA0]" />
                  </div>
                  <p className="text-[14px] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Our Method */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl p-10 bg-[#0F2347] border border-[#1B3A6B] shadow-[0_20px_60px_rgba(15,35,71,0.25)]"
          >
            <h3 className="text-[22px] font-semibold text-white mb-2">
              Dr. Joshi's Method
            </h3>
            {!minimal && (
              <p className="text-white/50 text-[14px] mb-8">
                Designed for measurable recovery, not indefinite management.
              </p>
            )}
            <div className={`space-y-4 ${minimal ? "mt-6" : ""}`}>
              {rightItems.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-white">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-[#52B788]/20 flex items-center justify-center flex-shrink-0">
                    <Check size={11} className="text-[#52B788]" />
                  </div>
                  <p className="text-[14px] leading-relaxed text-white/85">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
