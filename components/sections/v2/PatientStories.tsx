"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { ArrowRight } from "lucide-react";

const stories = [
  {
    condition: "CKD — STAGE 3",
    quote:
      "Creatinine came down from 4.1 to 1.8 in four months. My nephrologist had no explanation for it. Dr. Joshi's protocol did what three years of management couldn't.",
    name: "Sanjay Das",
    location: "Mumbai",
    detail: "CKD Stage 3 · Kidney Treatment Protocol",
  },
  {
    condition: "CKD — STAGE 4",
    quote:
      "I was told I'd be on dialysis within a year. Two years later I still haven't started. GFR has held steady. I didn't believe it was possible until it happened.",
    name: "Priya Nair",
    location: "Pune",
    detail: "CKD Stage 4 · Dialysis Prevention Protocol",
  },
  {
    condition: "CANCER SUPPORT",
    quote:
      "I was exhausted from chemo. Within weeks of starting the integrative protocol, my energy came back. The side effects became manageable. It made all the difference to my quality of life.",
    name: "Ramesh Kulkarni",
    location: "Nashik",
    detail: "Breast Cancer · Integrative Oncology Support",
  },
  {
    condition: "CKD — STAGE 2",
    quote:
      "Caught early and managed aggressively. Biomarkers have been stable for 18 months. The monitoring here is unlike anything I experienced at a regular hospital.",
    name: "Anita Sharma",
    location: "Thane",
    detail: "CKD Stage 2 · Preventive Protocol",
  },
];

export default function PatientStories() {
  return (
    <section className="bg-[#F8FAFF] py-24 px-6">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <FadeIn direction="up" className="mb-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#2D6A4F] font-semibold mb-5">
            Patient Outcomes
          </p>
          <h2 className="text-[38px] md:text-[50px] font-light text-[#0F1E38] leading-[1.1] tracking-tight">
            Real recoveries.{" "}
            <span
              className="italic"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
            >
              Tracked in labs.
            </span>
          </h2>
        </FadeIn>

        {/* Story cards */}
        <div
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {stories.map((s, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[360px] rounded-2xl p-8 bg-white border border-[#E3EAF7] shadow-sm hover:shadow-[0_10px_40px_rgba(27,58,107,0.08)] transition-all duration-300 flex flex-col justify-between"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Condition tag */}
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#1B3A6B] uppercase mb-5">
                  {s.condition}
                </p>

                {/* Quote mark */}
                <span
                  className="text-[56px] leading-none text-[#1B3A6B]/10 font-serif block -mt-2 mb-0"
                >
                  "
                </span>

                {/* Quote */}
                <p className="text-[#0F1E38] text-[15px] leading-[1.7] -mt-4">
                  {s.quote}
                </p>
              </div>

              {/* Attribution */}
              <div className="mt-8 pt-6 border-t border-[#EEF3FB] flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1B3A6B]/10 flex items-center justify-center font-bold text-[#1B3A6B] text-[14px]">
                  {s.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0F1E38]">{s.name}</p>
                  <p className="text-[11px] text-[#4A5E7A] mt-0.5">
                    {s.location} · {s.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12">
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 text-[#0F1E38] text-[13px] font-semibold uppercase tracking-[0.12em] hover:gap-3 transition-all"
          >
            View All Patient Stories <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </section>
  );
}
