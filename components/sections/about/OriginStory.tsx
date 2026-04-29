import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

export default function OriginStory() {
  return (
    <section className="bg-parchment">
      <div className="max-w-site mx-auto grid lg:grid-cols-2 min-h-[600px]">
        {/* Left Image */}
        <FadeIn
          direction="right"
          className="relative min-h-[400px] lg:min-h-0 overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=900&auto=format&fit=crop&q=80"
            alt="Dr. Joshi's journey in integrative Ayurvedic medicine"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-parchment/10" />

          {/* Pull quote overlay */}
          <div
            className="absolute bottom-8 left-8 right-8 rounded-xl p-5"
            style={{
              background: "rgba(15,35,71,0.88)",
              backdropFilter: "blur(12px)",
            }}
          >
            <p
              className="text-white/90 text-[15px] leading-relaxed italic"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              "I didn't choose Ayurveda. I chose healing. Ayurveda happened to
              be the system that delivered it."
            </p>
            <p className="text-white/45 text-[11px] mt-2 font-semibold tracking-[0.08em] uppercase">
              Dr. Vyankatesh Joshi
            </p>
          </div>
        </FadeIn>

        {/* Right Story */}
        <FadeIn
          direction="left"
          className="flex flex-col justify-center px-8 lg:px-16 py-section"
        >
          <div className="eyebrow-pill--green w-fit mb-8">
            <span className="text-forest text-[10px]">✦</span>
            <span className="eyebrow-text text-forest">The Origin Story</span>
          </div>

          <h2
            className="text-ink font-bold leading-tight mb-6"
            style={{ fontSize: "clamp(26px, 2.8vw, 38px)" }}
          >
            A practitioner who chose
            <br />
            depth over volume.
          </h2>

          <div className="flex flex-col gap-5 text-ink-muted text-[15px] leading-relaxed max-w-[480px]">
            <p>
              Dr. Joshi began his clinical journey in Mumbai in 2004, armed with
              a BAMS degree and an MD in Ayurveda but driven by something
              deeper: a belief that chronic disease is not a life sentence.
            </p>
            <p>
              Where conventional medicine was offering management, he was asking
              a different question:
              <span className="text-ink font-semibold">
                {" "}
                why does the disease exist at all?
              </span>{" "}
              That question became his practice.
            </p>
            <p>
              Over 35 years and 10,000+ patients later across kidney disease,
              cancer support, diabetes, and chronic conditions his answer
              remains the same. Treat the root. Restore the system. Trust the
              body to heal.
            </p>
          </div>

          {/* Green-accented highlights */}
          <div className="flex flex-col gap-3 mt-8">
            {[
              "BAMS + MD dual-qualified Ayurvedic specialist",
              "Pioneered integrative Panchkarma + herbal protocols",
              "Built 5 clinics across Maharashtra over 20 years",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3">
                <span className="text-forest font-bold text-[14px] mt-0.5 flex-shrink-0">
                  ✓
                </span>
                <p className="text-ink text-[14px]">{point}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
