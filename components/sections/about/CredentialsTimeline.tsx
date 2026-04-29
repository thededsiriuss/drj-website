"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";

const milestones = [
  {
    year: "1990",
    title: "BAMS Degree",
    desc: "Completed Bachelor of Ayurvedic Medicine & Surgery. Graduated with distinction.",
  },
  {
    year: "1995",
    title: "MD Ayurveda",
    desc: "Post-graduate specialisation in Ayurvedic Medicine. Research focus: chronic disease management.",
  },
  {
    year: "2004",
    title: "Founded the Clinic",
    desc: "Opened the first Dr. Joshi's Holistic Clinic in Dadar West, Mumbai. Started with a waitlist.",
  },
  {
    year: "2010",
    title: "Panchkarma Centre",
    desc: "Established a dedicated Panchkarma therapy centre one of the first in the region.",
  },
  {
    year: "2015",
    title: "5-Clinic Expansion",
    desc: "Expanded to Borivali, Thane, Nashik, and Pune. Multi-location practice across Maharashtra.",
  },
  {
    year: "2020+",
    title: "Overseas Reach",
    desc: "Extended to 1,000+ overseas patients via online consultation. Patients from 20+ countries.",
  },
];

export default function CredentialsTimeline() {
  return (
    <section className="bg-parchment-dark py-section">
      <div className="max-w-site mx-auto px-8">
        <FadeIn direction="up" className="mb-14">
          <div className="eyebrow-pill w-fit mb-5">
            <span className="text-forest text-[10px]">✦</span>
            <span className="eyebrow-text text-forest">
              Legacy & Milestones
            </span>
          </div>
          <h2
            className="text-ink font-bold leading-tight"
            style={{ fontSize: "clamp(28px, 3vw, 42px)" }}
          >
            35 years. One mission.
            <br />
            <span className="text-highlight">10,000 recoveries.</span>
          </h2>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[39px] top-0 bottom-0 w-px bg-parchment-border hidden sm:block" />

          <div className="flex flex-col gap-8">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className="flex items-start gap-6 sm:gap-8"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Year badge acts as timeline node */}
                <div className="flex-shrink-0 w-20 flex flex-col items-center gap-1 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center shadow-md">
                    <span className="text-white text-[8px] font-bold tracking-wide">
                      ●
                    </span>
                  </div>
                  <span className="text-navy text-[11px] font-bold tracking-[0.06em]">
                    {m.year}
                  </span>
                </div>

                {/* Content */}
                <div
                  className="flex-1 bg-parchment rounded-xl p-5 accent-border-forest"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <h3 className="text-ink text-[15px] font-bold mb-1">
                    {m.title}
                  </h3>
                  <p className="text-ink-muted text-[13px] leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
