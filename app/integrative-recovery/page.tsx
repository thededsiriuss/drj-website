import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Integrative Recovery with Ayurveda | Dr. Joshi's Clinic",
  description:
    "Post-surgical recovery, post-COVID restoration, and chronic fatigue Ayurvedic integrative protocols that rebuild what conventional medicine depletes.",
  keywords:
    "integrative recovery Ayurveda, post surgery recovery Ayurveda, post COVID Ayurveda, chronic fatigue Ayurveda, Rasayana rejuvenation Pune",
  openGraph: {
    title: "Integrative Recovery with Ayurveda | Dr. Joshi",
    description:
      "Rebuild after illness, surgery, or long-term depletion with Ayurvedic Rasayana and Panchkarma protocols.",
    type: "website",
  },
};

const recoveryContexts = [
  {
    title: "Post-Surgical Recovery",
    icon: "◈",
    body: "Surgery depletes Ojas and leaves residual inflammation. Ayurvedic restoration rebuilds tissue (dhatu) systematically, reducing recovery time and improving long-term outcome.",
    timeframe: "4–12 weeks",
  },
  {
    title: "Post-COVID Restoration",
    icon: "◈",
    body: "Long COVID fatigue, brain fog, and immune dysregulation respond well to Rasayana protocols. We address the lingering Ama and rebuild adaptive immune capacity.",
    timeframe: "6–16 weeks",
  },
  {
    title: "Chronic Fatigue & Burnout",
    icon: "◈",
    body: "Years of overextension deplete Ojas the essence of vitality. Panchkarma clears accumulated stress residue. Rasayana rebuilds what was lost.",
    timeframe: "8–20 weeks",
  },
  {
    title: "Post-Cancer Treatment",
    icon: "◈",
    body: "After chemotherapy or radiation, the body is profoundly depleted. A carefully timed Panchkarma provides the deepest systemic reset and cellular rebuilding.",
    timeframe: "12–24 weeks",
  },
  {
    title: "Autoimmune Flare Recovery",
    icon: "◈",
    body: "Autoimmune conditions leave the immune system dysregulated. Ayurveda modulates not suppresses immune function, reducing flare frequency and intensity.",
    timeframe: "8–16 weeks",
  },
  {
    title: "Neurological Rehabilitation",
    icon: "◈",
    body: "For conditions involving nerve damage, neuropathy, or neurological depletion Nasya, Shirodhara, and Basti provide the deepest nervous system restoration available in Ayurveda.",
    timeframe: "12–24 weeks",
  },
];

const rasayana = [
  {
    herb: "Ashwagandha",
    role: "Adaptogen rebuilds resilience, restores muscle mass, reduces cortisol",
  },
  {
    herb: "Shatavari",
    role: "Hormonal + immune tonic rebuilds after depletion, especially post-illness",
  },
  {
    herb: "Amalaki (Amla)",
    role: "Cellular antioxidant the most powerful Rasayana in classical texts",
  },
  {
    herb: "Guduchi",
    role: "Immunomodulator rebuilds adaptive immunity without overstimulating",
  },
  {
    herb: "Brahmi",
    role: "Neurological tonic brain fog, memory, and nervous system repair",
  },
  {
    herb: "Shilajit",
    role: "Mitochondrial support deep energy restoration at the cellular level",
  },
];

export default function IntegrativeRecoveryPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[560px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1400&auto=format&fit=crop&q=80"
          alt="Ayurvedic recovery and restoration"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="relative z-10 max-w-[860px] mx-auto px-8 pb-16 pt-32 w-full">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.18em] text-forest-light uppercase mb-4">
              Post-Surgical · Post-COVID · Chronic Fatigue · Burnout
            </p>
            <h1
              className="text-white leading-tight mb-5"
              style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
            >
              Integrative recovery
              <br />
              with Ayurveda
            </h1>
            <p className="text-white/60 text-[16px] max-w-[540px] leading-relaxed mb-8">
              Conventional medicine treats the condition. Ayurveda rebuilds the
              person. For those who recovered from illness but haven't felt like
              themselves since this is where Rasayana begins.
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

      {/* Philosophy */}
      <section className="bg-parchment py-16">
        <div className="max-w-[760px] mx-auto px-8 text-center">
          <FadeIn direction="up">
            <div className="eyebrow-pill mx-auto w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">
                The Ayurvedic View
              </span>
            </div>
            <p
              className="text-ink leading-relaxed mb-4"
              style={{
                fontSize: "clamp(18px, 2vw, 24px)",
                fontFamily: "var(--font-cormorant)",
              }}
            >
              Recovery is not the absence of illness. Recovery is the
              restoration of Ojas the subtle essence that governs vitality,
              immunity, and the capacity to fully live.
            </p>
            <p className="text-ink-muted text-[15px] leading-relaxed">
              Rasayana Ayurveda's rejuvenation science was developed
              specifically for this: systematic, deep rebuilding after
              depletion. It is the most sophisticated recovery system in any
              traditional medicine.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Recovery contexts grid */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill w-fit mb-4">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Who We Help</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              Recovery contexts we specialise in
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recoveryContexts.map((r, i) => (
              <FadeIn key={r.title} direction="up" delay={i * 0.07}>
                <div
                  className="bg-white rounded-2xl p-6 h-full"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <h3 className="text-ink font-bold text-[16px] mb-3">
                    {r.title}
                  </h3>
                  <p className="text-ink-muted text-[13px] leading-relaxed mb-4">
                    {r.body}
                  </p>
                  <span
                    className="text-[10px] font-bold tracking-[0.1em] text-forest px-2.5 py-1 rounded-full"
                    style={{
                      background: "var(--forest-muted)",
                      border: "1px solid rgba(45,106,79,0.2)",
                    }}
                  >
                    Typical: {r.timeframe}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Rasayana herbs */}
      <section className="bg-navy py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill--light w-fit mb-4">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/80">
                The Pharmacopoeia
              </span>
            </div>
            <h2
              className="text-white font-bold mb-3"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              The Rasayana toolkit
            </h2>
            <p className="text-white/50 text-[15px] max-w-[480px] leading-relaxed">
              Not supplements. Medicinal herbs prescribed in specific
              formulations, doses, and sequences based on your depletion pattern
              and current state.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rasayana.map((r, i) => (
              <FadeIn key={r.herb} direction="up" delay={i * 0.06}>
                <div className="rounded-xl p-5 bg-white/8 border border-white/12">
                  <p className="text-white font-bold text-[15px] mb-1.5">
                    {r.herb}
                  </p>
                  <p className="text-white/50 text-[13px] leading-relaxed">
                    {r.role}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Panchkarma + image */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="eyebrow-pill w-fit mb-5">
                <span className="text-forest text-[10px]">✦</span>
                <span className="eyebrow-text text-forest">Deep Recovery</span>
              </div>
              <h2
                className="text-ink font-bold mb-4"
                style={{ fontSize: "clamp(22px, 2vw, 30px)" }}
              >
                When Panchkarma is indicated
              </h2>
              <p className="text-ink-muted text-[15px] leading-relaxed mb-6">
                For deep depletion post-chemotherapy, post-COVID, or years of
                chronic fatigue herbal support alone is not enough. The body
                needs a systematic purification before it can be rebuilt.
              </p>
              <p className="text-ink-muted text-[15px] leading-relaxed mb-6">
                Panchkarma, timed appropriately after illness, provides the
                deepest reset available: clearing treatment residue, toxin
                accumulation, and the cellular exhaustion that standard recovery
                misses.
              </p>
              <p className="text-ink-muted text-[15px] leading-relaxed">
                The 21-day residential program at our Pune clinic includes all
                three stages: Purva Karma (preparation), Pradhana Karma
                (purification), and Paschat Karma (restoration) each calibrated
                to your recovery state.
              </p>
              <Link
                href="/treatments/panchkarma"
                className="inline-block mt-6 text-[12px] font-semibold text-navy hover:underline tracking-[0.05em]"
              >
                Learn about our Panchkarma program →
              </Link>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="relative h-[460px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&auto=format&fit=crop&q=80"
                  alt="Panchkarma recovery treatment"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/85 text-[13px] font-medium italic leading-relaxed">
                    "Six months after chemo ended, I still felt hollow. After
                    the Panchkarma program, I felt more alive than I had in
                    years."
                  </p>
                  <p className="text-white/45 text-[11px] mt-2">
                    {" "}
                    Patient, post-breast cancer treatment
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
              You recovered. Now let's rebuild.
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed mb-8">
              The consultation begins with your current state labs, energy,
              history and produces a written protocol tailored to where your
              body actually is right now.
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
