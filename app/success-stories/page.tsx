import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Patient Success Stories | Dr. Joshi's Holistic Clinic",
  description:
    "Real patient recoveries from kidney disease, cancer care, diabetes, arthritis, and more. Documented outcomes from 10,000+ patients at Dr. Joshi's Ayurvedic clinic.",
  keywords:
    "Ayurveda success stories, kidney recovery Ayurveda, Dr Joshi patient testimonials",
};

const videoTestimonials = [
  {
    name: "Sanjay D.",
    condition: "Kidney Disease (CKD)",
    location: "Mumbai",
    quote: "Creatinine from 4.2 to 1.4 in 3 months. I avoided dialysis.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80",
    duration: "12 sessions",
  },
  {
    name: "Priya M.",
    condition: "Cancer Care Support",
    location: "Pune",
    quote: "My oncologist was surprised. Immunity held through 6 chemo cycles.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80",
    duration: "4 months",
  },
  {
    name: "Anita S.",
    condition: "Rheumatoid Arthritis",
    location: "Bangalore",
    quote: "Off NSAIDs for the first time in 4 years. Joints mobile again.",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop&q=80",
    duration: "3 months",
  },
  {
    name: "Vikram P.",
    condition: "Panchkarma",
    location: "Delhi",
    quote: "Came in exhausted. Left feeling 10 years younger. Nothing like it.",
    image:
      "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=600&auto=format&fit=crop&q=80",
    duration: "21-day program",
  },
];

const written = [
  {
    condition: "DIABETES",
    quote:
      "My HbA1c dropped from 9.8 to 6.2 without insulin. Dr. Joshi's protocol changed my relationship with my own body entirely.",
    name: "Ramesh K.",
    location: "Nashik",
    sessions: "8 Sessions",
  },
  {
    condition: "KIDNEY DISEASE",
    quote:
      "After 6 years of rising creatinine and dialysis fear, 3 months later creatinine is back to 1.4. I can live normally again.",
    name: "Sanjay D.",
    location: "Mumbai",
    sessions: "12 Sessions",
  },
  {
    condition: "IMMUNITY",
    quote:
      "I used to catch every infection. After 4 months, I have not been ill once. My energy is completely different. Life-changing.",
    name: "Meena R.",
    location: "Hyderabad",
    sessions: "16 Sessions",
  },
  {
    condition: "PANCHKARMA",
    quote:
      "I came in exhausted, left feeling 10 years younger. The Panchkarma protocol was unlike anything I'd experienced in modern medicine.",
    name: "Vikram P.",
    location: "Delhi",
    sessions: "21-Day Program",
  },
  {
    condition: "CANCER CARE",
    quote:
      "Dr. Joshi's protocols ran alongside chemo. My energy held. My blood counts stayed stable. My doctor was impressed.",
    name: "Ananya T.",
    location: "Chennai",
    sessions: "5 months",
  },
  {
    condition: "JOINT & SPINE",
    quote:
      "I had severe spondylitis that no physiotherapist could fix. 2 months of Panchkarma and I am back to working without pain.",
    name: "Rajesh N.",
    location: "Bangalore",
    sessions: "14 Sessions",
  },
];

const conditions = [
  "All",
  "Kidney",
  "Cancer",
  "Diabetes",
  "Joint",
  "Immunity",
  "Panchkarma",
];

export default function SuccessStoriesPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{
          background:
            "linear-gradient(160deg, #081524 0%, #0F2347 55%, #1B3A6B 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-site mx-auto px-8 text-center">
          <FadeIn direction="up">
            <div className="eyebrow-pill--light mx-auto w-fit mb-8">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/80">
                Patient Outcomes
              </span>
            </div>
            <h1
              className="text-white mb-5 mx-auto"
              style={{ fontSize: "clamp(38px, 5vw, 62px)", maxWidth: "640px" }}
            >
              <span className="text-highlight--light">Real recoveries.</span>
              <br />
              Real lives changed.
            </h1>
            <p className="text-white/55 text-[16px] leading-relaxed max-w-[480px] mx-auto">
              10,000+ patients. Documented outcomes across kidney disease,
              cancer support, metabolic disorders, and chronic conditions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-navy py-8">
        <div className="max-w-site mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { n: "10,000+", l: "Patients Healed" },
            { n: "1,000+", l: "Overseas Patients" },
            { n: "35+", l: "Years of Practice" },
            { n: "5", l: "Clinic Locations" },
          ].map((s) => (
            <div key={s.l}>
              <p
                className="text-white font-bold leading-none mb-1"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(32px, 4vw, 48px)",
                }}
              >
                {s.n}
              </p>
              <p className="text-white/45 text-[12px] uppercase tracking-[0.08em]">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Video testimonials */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill--green w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Patient Stories</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(26px, 3vw, 38px)" }}
            >
              In their <span className="text-highlight">own words</span>
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {videoTestimonials.map((v, i) => (
              <FadeIn key={v.name} direction="up" delay={i * 0.09}>
                <div
                  className="group rounded-2xl overflow-hidden relative aspect-[3/4]"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <Image
                    src={v.image}
                    alt={v.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Play button */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white text-[11px]">▶</span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[9px] font-bold tracking-[0.15em] text-forest-light uppercase mb-1">
                      {v.condition}
                    </p>
                    <p className="text-white text-[13px] leading-snug italic mb-3">
                      "{v.quote}"
                    </p>
                    <p className="text-white font-bold text-[13px]">{v.name}</p>
                    <p className="text-white/50 text-[11px]">
                      {v.location} · {v.duration}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Written testimonials */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">
                Written Testimonials
              </span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(26px, 3vw, 38px)" }}
            >
              What patients say
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {written.map((w, i) => (
              <FadeIn key={w.name} direction="up" delay={i * 0.07}>
                <div
                  className="bg-white rounded-2xl p-7 h-full flex flex-col"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-4">
                    {w.condition}
                  </p>
                  <span
                    className="text-parchment-dark font-bold leading-none mb-1"
                    style={{ fontSize: "48px", fontFamily: "Georgia, serif" }}
                  >
                    "
                  </span>
                  <p className="text-ink text-[14px] leading-relaxed italic flex-1 -mt-3">
                    {w.quote}
                  </p>
                  <div className="flex items-center gap-3 mt-5 pt-4 border-t border-parchment-border">
                    <div className="w-9 h-9 rounded-full bg-parchment-dark flex items-center justify-center flex-shrink-0">
                      <span className="text-navy text-[13px] font-bold">
                        {w.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-ink text-[13px] font-bold">{w.name}</p>
                      <p className="text-ink-muted text-[11px]">
                        {w.location} · {w.sessions}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA to book */}
      <section className="bg-parchment py-section-sm">
        <FadeIn
          direction="up"
          className="max-w-[600px] mx-auto px-8 text-center"
        >
          <h2
            className="text-ink font-bold mb-4"
            style={{ fontSize: "clamp(24px, 3vw, 36px)" }}
          >
            Your recovery story starts here.
          </h2>
          <p className="text-ink-muted text-[15px] leading-relaxed mb-8">
            Tell us your condition. We'll build a protocol for it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-navy">
              BOOK CONSULTATION
            </Link>
            <a
              href="https://wa.me/919075390753"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-navy"
            >
              WHATSAPP US <span className="text-ink-muted text-[8px]">●</span>
            </a>
          </div>
        </FadeIn>
      </section>

      <FinalCTA />
    </main>
  );
}
