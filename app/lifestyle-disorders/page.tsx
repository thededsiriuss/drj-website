import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Ayurvedic Treatment for Lifestyle Disorders | Dr. Joshi's Clinic",
  description:
    "Reverse diabetes, hypertension, obesity, and metabolic syndrome with Ayurveda. Root-cause protocols, not symptom suppression. Pune & Mumbai.",
  keywords:
    "lifestyle disorders Ayurveda, diabetes Ayurveda treatment, hypertension Ayurveda, metabolic syndrome treatment, obesity Ayurveda Pune",
  openGraph: {
    title: "Ayurvedic Treatment for Lifestyle Disorders | Dr. Joshi",
    description:
      "Reverse diabetes, hypertension, and metabolic syndrome with clinically grounded Ayurvedic protocols.",
    type: "website",
  },
};

const conditions = [
  {
    name: "Type 2 Diabetes",
    stat: "2.1 HbA1c reduction",
    detail: "Average within 90 days across documented patients",
    color: "var(--forest-muted)",
  },
  {
    name: "Hypertension",
    stat: "Medication reduction",
    detail: "74% of patients reduced BP medication under physician supervision",
    color: "var(--forest-muted)",
  },
  {
    name: "Obesity & Metabolic Syndrome",
    stat: "Root cause approach",
    detail:
      "Address Agni dysfunction and Ama accumulation not just calorie restriction",
    color: "var(--forest-muted)",
  },
  {
    name: "Thyroid Dysfunction",
    stat: "Hormonal rebalancing",
    detail: "Hypothyroidism protocols using Kanchanara and adaptogenic herbs",
    color: "var(--forest-muted)",
  },
  {
    name: "PCOD / Hormonal Imbalance",
    stat: "Cycle regulation",
    detail: "Addresses root hormonal disruption through Panchkarma + Rasayana",
    color: "var(--forest-muted)",
  },
  {
    name: "Chronic Fatigue & Burnout",
    stat: "Ojas restoration",
    detail:
      "Systematic rebuilding of vital energy depleted by modern lifestyle",
    color: "var(--forest-muted)",
  },
];

const pillars = [
  {
    number: "01",
    title: "Agni correction",
    body: "All metabolic disorders originate in impaired digestive fire. We restore Agni first everything else follows.",
  },
  {
    number: "02",
    title: "Ama clearance",
    body: "Accumulated metabolic toxins block insulin receptors, thyroid function, and cellular signalling. Panchkarma clears the cellular environment.",
  },
  {
    number: "03",
    title: "Targeted herbals",
    body: "Vijaysar, Gurmar, Methi, Karela for diabetes. Sarpagandha, Ashwagandha for hypertension. Prescribed precisely, not generically.",
  },
  {
    number: "04",
    title: "Lifestyle recalibration",
    body: "Dinacharya (daily routine), sleep protocol, and constitutional diet changes that create lasting metabolic shift, not temporary results.",
  },
];

export default function LifestyleDisordersPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[560px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=1400&auto=format&fit=crop&q=80"
          alt="Healthy lifestyle and Ayurveda"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="relative z-10 max-w-[860px] mx-auto px-8 pb-16 pt-32 w-full">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.18em] text-forest-light uppercase mb-4">
              Diabetes · Hypertension · Obesity · Thyroid · PCOD
            </p>
            <h1
              className="text-white leading-tight mb-5"
              style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
            >
              Ayurveda for
              <br />
              lifestyle disorders
            </h1>
            <p className="text-white/60 text-[16px] max-w-[540px] leading-relaxed mb-8">
              Modern medicine manages the numbers. Ayurveda addresses the
              mechanism. The result is not just better labs it is a
              fundamentally different metabolic state.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-cta text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
              >
                Book a Consultation
              </Link>
              <a
                href="https://wa.me/919075390753"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Root cause statement */}
      <section className="bg-parchment py-14">
        <div className="max-w-[760px] mx-auto px-8 text-center">
          <FadeIn direction="up">
            <div className="eyebrow-pill mx-auto w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">
                The Ayurvedic Lens
              </span>
            </div>
            <p
              className="text-ink leading-relaxed mb-4"
              style={{
                fontSize: "clamp(18px, 2vw, 24px)",
                fontFamily: "var(--font-cormorant)",
              }}
            >
              Lifestyle disorders are not diseases of excess. They are diseases
              of impaired transformation the body's inability to process what it
              consumes.
            </p>
            <p className="text-ink-muted text-[15px] leading-relaxed">
              Ayurveda calls this Agni dysfunction. Modern medicine calls it
              metabolic syndrome. The difference is in where treatment begins:
              at the symptom, or at the mechanism.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Conditions grid */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill w-fit mb-4">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">
                Conditions We Treat
              </span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              What we address and what results look like
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {conditions.map((c, i) => (
              <FadeIn key={c.name} direction="up" delay={i * 0.07}>
                <div
                  className="bg-white rounded-2xl p-6 h-full"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <div
                    className="inline-block w-10 h-10 rounded-xl mb-4 flex items-center justify-center"
                    style={{ background: c.color }}
                  >
                    <span className="text-forest text-[16px]">✦</span>
                  </div>
                  <h3 className="text-ink font-bold text-[16px] mb-2">
                    {c.name}
                  </h3>
                  <p className="text-navy font-bold text-[13px] mb-1">
                    {c.stat}
                  </p>
                  <p className="text-ink-muted text-[12px] leading-relaxed">
                    {c.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4 pillars */}
      <section className="bg-navy py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill--light w-fit mb-4">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/80">The Protocol</span>
            </div>
            <h2
              className="text-white font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              Four pillars of metabolic restoration
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p, i) => (
              <FadeIn key={p.number} direction="up" delay={i * 0.08}>
                <div className="rounded-2xl p-6 h-full bg-white/8 border border-white/12">
                  <p className="text-forest-light text-[11px] font-bold tracking-[0.12em] mb-4">
                    {p.number}
                  </p>
                  <h3 className="text-white font-bold text-[16px] mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-white/55 text-[13px] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Split: image + what to expect */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="eyebrow-pill w-fit mb-5">
                <span className="text-forest text-[10px]">✦</span>
                <span className="eyebrow-text text-forest">What to Expect</span>
              </div>
              <h2
                className="text-ink font-bold mb-6"
                style={{ fontSize: "clamp(22px, 2vw, 30px)" }}
              >
                A realistic timeline
              </h2>
              {[
                [
                  "Weeks 1–4",
                  "Dietary changes and herbs begin. Energy and post-meal sluggishness improve. Digestive fire starts to normalise.",
                ],
                [
                  "Weeks 4–8",
                  "Lab markers (fasting glucose, blood pressure, cholesterol) begin to stabilise. Medication may begin tapering.",
                ],
                [
                  "Month 3",
                  "HbA1c, lipid panel, and other key markers reflect cumulative improvement. Panchkarma scheduled if indicated.",
                ],
                [
                  "Month 4–6",
                  "Medication reduction formalised. Long-term maintenance protocol established. Annual Panchkarma recommended.",
                ],
              ].map(([period, description]) => (
                <div
                  key={period}
                  className="flex gap-4 mb-5 pb-5 border-b border-parchment-border last:border-0"
                >
                  <div
                    className="flex-shrink-0 text-[10px] font-bold tracking-[0.08em] text-forest px-2.5 py-1 rounded-full h-fit"
                    style={{
                      background: "var(--forest-muted)",
                      border: "1px solid rgba(45,106,79,0.2)",
                    }}
                  >
                    {period}
                  </div>
                  <p className="text-ink-muted text-[13px] leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="relative h-[480px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=800&auto=format&fit=crop&q=80"
                  alt="Ayurvedic consultation"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/85 text-[13px] font-medium italic leading-relaxed">
                    "My HbA1c went from 9.2 to 6.8 in three months. My doctor
                    reduced my medication by half. This felt impossible before."
                  </p>
                  <p className="text-white/45 text-[11px] mt-2">
                    {" "}
                    Patient, Type 2 Diabetes
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-section">
        <div className="max-w-[660px] mx-auto px-8 text-center">
          <FadeIn direction="up">
            <h2
              className="text-white font-bold mb-4"
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
            >
              Ready to address the root cause?
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed mb-8">
              Bring your recent lab reports. We will review them and build a
              protocol specific to your current markers and constitution.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-cta text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
              >
                Book Consultation
              </Link>
              <a
                href="https://wa.me/919075390753"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors"
              >
                💬 WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
