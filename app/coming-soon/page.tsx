"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export default function ComingSoon() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1B3A6B] to-[#162e1f]">

      {/* GLOW */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[700px] h-[700px] bg-[#8BC34A]/15 blur-[160px] rounded-full" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">

        {/* LEAF ICON */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-14 h-14 rounded-full bg-[#8BC34A]/20 flex items-center justify-center">
            <Leaf size={24} className="text-[#8BC34A]" />
          </div>
        </motion.div>

        {/* EYEBROW */}
        <motion.p
          className="text-[11px] uppercase tracking-[0.3em] text-[#8BC34A] mb-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Dr. Joshi's Holistic Multispeciality Clinic
        </motion.p>

        {/* HEADING */}
        <motion.h1
          className="text-[42px] md:text-[58px] font-light text-white leading-[1.1] tracking-tight mb-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Something good
          <br />
          <span className="italic text-[#8BC34A]" style={{ fontFamily: "Georgia, serif" }}>
            is coming.
          </span>
        </motion.h1>

        {/* SUBTEXT */}
        <motion.p
          className="text-white/60 text-[17px] leading-relaxed mb-12 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          This page is under development. In the meantime, book a consultation directly with Dr. Joshi's team.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="https://wa.me/919075390753"
            target="_blank"
            className="px-8 py-4 bg-[#8BC34A] text-white rounded-full font-medium hover:scale-[1.04] transition shadow-lg"
          >
            WhatsApp Us →
          </a>

          <Link
            href="/"
            className="px-8 py-4 border border-white/20 text-white/70 rounded-full hover:bg-white/10 transition"
          >
            ← Back to Home
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
