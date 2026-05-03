"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroA() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#0F2347]">
      {/* Background image — low opacity as texture */}
      <img
        src="/clinic-hero.jpg"
        alt="Dr. Joshi Clinic"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.18]"
      />

      {/* Main gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F2347] via-[#1B3A6B]/85 to-[#0A1628]" />

      {/* Blue radial glow — top right */}
      <div className="absolute top-[-180px] right-[-80px] w-[700px] h-[700px] bg-[#2B52A0]/25 blur-[200px] rounded-full pointer-events-none" />

      {/* Subtle green accent glow — bottom left */}
      <div className="absolute bottom-[-100px] left-[-80px] w-[400px] h-[400px] bg-[#2D6A4F]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex items-center min-h-screen">
        <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-12 pt-[100px] pb-[80px]">
          <div className="max-w-[660px]">

            {/* Eyebrow */}
            <motion.p
              className="text-[11px] uppercase tracking-[0.28em] text-[#52B788] mb-7 font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Integrated Care · Mumbai · CKD & Cancer
            </motion.p>

            {/* H1 */}
            <motion.h1
              className="text-[46px] sm:text-[58px] md:text-[70px] leading-[1.04] font-light tracking-tight text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              Treating CKD and cancer
              <br />
              with an{" "}
              <span
                className="italic font-light text-white"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                integrated approach
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className="mt-7 text-white/60 text-[17px] leading-[1.75] max-w-[540px]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              Dr. Vyankatesh Joshi's clinic brings nephrology, oncology support, and
              integrative medicine into a single coordinated protocol — tracked against
              your biomarkers from day one through recovery.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="mt-10 flex items-center gap-4 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                href="/contact"
                className="px-8 py-3.5 bg-white text-[#0F2347] rounded-full font-semibold text-[12px] uppercase tracking-[0.12em] hover:bg-white/92 transition shadow-[0_8px_30px_rgba(255,255,255,0.15)]"
              >
                Book Consultation
              </Link>
              <Link
                href="/about"
                className="px-8 py-3.5 border border-white/25 text-white/75 rounded-full font-medium text-[12px] uppercase tracking-[0.12em] hover:border-white/50 hover:text-white transition"
              >
                Our Approach
              </Link>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              className="mt-16 pt-10 border-t border-white/10 flex items-center gap-8 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                { value: "35+", label: "Years Clinical Experience" },
                { value: "10,000+", label: "Patients Treated" },
                { value: "5", label: "Clinic Branches" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-white text-[22px] font-light leading-none">{item.value}</span>
                  <span className="text-white/45 text-[12px] mt-1">{item.label}</span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
