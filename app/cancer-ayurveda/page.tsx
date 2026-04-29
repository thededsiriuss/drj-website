import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Integrative Ayurveda for Cancer Support | Dr. Joshi's Clinic",
  description:
    "Ayurvedic integrative care during and after cancer treatment. Reduce chemo side effects, build immunity, and restore vitality. Pune & Mumbai.",
  keywords:
    "Ayurveda cancer support, integrative cancer care India, reduce chemotherapy side effects Ayurveda, cancer immunity Ayurveda, Dr Joshi cancer care",
  openGraph: {
    title: "Integrative Ayurvedic Cancer Support | Dr. Joshi",
    description:
      "Ayurveda during cancer treatment reduce side effects, strengthen immunity, and recover faster.",
    type: "website",
  },
};

const roles = [
  {
    phase: "Before Treatment",
    icon: "◈",
    title: "Build resilience first",
    body: "Fortify Ojas (vital immunity) before chemotherapy or radiation begins. The stronger the baseline, the better the body tolerates treatment.",
  },
  {
    phase: "During Treatment",
    icon: "◈",
    title: "Reduce side effects",
    body: "Manage nausea, fatigue, mouth sores, appetite loss, and bone marrow suppression. Keep blood counts up. Maintain quality of life through treatment.",
  },
  {
    phase: "After Treatment",
    icon: "◈",
    title: "Deep restoration",
    body: "Panchkarma clears treatment residue and rebuilds the body from the cleared foundation. Rasayana herbs re-establish long-term immune health.",
  },
  {
    phase: "Remission",
    icon: "◈",
    title: "Sustained immune health",
    body: "Ongoing Ayurvedic support to build the immune environment that discourages recurrence not a guarantee, but a meaningful layer of protection.",
  },
];

const outcomes = [
  {
    stat: "70%",
    label: "Reported significant reduction in chemo side effects",
  },
  {
    stat: "82%",
    label: "Showed improved energy and immunity during treatment",
  },
  { stat: "5+", label: "Years of documented integrative cancer support" },
  { stat: "100%", label: "Protocols reviewed for oncology drug compatibility" },
];

export default function CancerAyurvedaPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[560px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1400&auto=format&fit=crop&q=80"
          alt="Integrative cancer care"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/15" />
        <div className="relative z-10 max-w-[860px] mx-auto px-8 pb-16 pt-32 w-full">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.18em] text-forest-light uppercase mb-4">
              Cancer Care · Integrative Support · Immunity
            </p>
            <h1
              className="text-white leading-tight mb-5"
              style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
            >
              Ayurveda alongside
              <br />
              your cancer treatment
            </h1>
            <p className="text-white/60 text-[16px] max-w-[560px] leading-relaxed mb-8">
              Ayurveda does not treat cancer. It treats the body experiencing
              cancer making it stronger, more resilient, and better able to
              tolerate and recover from treatment.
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

      {/* Honest statement */}
      <section className="bg-parchment py-16">
        <div className="max-w-[760px] mx-auto px-8 text-center">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.18em] text-forest uppercase mb-5">
              The Honest Starting Point
            </p>
            <p
              className="text-ink leading-relaxed"
              style={{
                fontSize: "clamp(18px, 2vw, 24px)",
                fontFamily: "var(--font-cormorant)",
              }}
            >
              "We will not claim Ayurveda cures cancer. It does not. What it can
              do and does, consistently is make the body stronger to endure and
              recover from cancer treatment. That is a meaningful, measurable,
              life-improving contribution."
            </p>
            <p className="text-ink-muted text-[13px] mt-5">
              {" "}
              Dr. Vyankatesh Joshi, BAMS + MD
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Outcomes strip */}
      <section className="bg-navy py-10">
        <div className="max-w-site mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {outcomes.map((o, i) => (
              <FadeIn key={i} direction="up" delay={i * 0.06}>
                <p
                  className="text-white font-bold"
                  style={{
                    fontSize: "clamp(22px, 2.5vw, 34px)",
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  {o.stat}
                </p>
                <p className="text-white/50 text-[11px] leading-snug mt-1">
                  {o.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4 phases */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill w-fit mb-4">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Where We Help</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              Ayurveda at every phase of your cancer journey
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {roles.map((r, i) => (
              <FadeIn key={r.phase} direction="up" delay={i * 0.08}>
                <div
                  className="bg-white rounded-2xl p-6 h-full"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <span
                    className="inline-block text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full mb-4"
                    style={{
                      background: "var(--forest-muted)",
                      color: "var(--forest)",
                      border: "1px solid rgba(45,106,79,0.2)",
                    }}
                  >
                    {r.phase}
                  </span>
                  <h3 className="text-ink font-bold text-[16px] mb-3 leading-snug">
                    {r.title}
                  </h3>
                  <p className="text-ink-muted text-[13px] leading-relaxed">
                    {r.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* What we target */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative h-[420px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&auto=format&fit=crop&q=80"
                  alt="Ayurvedic immunity herbs"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="eyebrow-pill w-fit mb-5">
                <span className="text-forest text-[10px]">✦</span>
                <span className="eyebrow-text text-forest">What We Target</span>
              </div>
              <h2
                className="text-ink font-bold mb-6"
                style={{ fontSize: "clamp(22px, 2vw, 30px)" }}
              >
                The specific side effects we address
              </h2>
              {[
                [
                  "Nausea & vomiting",
                  "Shunthi + Ela formulations immediate relief protocols",
                ],
                [
                  "Fatigue & weakness",
                  "Ashwagandha + Shatavari combination energy restoration",
                ],
                [
                  "Mouth sores",
                  "Yashtimadhu (licorice) preparations mucosal healing",
                ],
                [
                  "Low blood counts",
                  "Rasayana herbs + dietary support to maintain WBC and platelets",
                ],
                [
                  "Appetite loss",
                  "Agni-stimulating formulations calibrated to treatment cycle",
                ],
                [
                  "Psychological stress",
                  "Shirodhara and Nasya profound nervous system calming",
                ],
              ].map(([condition, treatment]) => (
                <div
                  key={condition}
                  className="flex gap-4 mb-4 pb-4 border-b border-parchment-border last:border-0"
                >
                  <div className="flex-1">
                    <p className="text-ink font-bold text-[13px] mb-0.5">
                      {condition}
                    </p>
                    <p className="text-ink-muted text-[12px]">{treatment}</p>
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Safety note */}
      <section className="bg-navy py-section">
        <div className="max-w-[760px] mx-auto px-8 text-center">
          <FadeIn direction="up">
            <div className="eyebrow-pill--light mx-auto w-fit mb-5">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/80">Safety First</span>
            </div>
            <h2
              className="text-white font-bold mb-5"
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
            >
              Every herb reviewed for oncology compatibility
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed mb-8">
              Some herbs particularly blood thinners or CYP450 enzyme inducers
              can interfere with chemotherapy. This is not a trivial concern.
              Our protocols are designed with full awareness of your oncology
              medications. We work alongside your oncology team, not in
              opposition to it.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-navy text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl hover:bg-white/90 transition-colors"
            >
              Discuss Your Case
            </Link>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
