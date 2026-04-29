"use client";

import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { Leaf, Star } from "lucide-react";

const benefits = [
  {
    label: "Pulse Diagnosis & Case History",
    desc: "Nadi pariksha and full diagnostic audit before a single herb is prescribed.",
  },
  {
    label: "Condition-Specific Protocols",
    desc: "Separate pathways for CKD, cancer support, diabetes, and autoimmune disorders.",
  },
  {
    label: "Authentic Ayurvedic Formulations",
    desc: "Classical herbs only. No synthetics or dependency.",
  },
  {
    label: "Diet & Lifestyle Integration",
    desc: "Food and daily rhythm are core treatment tools.",
  },
  {
    label: "Integrative Care Model",
    desc: "Works alongside your existing doctors and medications.",
  },
  {
    label: "Outcome-Tracked Recovery",
    desc: "Progress measured through labs, symptoms, and wellbeing.",
  },
];

export default function ScopeOfCare() {
  return (
    <section className="bg-[#f8f6f2] py-28">
      <div className="max-w-[1400px] mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <FadeIn direction="up" className="max-w-xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-6">
              <Leaf size={14} className="text-[#8BC34A]" />
              <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
                Our Approach
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-[34px] md:text-[48px] leading-[1.1] font-light text-[#0a1628] mb-6">
              What makes our
              <br />
              <span className="text-[#8BC34A] italic font-normal">
                treatment different
              </span>
            </h2>

            {/* Paragraph */}
            <p className="text-gray-600 text-[17px] leading-relaxed mb-12">
              Each treatment is designed from clinical diagnosis, your medical
              history, and the specific pathology of your condition  -  not a
              generic Ayurvedic template.
            </p>

            {/* BENEFITS LIST (EDITORIAL STYLE) */}
            <div className="space-y-8">
              {benefits.map((b, i) => (
                <FadeIn key={b.label} delay={i * 0.05}>
                  <div className="group flex gap-4">

                    {/* Minimal bullet */}
                    <div className="mt-2 w-2 h-2 rounded-full bg-[#8BC34A]" />

                    {/* Content */}
                    <div className="border-b border-gray-200 pb-6 group-hover:border-[#8BC34A]/40 transition">
                      <p className="text-[16px] font-medium text-[#0a1628]">
                        {b.label}
                      </p>
                      <p className="text-[14px] text-gray-500 mt-2 leading-relaxed max-w-[420px]">
                        {b.desc}
                      </p>
                    </div>

                  </div>
                </FadeIn>
              ))}
            </div>

          </FadeIn>

          {/* RIGHT SIDE */}
          <FadeIn direction="up" className="relative h-[620px] rounded-[32px] overflow-hidden">

            {/* IMAGE */}
            <Image
              src="https://images.unsplash.com/photo-1576669801945-8c35e6a3cb97?w=900&auto=format&fit=crop&q=80"
              alt="Ayurvedic treatment"
              fill
              className="object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

            {/* FLOATING GLASS CARD */}
            <div className="
              absolute bottom-10 left-10
              bg-white/80 backdrop-blur-xl
              border border-white/40
              rounded-2xl
              p-6
              shadow-[0_20px_60px_rgba(0,0,0,0.15)]
              max-w-[260px]
            ">

              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8BC34A] mb-1">
                Dr. Venkatesh Joshi
              </p>

              <p className="text-[#0a1628] font-semibold text-[15px]">
                BAMS + MD (Ayu)
              </p>

              <p className="text-gray-500 text-[13px] mt-1">
                35+ Years · 5 Clinics
              </p>

              <div className="flex gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#8BC34A" className="text-[#8BC34A]" />
                ))}
              </div>

            </div>

          </FadeIn>

        </div>

      </div>
    </section>
  );
}