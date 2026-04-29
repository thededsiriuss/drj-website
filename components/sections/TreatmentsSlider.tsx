"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const treatments = [
  {
    slug: "kidney-disease",
    title: "Ayurvedic Kidney Treatment",
    desc: "Evidence-based creatinine reduction, CKD recovery, and dialysis prevention in Mumbai.",
    image: "/kidney treatment.avif",
  },
  {
    slug: "joint-spine",
    title: "Joint & Spine Care",
    desc: "Ayurvedic treatment for arthritis, cervical spondylosis, back pain, and joint mobility disorders.",
    image:
      "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=800&auto=format&fit=crop&q=80",
  },
  {
    slug: "diabetes",
    title: "Ayurvedic Diabetes Treatment",
    desc: "Clinically proven HbA1c improvement, blood sugar control, and metabolic correction protocols.",
    image: "/dibetic control.avif",
  },
  {
    slug: "cancer-care",
    title: "Ayurvedic Cancer Support",
    desc: "Integrative Rasayana therapy alongside modern oncology  -  natural cancer support in Mumbai.",
    image: "/cancer-treatment.jpg",
  },
];

export default function TreatmentsSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "right" ? 460 : -460,
      behavior: "smooth",
    });
  };

  const onScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  return (
    <section className="relative py-20 overflow-hidden bg-[#0a1628]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#1B3A6B] to-[#162e1f]" />

      {/* Glow */}
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[800px] h-[800px] bg-[#8BC34A]/20 blur-[160px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">

        {/* HEADER */}
        <div className="mb-20 max-w-2xl">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-6 h-[1px] bg-[#8BC34A]" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8BC34A]">
              What We Treat
            </span>
          </div>

          <h2 className="text-white text-[42px] md:text-[56px] leading-[1.1] font-light tracking-tight">
            Conditions treated with
            <br />
            <span className="text-[#8BC34A] font-normal">
              clinical precision
            </span>
          </h2>

          <p className="mt-6 text-white/60 text-[16px] leading-relaxed max-w-lg">
            Every patient receives a personalised Ayurvedic protocol  -  clinically designed for measurable recovery in kidney disease, diabetes, cancer, and chronic conditions. Not temporary relief.
          </p>
        </div>

        {/* SLIDER WRAPPER */}
        <div className="relative">

          {/* LEFT FADE
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0a1628] to-transparent z-10 pointer-events-none" /> */}

          {/* RIGHT FADE
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#0a1628] to-transparent z-10 pointer-events-none" /> */}

          {/* SLIDER */}
          <div
            ref={scrollRef}
            onScroll={onScroll}
            className="flex gap-8 overflow-x-auto pb-10 px-6 scrollbar-none"
            style={{
              scrollSnapType: "x mandatory",
              scrollPaddingLeft: "24px",
            }}
          >
            {treatments.map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="
                  flex-shrink-0
                  w-[420px] md:w-[460px]
                  min-w-[420px]
                  bg-white
                  rounded-3xl
                  p-6
                  border border-gray-200
                  transition-all duration-300
                  group
                  hover:border-[#8BC34A]/40
                "
                style={{ scrollSnapAlign: "start" }}
              >
                {/* TOP */}
                <div className="flex justify-between items-start mb-5">
                  <div>
                    <h3 className="text-[22px] font-semibold text-[#0a1628]">
                      {t.title}
                    </h3>
                    <p className="text-gray-500 text-[15px] mt-2 max-w-[320px]">
                      {t.desc}
                    </p>
                  </div>

                  <div className="
                    w-10 h-10 rounded-full
                    bg-[#8BC34A]/10
                    flex items-center justify-center
                    text-[#8BC34A]
                    group-hover:bg-[#8BC34A]
                    group-hover:text-white
                    transition-all
                  ">
                    →
                  </div>
                </div>

                {/* IMAGE */}
                <div className="relative h-[260px] rounded-2xl overflow-hidden">
                  <Image
                    src={t.image}
                    alt={t.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                {/* CTA */}
                <div className="mt-6">
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="inline-flex items-center gap-2 text-[#8BC34A] font-medium group-hover:gap-3 transition-all"
                  >
                    Explore Treatment →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        NAV
        <div className="flex justify-end gap-3 mt-10">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="w-12 h-12 rounded-full border border-white/40 text-white/60 hover:text-white hover:border-white transition disabled:opacity-20"
          >
            ←
          </button>

          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="w-12 h-12 rounded-full border border-white/40 text-white/60 hover:text-white hover:border-white transition disabled:opacity-20"
          >
            →
          </button>
        </div>

      </div>
    </section>
  );
}