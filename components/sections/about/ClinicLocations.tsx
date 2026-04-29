import FadeIn from "@/components/ui/FadeIn";
import Link from "next/link";

const locations = [
  {
    city: "Dadar West",
    address: "Shop 19, Ground Floor, Raoji Sojpal Building, Gokhale Rd",
    type: "Main Clinic",
    pin: "400028",
    mapHref: "https://maps.google.com",
    isMain: true,
  },
  {
    city: "Borivali",
    address: "Borivali West, Mumbai",
    type: "Branch Clinic",
    pin: "400091",
    mapHref: "https://maps.google.com",
    isMain: false,
  },
  {
    city: "Thane",
    address: "Thane West, Maharashtra",
    type: "Branch Clinic",
    pin: "400601",
    mapHref: "https://maps.google.com",
    isMain: false,
  },
  {
    city: "Nashik",
    address: "Nashik, Maharashtra",
    type: "Branch Clinic",
    pin: "422001",
    mapHref: "https://maps.google.com",
    isMain: false,
  },
  {
    city: "Pune",
    address: "Pune, Maharashtra",
    type: "Branch Clinic",
    pin: "411001",
    mapHref: "https://maps.google.com",
    isMain: false,
  },
];

export default function ClinicLocations() {
  return (
    <section className="bg-navy py-section overflow-hidden">
      <div className="max-w-site mx-auto px-8">
        <FadeIn
          direction="up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="eyebrow-pill--light w-fit mb-5">
              <span className="text-forest-light text-[10px]">✦</span>
              <span className="eyebrow-text text-white/75">Our Clinics</span>
            </div>
            <h2
              className="text-white font-bold leading-tight"
              style={{ fontSize: "clamp(28px, 3vw, 42px)" }}
            >
              5 locations across
              <br />
              Maharashtra
            </h2>
          </div>
          <p className="text-white/45 text-[15px] leading-relaxed lg:max-w-[300px] lg:text-right">
            Walk in anywhere, or consult online from anywhere in the world.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((l, i) => (
            <FadeIn key={l.city} direction="up" delay={i * 0.08}>
              <div
                className="relative rounded-2xl p-6 h-full flex flex-col group"
                style={{
                  background: l.isMain
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(255,255,255,0.04)",
                  border: l.isMain
                    ? "1px solid rgba(58,158,114,0.4)"
                    : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {l.isMain && (
                  <span
                    className="absolute top-4 right-4 text-[9px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full"
                    style={{
                      background: "rgba(45,106,79,0.25)",
                      color: "#3A9E72",
                      border: "1px solid rgba(58,158,114,0.4)",
                    }}
                  >
                    Main Clinic
                  </span>
                )}
                <p className="text-white text-[17px] font-bold mb-1">
                  {l.city}
                </p>
                <p className="text-white/45 text-[12px] leading-relaxed flex-1 mb-4">
                  {l.address}, {l.pin}
                </p>
                <a
                  href={l.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 text-[10px] font-bold tracking-[0.1em] uppercase hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  VIEW ON MAP →
                </a>
              </div>
            </FadeIn>
          ))}

          {/* Overseas card */}
          <FadeIn direction="up" delay={0.4}>
            <div
              className="rounded-2xl p-6 h-full flex flex-col justify-between"
              style={{
                background: "rgba(45,106,79,0.12)",
                border: "1px solid rgba(58,158,114,0.3)",
              }}
            >
              <div>
                <p className="text-forest-light text-[17px] font-bold mb-1">
                  Worldwide
                </p>
                <p className="text-white/45 text-[12px] leading-relaxed mb-4">
                  Online consultations for patients in UAE, UK, USA, Canada,
                  Australia, and 20+ countries.
                </p>
              </div>
              <Link
                href="/overseas"
                className="text-forest-light text-[10px] font-bold tracking-[0.1em] uppercase hover:opacity-70 transition-opacity inline-flex items-center gap-1.5"
              >
                OVERSEAS PATIENTS →
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
