"use client";

import { motion } from "framer-motion";
import { Leaf, Check, X } from "lucide-react";

const problems = [
  "Each organ treated in isolation",
  "Symptom management as the goal",
  "Multiple specialists, no shared protocol",
  "Reactive to lab deterioration",
  "Lifetime medication dependency",
];

const solutions = [
  "Whole-body integrated treatment plan",
  "Root cause and biomarker-driven recovery",
  "Single coordinated protocol across disciplines",
  "Proactive monitoring with adaptive response",
  "Goal: measurable recovery, not indefinite management",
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
              Treatment Method
            </span>
          </div>

          <h2 className="text-[36px] md:text-[52px] font-light text-[#0a1628] leading-tight">
            Conventional method
            <br />
            <span className="text-[#8BC34A]">
              versus ours
            </span>
          </h2>

          <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
            Standard care manages conditions. Our integrated protocol is designed to achieve measurable improvement — tracked at every stage against your biomarkers.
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
              Conventional Method
            </h3>

            <p className="text-gray-500 mb-8">
              Treats conditions as isolated problems to manage indefinitely.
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
              Dr. Joshi’s Method
            </h3>

            <p className="text-gray-600 mb-8">
              Designed for measurable recovery, not indefinite management.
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
            Experience the difference at Dr. Joshi's integrated multispeciality clinic — Mumbai, Pune, Nashik, and Thane.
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