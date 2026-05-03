"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroB() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#0F2347]">
      {/* Background image — very low opacity */}
      <img
        src="/clinic-hero.jpg"
        alt="Dr. Joshi Clinic"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.12]"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F2347] via-[#1B3A6B]/80 to-[#0A1628]" />

      {/* Glow */}
      <div className="absolute top-[-200px] right-[-100px] w-[700px] h-[700px] bg-[#2B52A0]/20 blur-[200px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex items-center min-h-screen">
        <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-12 pt-[100px] pb-[80px]">
          <div className="max-w-[600px]">

            {/* Eyebrow */}
            <motion.p
              className="text-[11px] uppercase tracking-[0.28em] text-[#52B788] mb-7 font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              CKD · Cancer · Integrated Care
            </motion.p>

            {/* H1 — larger, more commanding */}
            <motion.h1
              className="text-[54px] sm:text-[68px] md:text-[84px] leading-[1.0] font-light tracking-tight text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              Medicine built
              <br />
              around your
              <br />
              <span
                className="italic text-white/90"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                biomarkers.
              </span>
            </motion.h1>

            {/* One-line sub — minimal */}
            <motion.p
              className="mt-6 text-white/50 text-[16px] leading-relaxed tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              CKD and cancer care. Integrated from day one.
            </motion.p>

            {/* Single CTA */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Link
                href="/contact"
                className="inline-block px-9 py-4 bg-white text-[#0F2347] rounded-full font-semibold text-[12px] uppercase tracking-[0.12em] hover:bg-white/92 transition shadow-[0_8px_30px_rgba(255,255,255,0.12)]"
              >
                Book Consultation
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
