"use client";

import { motion } from "framer-motion";

export default function TreatmentsHero() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(160deg, #081524 0%, #0F2347 55%, #1B3A6B 100%)",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 max-w-site mx-auto px-8 text-center">
        <motion.div
          className="eyebrow-pill--light mx-auto w-fit mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-forest-light text-[10px]">✦</span>
          <span className="eyebrow-text text-white/80">What We Treat</span>
        </motion.div>

        <motion.h1
          className="text-white mb-6 mx-auto"
          style={{ fontSize: "clamp(40px, 5vw, 66px)", maxWidth: "700px" }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Every condition.
          <br />
          One approach.
        </motion.h1>

        <motion.p
          className="text-white/55 text-[17px] leading-relaxed max-w-[540px] mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Root cause Ayurvedic treatment across chronic disease, metabolic
          disorders, and integrative recovery. Personalised to your body. Backed
          by 35 years of outcomes.
        </motion.p>
      </div>
    </section>
  );
}
