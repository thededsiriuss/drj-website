"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[720px] overflow-hidden">
      {/* Background */}
      <img
        src="/clinic-hero.jpg"
        alt="Clinic"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay (left focus) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* CONTENT WRAPPER */}
      <div className="relative z-10 h-full flex items-center">
        {/* FIXED CONTAINER */}
        <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-12">
          {/* CONTENT BLOCK */}
          <div className="max-w-[560px] pt-[80px]">
            {" "}
            {/* 👈 navbar offset */}
            {/* Tagline */}
            <motion.p
              className="text-[12px] uppercase tracking-[0.28em] text-[#8BC34A] mb-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Clinical Ayurveda • Mumbai • Treating Since 2004
            </motion.p>
            {/* Heading */}
            <motion.h1
              className="
                text-[42px]
                sm:text-[54px]
                md:text-[68px]
                leading-[1.05]
                font-light
                tracking-tight
                text-white
              "
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Ayurvedic healing
              <br />
              that goes beyond
              <br />
              <span
                className="italic text-[#8BC34A]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                managing symptoms
              </span>
            </motion.h1>
            {/* Subtext */}
            <motion.p
              className="mt-6 text-white/70 text-[17px] leading-relaxed max-w-[480px]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Dr. Joshi's Holistic Multispeciality Clinic in Mumbai specialises in kidney disease, diabetes, cancer support, and chronic conditions  -  with personalised Ayurvedic protocols focused on root-cause healing.
            </motion.p>
            {/* CTA */}
            <div className="mt-10 flex items-center gap-4">
              <Link
                href="/contact"
                className="
                  px-7 py-3.5
                  bg-[#8BC34A]
                  text-white
                  rounded-md
                  font-medium
                  shadow-lg
                  hover:scale-[1.03]
                  transition
                "
              >
                Book Consultation
              </Link>

              <Link
                href="/treatments"
                className="
                  px-7 py-3.5
                  border border-white/30
                  text-white/80
                  rounded-md
                  hover:bg-white/10
                  transition
                "
              >
                View Treatments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
