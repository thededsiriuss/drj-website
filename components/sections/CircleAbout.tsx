"use client";

import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

export default function AboutSection() {
  return (
    <section className="relative py-20 bg-[#f6f3ec] overflow-hidden">

      {/* SOFT BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-120px] left-[-100px] w-[500px] h-[500px] bg-[#8BC34A]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-120px] right-[-100px] w-[500px] h-[500px] bg-[#1B3A6B]/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT VISUAL */}
          <FadeIn direction="left">
            <div className="relative">

              {/* MAIN IMAGE */}
              <div className="relative w-full h-[500px] rounded-[28px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.15)]">
                <Image
                  src="/small image.jpg"
                  alt="Consultation"
                  fill
                  className="object-cover"
                />
              </div>

              {/* GLASS FLOAT CARD */}
              <div className="
                absolute -bottom-10 left-10
                bg-white/80 backdrop-blur-xl
                border border-white/40
                px-8 py-6
                rounded-2xl
                shadow-xl
              ">
                <p className="text-3xl font-semibold text-[#0a1628]">35+</p>
                <p className="text-sm text-gray-600">Years Clinical Experience</p>
              </div>
            </div>
          </FadeIn>

          {/* RIGHT CONTENT */}
          <FadeIn direction="right">
            <div className="max-w-xl">

              {/* Eyebrow */}
              <p className="text-xs uppercase tracking-[0.28em] text-[#8BC34A] font-medium">
                About Our Practice
              </p>

              {/* Heading */}
              <h2 className="
                mt-4
                text-[34px]
                md:text-[48px]
                leading-[1.2]
                font-light
                text-[#0a1628]
              ">
                Where tradition meets
                <br />
                <span className="italic text-[#8BC34A]" style={{ fontFamily: "Georgia, serif" }}>
                  clinical precision
                </span>
              </h2>

              {/* Paragraph */}
              <p className="mt-6 text-[#5f6470] leading-relaxed text-[17px]">
                With over 35 years of clinical experience, Dr. Vyankatesh Joshi’s approach to Ayurveda goes beyond symptom management  -  focusing on restoring balance, strengthening the body, and enabling long-term recovery through personalised protocols at our Holistic Multispeciality Clinic across Mumbai, Pune, Nashik, and Thane.
              </p>

              {/* PREMIUM DIVIDER */}
              <div className="mt-8 w-12 h-[2px] bg-[#8BC34A]" />

              {/* MINIMAL HIGHLIGHTS (NO CARDS) */}
              <div className="mt-10 space-y-6">

                {[
                  "Certified Ayurvedic Expertise (BAMS + MD)",
                  "10,000+ Patients Treated Successfully",
                  "5 Clinic Branches Across Maharashtra",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">

                    <div className="
                      w-6 h-6 rounded-full
                      bg-[#8BC34A]/20
                      flex items-center justify-center
                      text-[#8BC34A] text-xs
                      mt-1
                    ">
                      ✓
                    </div>

                    <p className="text-[#0a1628] text-[15px] leading-relaxed">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

              {/* CTA */}
              <div className="mt-12 flex gap-5 flex-wrap">

                <Link
                  href="/about"
                  className="
                    px-7 py-3.5
                    bg-[#8BC34A]
                    text-white
                    rounded-lg
                    font-medium
                    shadow-[0_10px_30px_rgba(139,195,74,0.35)]
                    hover:scale-[1.05]
                    transition
                  "
                >
                  Learn More
                </Link>

                <Link
                  href="/contact"
                  className="
                    text-[#0a1628]
                    font-medium
                    flex items-center gap-2
                    hover:gap-3
                    transition-all
                  "
                >
                  Book Consultation →
                </Link>

              </div>

            </div>
          </FadeIn>

        </div>

      </div>
    </section>
  );
}