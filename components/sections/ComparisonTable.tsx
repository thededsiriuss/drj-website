"use client";

import { motion } from "framer-motion";
import { Leaf, Check, X } from "lucide-react";

const problems = [
  "Symptom-focused treatment",
  "Temporary relief only",
  "Side effects & dependency",
  "No personalised approach",
  "Ignores root cause",
];

const solutions = [
  "Root-cause healing approach",
  "Long-term sustainable recovery",
  "100% natural, no side effects",
  "Fully personalised protocols",
  "Panchakarma & Rasayana therapies included",
];

export default function ComparisonSection() {
  return (
    <section className="bg-[#f8f6f2] py-20 px-6">

      <div className="max-w-[1300px] mx-auto">

        {/* HEADER */}
        <div className="text-center mb-20">
          <div className="flex justify-center items-center gap-2 mb-5">
            <Leaf size={16} className="text-[#8BC34A]" />
            <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
              Why Ayurveda
            </span>
          </div>

          <h2 className="text-[36px] md:text-[52px] font-light text-[#0a1628] leading-tight">
            A smarter way to heal,
            <br />
            <span className="text-[#8BC34A]">
              not just treat symptoms
            </span>
          </h2>

          <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
            Most allopathic treatments manage symptoms. Dr. Joshi's Ayurvedic treatment in Mumbai focuses on eliminating the root cause  -  for long-term healing, not lifetime dependency.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT CARD (PROBLEM) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-[32px]
              p-10
              bg-white
              border border-gray-200
              shadow-[0_30px_80px_rgba(0,0,0,0.06)]
            "
          >
            <h3 className="text-[26px] font-semibold text-[#0a1628] mb-4">
              Conventional Medicine
            </h3>

            <p className="text-gray-500 mb-8">
              Focused on managing symptoms rather than addressing the root cause.
            </p>

            <div className="space-y-4">
              {problems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 text-gray-600"
                >
                  <div className="mt-1 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                    <X size={14} />
                  </div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT CARD (SOLUTION) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-[32px]
              p-10
              bg-gradient-to-br from-[#eaf5ef] via-[#eef4ff] to-[#f3fff0]
              border border-[#8BC34A]/20
              shadow-[0_40px_100px_rgba(139,195,74,0.15)]
            "
          >
            <h3 className="text-[26px] font-semibold text-[#0a1628] mb-4">
              Dr. Joshi’s Ayurveda
            </h3>

            <p className="text-gray-600 mb-8">
              Designed for long-term healing with personalized, root-cause focused care.
            </p>

            <div className="space-y-4">
              {solutions.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 text-[#0a1628]"
                >
                  <div className="mt-1 w-6 h-6 rounded-full bg-[#8BC34A] text-white flex items-center justify-center">
                    <Check size={14} />
                  </div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-6 text-lg">
            Experience the difference  -  personalised Ayurvedic treatment at Dr. Joshi's Holistic Multispeciality Clinic
          </p>

          <a
            href="/contact"
            className="
              inline-flex items-center gap-2
              bg-[#8BC34A]
              text-white
              px-8 py-4
              rounded-full
              font-medium
              shadow-lg
              hover:scale-[1.05]
              transition
            "
          >
            Start Your Treatment →
          </a>
        </div>

      </div>
    </section>
  );
}