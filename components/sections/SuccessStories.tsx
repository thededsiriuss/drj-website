"use client";

import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { ArrowRight, Leaf } from "lucide-react";

const stories = [
  {
    type: "quote",
    condition: "CKD KIDNEY DISEASE",
    quote:
      "Creatinine went from 4.1 to 1.8 in four months. My nephrologist was stunned. Dr. Joshi's Ayurvedic protocol did what three years of conventional management couldn't.",
    name: "Sanjay Das",
    location: "Mumbai",
    sessions: "CKD Stage 3 • Ayurvedic Kidney Treatment",
  },
  {
    type: "photo",
    condition: "JOINT & SPINE CARE",
    name: "Shaileja Patil",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=520",
  },
  {
    type: "quote",
    condition: "TYPE 2 DIABETES",
    quote:
      "HbA1c dropped from 9.8 to 6.2 in six months. Reduced insulin under Dr. Joshi's supervision. No crash. Just real, consistent recovery with Ayurvedic treatment.",
    name: "Ramesh K.",
    location: "Nashik",
    sessions: "Ayurvedic Diabetes Protocol • 8 Sessions",
  },
  {
    type: "photo",
    condition: "CANCER SUPPORT",
    name: "Lakshman Sawant",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=520",
  },
];

export default function SuccessStories() {
  return (
    <section className="relative py-20 overflow-hidden bg-[#f8fafc]">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-[#8BC34A]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-[#1B3A6B]/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <FadeIn direction="up" className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Leaf size={14} className="text-[#8BC34A]" />
            <span className="text-xs uppercase tracking-[0.25em] text-gray-500">
              Patient Outcomes
            </span>
          </div>

          <h2 className="text-[34px] md:text-[48px] font-light text-[#0a1628] leading-tight">
            Real recoveries.
            <br />
            <span
              className="italic text-[#8BC34A]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Real lives transformed
            </span>
          </h2>
        </FadeIn>

        {/* SCROLL TRACK */}
        <div
          className="flex gap-8 overflow-x-auto pb-6 scrollbar-none"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {stories.map((s, i) =>
            s.type === "quote" ? (
              <div
                key={i}
                className="
                  flex-shrink-0
                  w-[380px]
                  rounded-2xl
                  p-8
                  bg-white
                  border border-gray-200
                  shadow-sm
                  hover:shadow-xl
                  transition
                  flex flex-col justify-between
                "
                style={{ scrollSnapAlign: "start" }}
              >
                {/* CONDITION */}
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8BC34A] uppercase mb-6">
                  {s.condition}
                </p>

                {/* QUOTE ICON */}
                <span
                  className="text-[60px] leading-none text-[#8BC34A]/20 font-serif"
                >
                  "
                </span>

                {/* QUOTE TEXT */}
                <p className="text-[#0a1628] text-[16px] leading-relaxed italic -mt-6">
                  {s.quote}
                </p>

                {/* USER */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#8BC34A]/10 flex items-center justify-center font-bold text-[#8BC34A]">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0a1628]">
                      {s.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {s.location} · {s.sessions}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={i}
                className="
                  flex-shrink-0
                  w-[300px]
                  h-[420px]
                  rounded-2xl
                  overflow-hidden
                  relative
                  group
                  shadow-md
                  hover:shadow-2xl
                  transition
                "
                style={{ scrollSnapAlign: "start" }}
              >
                {/* IMAGE */}
                <Image
                  src={s.image!}
                  alt={s.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* DARK GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* CONTENT */}
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] tracking-[0.15em] text-white/60 uppercase mb-1">
                    {s.condition}
                  </p>
                  <p className="text-white text-lg font-semibold">
                    {s.name}
                  </p>
                  <p className="text-white/70 text-sm">{s.location}</p>
                </div>
              </div>
            )
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            href="/success-stories"
            className="
              inline-flex items-center gap-2
              text-[#0a1628]
              font-medium
              hover:gap-3
              transition
            "
          >
            View all success stories <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}