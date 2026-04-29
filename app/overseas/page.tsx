import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Overseas Ayurvedic Consultation | Dr. Joshi's Clinic",
  description:
    "Online Ayurvedic consultations for patients in UAE, UK, USA, Canada, Australia and worldwide. Root cause treatment for kidney disease, cancer care, and chronic conditions.",
  keywords:
    "Ayurveda online consultation, overseas Ayurveda, online kidney Ayurveda, Dr Joshi international",
};

const countries = [
  "UAE",
  "UK",
  "USA",
  "Canada",
  "Australia",
  "New Zealand",
  "Singapore",
  "Malaysia",
  "Germany",
  "Netherlands",
  "South Africa",
  "Mauritius",
];

const process = [
  {
    step: "01",
    title: "Submit Your Reports",
    desc: "Share your medical reports, current medications, and a brief description of your condition via WhatsApp or email.",
  },
  {
    step: "02",
    title: "Video Consultation",
    desc: "Dr. Joshi reviews your reports and conducts a 45–60 minute consultation via Zoom, Google Meet, or WhatsApp.",
  },
  {
    step: "03",
    title: "Written Protocol",
    desc: "You receive a complete, written treatment protocol within 48 hours herbs, diet, lifestyle, and sourcing guidance.",
  },
  {
    step: "04",
    title: "Ongoing Follow-up",
    desc: "Monthly check-ins via video call to adjust the protocol based on your latest reports and progress.",
  },
];

const testimonials = [
  {
    quote:
      "Dr. Joshi manages my kidney CKD from London. My creatinine has been stable for 8 months. The online process was seamless.",
    name: "Arjun P.",
    location: "London, UK",
    condition: "CKD Management",
    image:
      "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80",
  },
  {
    quote:
      "I consulted from Dubai for my mother's diabetes. The protocol was detailed, the herbs were sourced locally, and her HbA1c has dropped significantly.",
    name: "Nisha K.",
    location: "Dubai, UAE",
    condition: "Diabetes Management",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
  },
  {
    quote:
      "I went through cancer treatment in Sydney with Dr. Joshi's Ayurvedic support online. My immunity held through 6 rounds of chemo.",
    name: "Priya M.",
    location: "Sydney, Australia",
    condition: "Integrative Cancer Support",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80",
  },
];

export default function OverseasPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[580px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=1600&auto=format&fit=crop&q=80"
          alt="Overseas Ayurvedic consultation"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
        <div className="relative z-10 max-w-site mx-auto px-8 pb-16 pt-28 w-full">
          <FadeIn direction="up">
            <div className="eyebrow-pill--light w-fit mb-6">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/80">
                Overseas Patients
              </span>
            </div>
            <h1
              className="text-white mb-5"
              style={{ fontSize: "clamp(36px, 5vw, 62px)", maxWidth: "640px" }}
            >
              Healing{" "}
              <span className="text-highlight--light">without borders.</span>
            </h1>
            <p className="text-white/60 text-[17px] leading-relaxed max-w-[480px] mb-8">
              Root cause Ayurvedic treatment delivered online, anywhere in the
              world. Timezone, distance, and geography are not barriers to
              recovery.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/919075390753?text=Hi%2C%20I%20am%20an%20overseas%20patient%20and%20would%20like%20to%20book%20an%20online%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navy"
              >
                BOOK ONLINE CONSULT
              </a>
              <Link href="/contact" className="btn-ghost-white">
                CONTACT US <span className="text-white/40 text-[8px]">●</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Countries served */}
      <div className="bg-navy py-6 overflow-hidden">
        <div className="flex gap-6 flex-wrap justify-center max-w-site mx-auto px-8">
          {countries.map((c) => (
            <span
              key={c}
              className="text-white/60 text-[12px] font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2"
            >
              {c} <span className="text-forest-light text-[7px]">✦</span>
            </span>
          ))}
          <span className="text-white/30 text-[12px] font-semibold tracking-[0.1em] uppercase">
            + 10 more
          </span>
        </div>
      </div>

      {/* How it works */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-14">
            <div className="eyebrow-pill w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">The Process</span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(26px, 3vw, 40px)" }}
            >
              How overseas consultation{" "}
              <span className="text-highlight">works</span>
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p, i) => (
              <FadeIn key={p.step} direction="up" delay={i * 0.1}>
                <div
                  className="bg-white rounded-2xl p-6 h-full accent-border-forest"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center mb-5">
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

      {/* What's included */}
      <section className="bg-parchment-dark py-section">
        <div className="max-w-site mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div className="eyebrow-pill--green w-fit mb-6">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">What's Included</span>
            </div>
            <h2
              className="text-ink font-bold mb-6"
              style={{ fontSize: "clamp(24px, 2.8vw, 36px)" }}
            >
              Everything you need,
              <br />
              wherever you are.
            </h2>
            <div className="flex flex-col gap-4">
              {[
                {
                  t: "Full Medical Report Review",
                  d: "Dr. Joshi reviews all reports before the call no generic advice.",
                },
                {
                  t: "Complete Written Protocol",
                  d: "Herbs, diet, lifestyle, and sourcing guide delivered in writing.",
                },
                {
                  t: "International Sourcing Guidance",
                  d: "We identify where to source authentic formulations in your country.",
                },
                {
                  t: "Timezone-Friendly Scheduling",
                  d: "We accommodate UAE, UK, US, AU, and SG timezones.",
                },
                {
                  t: "Monthly Follow-up Calls",
                  d: "Protocol is adjusted monthly based on your latest reports.",
                },
                {
                  t: "WhatsApp Support Between Sessions",
                  d: "Reach us between calls for urgent questions.",
                },
              ].map((item) => (
                <div key={item.t} className="flex items-start gap-3">
                  <span className="text-forest font-bold mt-0.5 flex-shrink-0">
                    ✓
                  </span>
                  <div>
                    <p className="text-ink font-semibold text-[14px]">
                      {item.t}
                    </p>
                    <p className="text-ink-muted text-[13px]">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=800&auto=format&fit=crop&q=80"
                alt="Online Ayurvedic consultation for overseas patients"
                width={600}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Overseas testimonials */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8">
          <FadeIn direction="up" className="mb-12">
            <div className="eyebrow-pill w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">
                International Patients
              </span>
            </div>
            <h2
              className="text-ink font-bold"
              style={{ fontSize: "clamp(26px, 3vw, 38px)" }}
            >
              Healing from abroad
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} direction="up" delay={i * 0.1}>
                <div
                  className="bg-white rounded-2xl overflow-hidden h-full flex flex-col"
                  style={{ border: "1px solid var(--parchment-border)" }}
                >
                  <div className="relative h-[200px]">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <p className="text-white font-bold text-[14px]">
                        {t.name}
                      </p>
                      <p className="text-white/60 text-[12px]">{t.location}</p>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-3">
                      {t.condition}
                    </p>
                    <p className="text-ink text-[14px] leading-relaxed italic flex-1">
                      "{t.quote}"
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Overseas CTA box */}
      <section className="bg-navy py-section-sm">
        <FadeIn
          direction="up"
          className="max-w-[600px] mx-auto px-8 text-center"
        >
          <h2
            className="text-white font-bold mb-4"
            style={{ fontSize: "clamp(24px, 3vw, 36px)" }}
          >
            Ready to start your online consultation?
          </h2>
          <p className="text-white/50 text-[15px] leading-relaxed mb-8">
            Send us a WhatsApp message with your condition and reports. We'll
            respond within 24 hours with next steps.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/919075390753?text=Hi%2C%20I%20am%20an%20overseas%20patient%20and%20would%20like%20to%20book%20an%20online%20Ayurvedic%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy"
              style={{ backgroundColor: "white", color: "var(--navy)" }}
            >
              WHATSAPP TO START
            </a>
            <Link href="/contact" className="btn-ghost-white">
              CONTACT FORM <span className="text-white/40 text-[8px]">●</span>
            </Link>
          </div>
        </FadeIn>
      </section>

      <FinalCTA />
    </main>
  );
}
