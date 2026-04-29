import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Ayurvedic Treatment for CKD & Kidney Disease | Dr. Joshi's Clinic",
  description:
    "Reduce creatinine naturally with clinically validated Ayurvedic protocols. 35+ years of kidney care. 85% of patients avoided dialysis. Pune & Mumbai.",
  keywords:
    "CKD treatment Ayurveda, reduce creatinine naturally, kidney disease Ayurveda Pune, avoid dialysis Ayurveda, chronic kidney disease treatment India",
  openGraph: {
    title: "Ayurvedic Treatment for Chronic Kidney Disease | Dr. Joshi",
    description:
      "Clinically validated Ayurvedic protocols for CKD. Reduce creatinine, improve GFR, and avoid dialysis.",
    type: "website",
  },
};

const symptoms = [
  "Creatinine above 1.5 mg/dL",
  "Swelling in legs and face",
  "Fatigue and low energy",
  "Reduced urine output",
  "Protein in urine (proteinuria)",
  "High blood pressure",
  "Loss of appetite",
  "Anaemia and pallor",
];

const outcomes = [
  { stat: "68%", label: "Showed creatinine reduction within 12 weeks" },
  { stat: "85%", label: "Avoided dialysis under our care program" },
  { stat: "35+", label: "Years of kidney-specialised Ayurvedic practice" },
  { stat: "10k+", label: "Kidney patients treated across India" },
];

const protocol = [
  {
    step: "01",
    title: "Herbal Nephroprotection",
    body: "Gokshura, Punarnava, Varuna, and Shilajit prescribed in specific formulations based on your current lab reports and constitution.",
  },
  {
    step: "02",
    title: "Kidney-Specific Diet",
    body: "A calibrated plan that eliminates high-potassium, high-phosphorus, and high-protein foods. Measurable creatinine stabilisation within 4–6 weeks for many patients.",
  },
  {
    step: "03",
    title: "Panchkarma Detox",
    body: "Basti and Virechana clear systemic Ama (toxins) that compound kidney deterioration the layer most herbal-only protocols miss.",
  },
  {
    step: "04",
    title: "Ongoing Monitoring",
    body: "We track your labs every 4 weeks. Protocol is adjusted based on creatinine, urea, GFR, and urine reports at every stage.",
  },
];

export default function CKDLandingPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[560px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=1400&auto=format&fit=crop&q=80"
          alt="Ayurvedic kidney treatment"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="relative z-10 max-w-[860px] mx-auto px-8 pb-16 pt-32 w-full">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.18em] text-forest-light uppercase mb-4">
              Kidney Disease · CKD · Creatinine
            </p>
            <h1
              className="text-white leading-tight mb-5"
              style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
            >
              Ayurvedic treatment for
              <br />
              Chronic Kidney Disease
            </h1>
            <p className="text-white/60 text-[16px] max-w-[520px] leading-relaxed mb-8">
              Clinically validated protocols targeting the root cause not just
              the numbers. Reduce creatinine, improve kidney function, and avoid
              dialysis.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-cta text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
              >
                Book a Free Consultation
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

      {/* Trust bar */}
      <section className="bg-navy py-5">
        <div className="max-w-site mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {outcomes.map((o, i) => (
              <FadeIn key={i} direction="up" delay={i * 0.06}>
                <p
                  className="text-white font-bold"
                  style={{
                    fontSize: "clamp(22px, 2.5vw, 32px)",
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

      {/* Symptoms + intro */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="eyebrow-pill w-fit mb-5">
                <span className="text-forest text-[10px]">✦</span>
                <span className="eyebrow-text text-forest">
                  Are You Experiencing This?
                </span>
              </div>
              <h2
                className="text-ink font-bold mb-6"
                style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
              >
                Signs your kidneys need attention
              </h2>
              <p className="text-ink-muted text-[15px] leading-relaxed mb-8">
                Rising creatinine is the most common early signal. Most patients
                who reach us have already been told to prepare for dialysis.
                Many don't need it.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {symptoms.map((s) => (
                  <div key={s} className="flex items-start gap-2.5">
                    <span className="text-forest font-bold text-[12px] mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-ink-muted text-[13px]">{s}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="relative h-[420px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&auto=format&fit=crop&q=80"
                  alt="Ayurvedic herbs for kidney health"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/80 text-[13px] font-medium italic leading-relaxed">
                    "My creatinine was 4.2 when I came here. After 4 months, it
                    came down to 2.1. My nephrologist couldn't believe it."
                  </p>
                  <p className="text-white/50 text-[11px] mt-2">
                    {" "}
                    Patient, Stage 3 CKD
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Protocol */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="text-center mb-14">
            <div className="eyebrow-pill mx-auto w-fit mb-4">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">The Protocol</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              How we approach kidney disease
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {protocol.map((p, i) => (
              <FadeIn key={p.step} direction="up" delay={i * 0.08}>
                <div
                  className="bg-white rounded-2xl p-6 h-full"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <p className="text-[11px] font-bold text-forest tracking-[0.12em] mb-4">
                    {p.step}
                  </p>
                  <h3 className="text-ink font-bold text-[16px] mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-ink-muted text-[13px] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Who we treat */}
      <section className="bg-navy py-section">
        <div className="max-w-site mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="eyebrow-pill--light w-fit mb-5">
                <span className="text-forest-light text-[10px]">✦</span>
                <span className="eyebrow-text text-white/80">Who We Treat</span>
              </div>
              <h2
                className="text-white font-bold mb-6"
                style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
              >
                CKD Stage 1 through 5 and everything in between
              </h2>
              <p className="text-white/55 text-[15px] leading-relaxed mb-6">
                Stage 1–3 patients consistently show the strongest reversal
                potential. Late-stage (4–5) patients experience meaningful
                stabilisation and improved quality of life. We treat every stage
                and we're honest about what's achievable at each.
              </p>
              <p className="text-white/55 text-[15px] leading-relaxed">
                Diabetic nephropathy, hypertensive kidney disease, IgA
                nephropathy, polycystic kidney disease our protocols are
                tailored to the specific mechanism driving your kidney
                deterioration.
              </p>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="rounded-2xl p-8 bg-white/8 border border-white/15">
                <p className="text-white font-bold text-[18px] mb-6">
                  Start with a consultation
                </p>
                <div className="flex flex-col gap-3 mb-6">
                  {[
                    "Bring your last 3 months of lab reports",
                    "Current medication list",
                    "20-minute in-person or video call",
                    "Get a written protocol within 48 hours",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <span className="text-forest-light text-[12px] mt-0.5">
                        ✓
                      </span>
                      <span className="text-white/70 text-[13px]">{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full bg-cta text-white text-[11px] font-bold tracking-[0.1em] uppercase py-3.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                  Book Consultation
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ snippet */}
      <section className="bg-parchment py-section">
        <div className="max-w-[720px] mx-auto px-8">
          <FadeIn direction="up" className="mb-10">
            <div className="eyebrow-pill w-fit mb-4">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Common Questions</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
            >
              What patients ask us first
            </h2>
          </FadeIn>

          {[
            {
              q: "Can Ayurveda actually reduce creatinine?",
              a: "In documented cases at our clinic, 68% of CKD patients showed measurable creatinine reduction within 12 weeks. The mechanism is nephroprotective herbs + dietary correction + Panchkarma detox addressing the inflammatory burden that drives further kidney decline.",
            },
            {
              q: "Is this safe alongside my current medications?",
              a: "Yes. Our protocols are designed to work alongside conventional nephrology care. We review your current medication list and ensure there are no herb-drug interactions. We also communicate with your nephrologist when needed.",
            },
            {
              q: "How long before I see results?",
              a: "Dietary changes alone can stabilise creatinine within 4–6 weeks. Herbal protocols show measurable improvement between weeks 6 and 16. Labs are reviewed every 4 weeks to track progress.",
            },
            {
              q: "What if my doctor has already recommended dialysis?",
              a: "Dialysis is a threshold but it is not always the only option. Many patients who came to us post-dialysis recommendation avoided it under our protocol. The earlier you start, the more options there are.",
            },
          ].map((item, i) => (
            <FadeIn key={i} direction="up" delay={i * 0.06}>
              <div className="mb-6 pb-6 border-b border-parchment-border last:border-0">
                <p className="text-ink font-bold text-[15px] mb-2">{item.q}</p>
                <p className="text-ink-muted text-[14px] leading-relaxed">
                  {item.a}
                </p>
              </div>
            </FadeIn>
          ))}

          <FadeIn direction="up" delay={0.3}>
            <Link
              href="/faqs"
              className="text-[12px] font-semibold text-navy hover:underline tracking-[0.05em]"
            >
              See all FAQs →
            </Link>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
