"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf, ArrowRight, Star } from "lucide-react";

const credentials = [
  { label: "BAMS", sub: "Bachelor of Ayurvedic Medicine & Surgery" },
  { label: "MD", sub: "Ayurveda Post-Graduate Specialist" },
  { label: "35+", sub: "Years of Clinical Practice" },
  { label: "5", sub: "Clinics Across Maharashtra" },
];

export default function AboutHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #081524 0%, #0F2347 50%, #1B3A6B 100%)",
      }}
    >
      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px",
        }}
        aria-hidden
      />

      <div className="relative max-w-site mx-auto px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <motion.div
            className="eyebrow-pill--light w-fit mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Leaf size={11} style={{ color: "#3A9E72" }} />
            <span className="eyebrow-text text-white/80">
              Treating Since 2004
            </span>
          </motion.div>

          <motion.h1
            className="text-white mb-6"
            style={{ fontSize: "clamp(40px, 5vw, 64px)" }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Dr. Vyankatesh
            <br />
            Joshi
          </motion.h1>

          <motion.p
            className="text-white/60 text-[17px] leading-relaxed mb-10 max-w-[460px]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            A practitioner who chose depth over volume. Over 35 years, Dr. Joshi
            has dedicated his life to understanding the root of chronic disease
            and building Ayurvedic protocols that actually heal not manage.
          </motion.p>

          {/* Credential chips */}
          <motion.div
            className="grid grid-cols-2 gap-3 mb-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {credentials.map((c) => (
              <div
                key={c.label}
                className="rounded-xl px-4 py-3"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <p
                  className="text-white font-bold text-[20px] leading-none mb-1"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {c.label}
                </p>
                <p className="text-white/50 text-[11px] leading-snug">
                  {c.sub}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/contact" className="btn-navy">
              BOOK CONSULTATION
            </Link>
            <a
              href="https://wa.me/919075390753"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-white"
            >
              WHATSAPP US
            </a>
          </motion.div>
        </div>

        {/* Right Doctor portrait */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl"
            style={{ aspectRatio: "3/4", maxHeight: 560 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=80"
              alt="Dr. Vyankatesh Joshi Ayurvedic Specialist"
              fill
              className="object-cover object-top"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-5 py-4 shadow-xl"
            style={{ border: "1px solid var(--parchment-border)" }}
          >
            <div className="flex gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  fill="#2D6A4F"
                  className="text-forest"
                />
              ))}
            </div>
            <p className="text-ink text-[12px] font-bold">
              10,000+ patients healed
            </p>
            <p className="text-ink-muted text-[11px]">
              Across India & overseas
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
