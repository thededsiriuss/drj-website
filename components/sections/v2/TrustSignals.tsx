"use client";

import FadeIn from "@/components/ui/FadeIn";

const credentials = [
  { label: "BAMS + MD (Ayurved)", sub: "Registered Clinical Practitioner" },
  { label: "35+ Years Clinical Practice", sub: "Mumbai & Maharashtra" },
  { label: "10,000+ Patients Treated", sub: "CKD, Cancer & Lifestyle Diseases" },
  { label: "5 Clinic Branches", sub: "Dadar, Borivali, Thane, Nashik, Pune" },
  { label: "900+ Overseas Patients", sub: "Across UK, USA, Gulf, & Australia" },
];

// Placeholder media slots — replace with actual logos once provided
const mediaLogos = [
  "Times of India",
  "The Hindu",
  "Mid-Day",
  "TV9 Marathi",
  "Zee 24 Taas",
];

export default function TrustSignals() {
  return (
    <section className="bg-[#EEF3FB] py-20 px-6 border-y border-[#D8E2F2]">
      <div className="max-w-[1280px] mx-auto">

        {/* Media mentions */}
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#4A5E7A] font-semibold mb-8">
              Featured In
            </p>
            <div className="flex items-center justify-center gap-8 md:gap-14 flex-wrap">
              {mediaLogos.map((name, i) => (
                <div
                  key={i}
                  className="px-6 py-3 bg-white rounded-lg border border-[#D8E2F2] shadow-sm"
                >
                  {/* Replace with <Image> once actual logos are provided */}
                  <span className="text-[#4A5E7A] text-[13px] font-semibold tracking-wide">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Credentials strip */}
        <FadeIn direction="up" delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {credentials.map((item, i) => (
              <div
                key={i}
                className="text-center px-4 py-6 bg-white rounded-xl border border-[#D8E2F2]"
              >
                <p className="text-[#0F1E38] text-[14px] font-semibold leading-snug mb-1">
                  {item.label}
                </p>
                <p className="text-[#4A5E7A] text-[12px] leading-relaxed">
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
