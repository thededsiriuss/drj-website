import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getTreatmentBySlug, getAllSlugs } from "@/lib/treatments";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTreatmentBySlug(params.slug);
  if (!t) return {};
  return {
    title: `${t.title} | Dr. Joshi's Ayurvedic Clinic Mumbai`,
    description:
      t.tagline + " Root cause Ayurvedic treatment by BAMS + MD specialists.",
    keywords: `${t.condition} Ayurveda Mumbai, ${t.title}, Dr Joshi`,
    openGraph: { title: t.title, description: t.tagline, type: "website" },
  };
}

export default function TreatmentPage({ params }: Props) {
  const t = getTreatmentBySlug(params.slug);
  if (!t) notFound();

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[520px] flex items-end overflow-hidden">
        <Image
          src={t.heroImage}
          alt={t.title}
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
        <div className="relative z-10 max-w-site mx-auto px-8 pb-16 pt-32 w-full">
          <div className="eyebrow-pill--light w-fit mb-5">
            <span className="text-forest-light text-[10px]">✦</span>
            <span className="eyebrow-text text-white/80">{t.condition}</span>
          </div>
          <h1
            className="text-white mb-4"
            style={{ fontSize: "clamp(36px, 4.5vw, 58px)" }}
          >
            {t.title}
          </h1>
          <p className="text-white/65 text-[17px] leading-relaxed max-w-[520px] mb-8">
            {t.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-navy">
              BOOK CONSULTATION
            </Link>
            <a
              href={`https://wa.me/919075390753?text=Hi%2C%20I%20want%20to%20know%20more%20about%20${encodeURIComponent(t.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-white"
            >
              WHATSAPP US <span className="text-white/40 text-[8px]">●</span>
            </a>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8 grid lg:grid-cols-[1fr_360px] gap-16 items-start">
          <FadeIn direction="right">
            <div className="eyebrow-pill w-fit mb-6">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Overview</span>
            </div>
            <h2
              className="text-ink font-bold mb-5"
              style={{ fontSize: "clamp(24px, 2.5vw, 34px)" }}
            >
              Understanding the condition
            </h2>
            <p className="text-ink-muted text-[16px] leading-relaxed">
              {t.overview}
            </p>
          </FadeIn>

          {/* Symptoms */}
          <FadeIn direction="left" delay={0.1}>
            <div
              className="rounded-2xl p-7"
              style={{
                background: "var(--parchment-dark)",
                border: "1px solid var(--parchment-border)",
              }}
            >
              <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-5">
                Common Symptoms
              </p>
              <ul className="flex flex-col gap-3">
                {t.symptoms.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="text-forest font-bold mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-ink text-[14px]">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="relative overflow-hidden py-20"
        style={{
          background: "linear-gradient(160deg, #0a1628 0%, #1B3A6B 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <FadeIn
          direction="up"
          className="relative z-10 max-w-[720px] mx-auto px-8 text-center"
        >
          <div className="eyebrow-pill--light mx-auto w-fit mb-7">
            <span className="text-forest-light text-[10px]">✦</span>
            <span className="eyebrow-text text-white/75">
              Dr. Joshi's Approach
            </span>
          </div>
          <p
            className="text-white font-bold leading-[1.15]"
            style={{
              fontSize: "clamp(22px, 2.8vw, 36px)",
              fontFamily: "var(--font-cormorant)",
            }}
          >
            "{t.philosophy}"
          </p>
        </FadeIn>
      </section>

      {/* Process */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">
                The Treatment Process
              </span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              How we treat {t.condition.toLowerCase()}
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.process.map((p, i) => (
              <FadeIn key={p.step} direction="up" delay={i * 0.1}>
                <div
                  className="bg-parchment rounded-2xl p-6 h-full accent-border-forest"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center mb-4">
                    <span className="text-white text-[11px] font-bold">
                      {p.step}
                    </span>
                  </div>
                  <h3 className="text-ink font-bold text-[15px] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-ink-muted text-[13px] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-navy py-section-sm">
        <div className="max-w-site mx-auto px-8">
          <FadeIn
            direction="up"
            className="grid sm:grid-cols-3 gap-8 text-center"
          >
            {t.outcomes.map((o) => (
              <div key={o.label}>
                <p
                  className="text-white font-bold leading-none mb-2"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "clamp(40px, 5vw, 58px)",
                  }}
                >
                  {o.stat}
                </p>
                <p className="text-white/55 text-[13px]">{o.label}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="max-w-[680px] mx-auto text-center">
            <div className="eyebrow-pill mx-auto w-fit mb-7">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Patient Story</span>
            </div>
            <span
              className="text-parchment-border font-bold leading-none block mb-2"
              style={{ fontSize: "64px", fontFamily: "Georgia, serif" }}
            >
              "
            </span>
            <p
              className="text-ink text-[18px] leading-relaxed italic -mt-6 mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {t.testimonial.quote}
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-parchment-dark flex items-center justify-center">
                <span className="text-navy font-bold text-[14px]">
                  {t.testimonial.name.charAt(0)}
                </span>
              </div>
              <div className="text-left">
                <p className="text-ink font-bold text-[14px]">
                  {t.testimonial.name}
                </p>
                <p className="text-ink-muted text-[12px]">
                  {t.testimonial.location} · {t.testimonial.condition}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-[720px] mx-auto px-8">
          <FadeIn direction="up" className="mb-10">
            <div className="eyebrow-pill w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Common Questions</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}
            >
              Frequently asked about {t.title.toLowerCase()}
            </h2>
          </FadeIn>
          <div className="flex flex-col gap-5">
            {t.faqs.map((faq, i) => (
              <FadeIn key={i} direction="up" delay={i * 0.07}>
                <div
                  className="bg-parchment rounded-xl p-6"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <h3 className="text-ink font-bold text-[15px] mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-ink-muted text-[14px] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Triple CTA */}
      <section className="bg-parchment py-section-sm">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="grid sm:grid-cols-3 gap-4">
            <Link
              href="/contact"
              className="flex flex-col items-center justify-center text-center rounded-2xl p-8 bg-navy text-white group hover:bg-navy-light transition-colors"
            >
              <span className="text-2xl mb-3">📅</span>
              <p className="text-[13px] font-bold tracking-[0.08em] uppercase mb-1">
                Book Consultation
              </p>
              <p className="text-white/50 text-[12px]">
                Online · Offline · Overseas
              </p>
            </Link>
            <a
              href={`https://wa.me/919075390753?text=Hi%2C%20I%20want%20to%20know%20more%20about%20${encodeURIComponent(t.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center text-center rounded-2xl p-8 bg-parchment-dark group hover:bg-parchment-border transition-colors"
              style={{ border: "1px solid var(--parchment-border)" }}
            >
              <span className="text-2xl mb-3">💬</span>
              <p className="text-ink text-[13px] font-bold tracking-[0.08em] uppercase mb-1">
                WhatsApp Us
              </p>
              <p className="text-ink-muted text-[12px]">+91 90753 90753</p>
            </a>
            <Link
              href="/contact"
              className="flex flex-col items-center justify-center text-center rounded-2xl p-8 group"
              style={{
                background: "var(--forest-muted)",
                border: "1px solid rgba(45,106,79,0.2)",
              }}
            >
              <span className="text-2xl mb-3">✓</span>
              <p className="text-forest text-[13px] font-bold tracking-[0.08em] uppercase mb-1">
                Confirm Your Slot
              </p>
              <p className="text-forest/60 text-[12px]">
                Pay to secure your appointment
              </p>
            </Link>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
