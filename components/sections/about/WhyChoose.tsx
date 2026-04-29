import FadeIn from "@/components/ui/FadeIn";

const stats = [
  { number: "10,000+", label: "Patients Healed", icon: "✦" },
  { number: "1,000+", label: "Overseas Patients", icon: "✈" },
  { number: "5", label: "Clinic Locations", icon: "◎" },
  { number: "35+", label: "Years of Expertise", icon: "◉" },
];

const reasons = [
  {
    title: "Root Cause Diagnosis",
    desc: "Every treatment begins with deep pulse diagnosis and lifestyle audit not just reading a report.",
  },
  {
    title: "Dual Qualification",
    desc: "BAMS + MD means both classical Ayurvedic training and post-graduate medical depth.",
  },
  {
    title: "Zero Synthetic Compounds",
    desc: "Only authentic Ayurvedic formulations. Nothing synthetic, no dependency risk.",
  },
  {
    title: "Personalised Every Time",
    desc: "Every protocol is unique. No standardised templates your body, your plan.",
  },
  {
    title: "Proven Track Record",
    desc: "Documented recoveries across CKD, cancer support, diabetes, and complex chronic conditions.",
  },
  {
    title: "Accessible Everywhere",
    desc: "Online, offline, or overseas. Consultations designed around where you are in the world.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-parchment py-section">
      <div className="max-w-site mx-auto px-8">
        {/* Header */}
        <FadeIn
          direction="up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="eyebrow-pill--green w-fit mb-5">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Why Choose Us</span>
            </div>
            <h2
              className="text-ink font-bold leading-tight"
              style={{ fontSize: "clamp(28px, 3vw, 42px)" }}
            >
              What sets Dr. Joshi's
              <br />
              practice apart.
            </h2>
          </div>
          <p className="text-ink-muted text-[15px] leading-relaxed lg:max-w-[320px] lg:text-right">
            Not just a clinic. A protocol built over 35 years of treating what
            conventional medicine couldn't resolve.
          </p>
        </FadeIn>

        {/* Stats bar */}
        <FadeIn
          direction="up"
          delay={0.1}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-navy rounded-2xl p-6 text-center card-shadow"
            >
              <span className="text-white/20 text-2xl block mb-3">
                {s.icon}
              </span>
              <p
                className="text-white font-bold leading-none mb-2"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(32px, 3.5vw, 44px)",
                }}
              >
                {s.number}
              </p>
              <p className="text-white/60 text-[12px] font-semibold tracking-[0.06em] uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </FadeIn>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <FadeIn key={r.title} direction="up" delay={i * 0.07}>
              <div
                className="bg-white rounded-2xl p-6 h-full accent-border-forest card-shadow card-shadow-hover"
                style={{ border: "1px solid var(--parchment-border)" }}
              >
                <h3 className="text-ink text-[15px] font-bold mb-2">
                  {r.title}
                </h3>
                <p className="text-ink-muted text-[13px] leading-relaxed">
                  {r.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
