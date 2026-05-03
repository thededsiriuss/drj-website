"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  minimal?: boolean;
}

const areas = [
  {
    slug: "ckd-kidney-treatment",
    tag: "CHRONIC KIDNEY DISEASE",
    title: "CKD Treatment",
    fullDesc:
      "Chronic kidney disease is progressive — but progression is not inevitable. Our integrated nephrology protocol tracks GFR, creatinine, and urinary markers at every stage, building a treatment plan designed to slow decline, reduce complications, and in many cases achieve measurable recovery.",
    minimalDesc: "Measurable outcomes for every stage of CKD.",
    outcomes: [
      "Creatinine and GFR tracked from day one",
      "Dialysis prevention protocols",
      "Stages 2 through 5 managed",
    ],
    image: "/kidney treatment.avif",
    cta: "CKD Treatment",
  },
  {
    slug: "cancer-ayurveda",
    tag: "CANCER CARE",
    title: "Integrative Cancer Support",
    fullDesc:
      "Cancer treatment shouldn't stop at the oncology ward. Our integrative support protocols work alongside conventional chemotherapy, radiation, and surgery — reducing treatment side effects, strengthening immune response, and supporting recovery through a clinically coordinated care plan.",
    minimalDesc: "Integrative support alongside conventional oncology.",
    outcomes: [
      "Coordinated with your oncologist's protocol",
      "Side effect reduction and immune support",
      "Recovery monitoring via tumour markers",
    ],
    image: "/cancer-treatment.jpg",
    cta: "Cancer Care",
  },
];

export default function FocusAreas({ minimal = false }: Props) {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#2D6A4F] font-semibold mb-5">
            What We Treat
          </p>
          <h2 className="text-[38px] md:text-[50px] font-light text-[#0F1E38] leading-[1.1] tracking-tight">
            {minimal ? (
              "Two conditions. One integrated protocol."
            ) : (
              <>
                Focused care for CKD and cancer —<br />
                <span
                  className="italic"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  not a general clinic
                </span>
              </>
            )}
          </h2>
        </div>

        {/* 2 Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {areas.map((area, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.55 }}
              className="group rounded-3xl overflow-hidden border border-[#E3EAF7] bg-[#F8FAFF] hover:shadow-[0_20px_60px_rgba(27,58,107,0.1)] transition-all duration-400"
            >
              {/* Image */}
              <div className="relative h-[260px] w-full overflow-hidden">
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Tag overlay */}
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1.5 bg-[#0F2347]/80 backdrop-blur-sm text-white text-[10px] uppercase tracking-[0.2em] font-semibold rounded-full">
                    {area.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-[#0F1E38] text-[26px] font-semibold mb-4 leading-snug">
                  {area.title}
                </h3>
                <p className="text-[#4A5E7A] text-[15px] leading-relaxed mb-6">
                  {minimal ? area.minimalDesc : area.fullDesc}
                </p>

                {!minimal && (
                  <ul className="space-y-2.5 mb-8">
                    {area.outcomes.map((outcome, j) => (
                      <li key={j} className="flex items-start gap-3 text-[#0F1E38] text-[14px]">
                        <div className="mt-[3px] w-4 h-4 rounded-full bg-[#2D6A4F]/15 flex items-center justify-center flex-shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F]" />
                        </div>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  href={`/${area.slug}`}
                  className="inline-flex items-center gap-2 text-[#1B3A6B] text-[13px] font-semibold uppercase tracking-[0.12em] group-hover:gap-3 transition-all"
                >
                  Explore {area.cta} →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
