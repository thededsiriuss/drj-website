"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";

const categories = [
  "All",
  "Kidney",
  "Cancer",
  "Metabolic",
  "Musculoskeletal",
  "Immunity",
  "Detox",
];

const treatments = [
  {
    slug: "kidney-disease",
    category: "Kidney",
    condition: "KIDNEY DISEASE",
    title: "Ayurvedic Kidney Care",
    desc: "Slow CKD progression naturally. Reduce creatinine levels. Avoid dialysis through authentic Ayurvedic protocols and dietary correction.",
    image:
      "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=700&auto=format&fit=crop&q=80",
    tag: "Most Sought",
    outcomes: [
      "Creatinine reduction",
      "CKD progression halt",
      "Dialysis avoidance",
    ],
  },
  {
    slug: "cancer-care",
    category: "Cancer",
    condition: "CANCER CARE",
    title: "Integrative Cancer Support",
    desc: "Complement oncology with Ayurveda. Strengthen immunity, reduce treatment side effects, and support systemic recovery.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&auto=format&fit=crop&q=80",
    tag: null,
    outcomes: [
      "Improved immunity",
      "Reduced chemo side effects",
      "Systemic recovery",
    ],
  },
  {
    slug: "diabetes",
    category: "Metabolic",
    condition: "DIABETES & METABOLISM",
    title: "Metabolic Disorder Treatment",
    desc: "Reverse insulin resistance. Restore pancreatic function naturally. Reduce dependency on medication through lifestyle + herbal protocols.",
    image:
      "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=700&auto=format&fit=crop&q=80",
    tag: null,
    outcomes: [
      "HbA1c reduction",
      "Medication reduction",
      "Metabolic restoration",
    ],
  },
  {
    slug: "joint-spine",
    category: "Musculoskeletal",
    condition: "JOINT & SPINE",
    title: "Arthritis & Back Pain Relief",
    desc: "Reduce inflammation naturally. Restore joint mobility. Zero steroid dependency through targeted Panchkarma and herbal treatment.",
    image:
      "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=700&auto=format&fit=crop&q=80",
    tag: null,
    outcomes: [
      "Reduced inflammation",
      "Restored mobility",
      "Pain relief without steroids",
    ],
  },
  {
    slug: "immunity",
    category: "Immunity",
    condition: "IMMUNITY & INFECTIONS",
    title: "Immunity Restoration",
    desc: "Build a resilient immune system through Rasayana therapy. Address recurrent infections, autoimmune conditions, and chronic fatigue.",
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=700&auto=format&fit=crop&q=80",
    tag: null,
    outcomes: ["Stronger immunity", "Fewer infections", "Energy restoration"],
  },
  {
    slug: "panchkarma",
    category: "Detox",
    condition: "PANCHKARMA",
    title: "Deep Detox & Rejuvenation",
    desc: "The five sacred detox therapies. Total cellular cleanse and reset. Recommended as both standalone treatment and complement to chronic care.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&auto=format&fit=crop&q=80",
    tag: "Signature",
    outcomes: ["Full cellular cleanse", "Systemic reset", "Sustained energy"],
  },
  {
    slug: "liver-digestive",
    category: "Metabolic",
    condition: "LIVER & DIGESTIVE",
    title: "Liver & Gut Health",
    desc: "Restore liver function, address fatty liver, IBS, colitis, and chronic digestive disorders through deep Ayurvedic detox.",
    image:
      "https://images.unsplash.com/photo-1552693673-1bf958298935?w=700&auto=format&fit=crop&q=80",
    tag: null,
    outcomes: [
      "Liver function restored",
      "Gut microbiome balance",
      "Digestive relief",
    ],
  },
  {
    slug: "womens-health",
    category: "Metabolic",
    condition: "WOMEN'S HEALTH",
    title: "Women's Hormonal Health",
    desc: "PCOS, thyroid, hormonal imbalance, and fertility support. Ayurvedic protocols designed for the female constitution.",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=700&auto=format&fit=crop&q=80",
    tag: null,
    outcomes: ["Hormonal balance", "PCOS management", "Fertility support"],
  },
];

export default function TreatmentsGrid() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? treatments
      : treatments.filter((t) => t.category === active);

  return (
    <section className="bg-parchment py-section">
      <div className="max-w-site mx-auto px-8">
        {/* Filter tabs */}
        <FadeIn direction="up" className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase transition-all duration-200 ${
                active === cat
                  ? "bg-navy text-white"
                  : "bg-white text-ink-muted hover:text-navy"
              }`}
              style={{
                border:
                  active === cat
                    ? "1px solid transparent"
                    : "1px solid var(--parchment-border)",
              }}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filtered.map((t, i) => (
              <motion.div
                key={t.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden flex flex-col group card-shadow card-shadow-hover"
                style={{ border: "1px solid var(--parchment-border)" }}
              >
                {/* Image */}
                <div className="relative h-[200px] overflow-hidden">
                  <Image
                    src={t.image}
                    alt={t.condition}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {t.tag && (
                    <span className="absolute top-3 left-3 bg-cta text-white text-[10px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full z-10">
                      {t.tag}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-6">
                  <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-1.5">
                    {t.condition}
                  </p>
                  <h3 className="text-ink text-[16px] font-bold leading-snug mb-3">
                    {t.title}
                  </h3>
                  <p className="text-ink-muted text-[12px] leading-relaxed flex-1 mb-4">
                    {t.desc}
                  </p>

                  {/* Outcome chips */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {t.outcomes.map((o) => (
                      <span
                        key={o}
                        className="text-[10px] text-forest font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: "var(--forest-muted)",
                          border: "1px solid rgba(45,106,79,0.15)",
                        }}
                      >
                        {o}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/treatments/${t.slug}`}
                    className="btn-navy text-[10px] self-start"
                  >
                    LEARN MORE
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
