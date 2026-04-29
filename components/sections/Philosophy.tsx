"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export default function Philosophy() {
  return (
    <section className="relative w-full py-20 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#1B3A6B] to-[#162e1f]" />

      {/* SOFT RADIAL LIGHT */}
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[900px] h-[900px] bg-[#8BC34A]/10 blur-[160px] rounded-full" />
      </div>

      {/* SUBTLE OVERLAY (less harsh) */}
      <div className="absolute inset-0 bg-black/20" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-6">

        <div className="
          relative
          rounded-[32px]
          px-10 md:px-16
          py-16 md:py-20
          text-center

          bg-white/5
          backdrop-blur-xl
          border border-white/10
        ">

          {/* TOP LINE */}
          <motion.p
            className="text-[#8BC34A] text-xs uppercase tracking-[0.35em] font-medium mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Root cause. Not symptom suppression.
          </motion.p>

          {/* EYEBROW */}
          <motion.div
            className="flex items-center justify-center gap-2 mb-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Leaf size={16} className="text-[#8BC34A]" />
            <span className="text-white/70 text-sm tracking-wide">
              Our Philosophy
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h2
            className="
              text-white
              leading-[1.2]
              font-light
              tracking-tight
              text-[36px]
              md:text-[52px]
              max-w-3xl mx-auto
            "
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Where modern medicine manages,
            <br />
            <span
              className="text-[#8BC34A] italic"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Ayurveda heals.
            </span>
          </motion.h2>

          {/* DIVIDER */}
          <div className="w-20 h-[2px] bg-[#8BC34A]/70 mx-auto mt-8 mb-12" />

          {/* CONTENT */}
          <motion.div
            className="
              max-w-2xl mx-auto
              text-white/70
              text-[16px]
              leading-relaxed
              space-y-6
            "
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p>
              Most chronic diseases today are treated as conditions to manage for life. Dr. Vyankatesh Joshi's approach challenges that belief  -  and has been doing so since 2004.
            </p>

            <p>
              Kidney disease, CKD, diabetes, autoimmune disorders, and cancer support  -  each has a root cause. When addressed correctly with personalised Ayurvedic treatment, the body begins to restore balance naturally.
            </p>

            {/* HIGHLIGHT QUOTE */}
            <p className="
              text-white
              text-lg
              font-medium
              italic
              border-l-2 border-[#8BC34A]
              pl-5
            ">
              "The best part about Ayurveda is that it treats and nourishes our bodies holistically while causing no side effects."  -  Dr. Vyankatesh Joshi
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}