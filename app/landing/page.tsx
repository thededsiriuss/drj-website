"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Check, Leaf } from "lucide-react";

// ──────────────────────────────────────────────────────────────────────────────
// DATA
// ──────────────────────────────────────────────────────────────────────────────

const heroFeatures = [
  {
    icon: "◎",
    label: "DIAGNOSIS BEFORE PRESCRIPTION",
    desc: "Full case audit, pulse diagnosis, and existing lab review before any herb is prescribed.",
  },
  {
    icon: "◈",
    label: "EVERY OUTCOME TRACKED",
    desc: "Blood work re-tested every 4–6 weeks. No protocol continues unless results confirm it.",
  },
  {
    icon: "◉",
    label: "INTEGRATIVE BY DESIGN",
    desc: "Works alongside your oncologist, nephrologist, or endocrinologist. Never replaces them.",
  },
];

const conditions = [
  {
    slug: "kidney-disease",
    tag: "KIDNEY DISEASE & CKD",
    title: "Kidney Recovery Protocol",
    desc: "Creatinine reduction documented in CKD Stage 1–4. Nephroprotective protocols that halt disease progression and delay or prevent dialysis.",
    image:
      "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=600&auto=format&fit=crop&q=80",
  },
  {
    slug: "cancer-care",
    tag: "CANCER SUPPORT",
    title: "Integrative Cancer Support",
    desc: "Rasayana and Panchkarma administered alongside active oncology. Documented reduction in treatment side effects, improved immunity, and sustained energy.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&auto=format&fit=crop&q=80",
  },
  {
    slug: "diabetes",
    tag: "DIABETES & METABOLISM",
    title: "Metabolic Disorder Protocol",
    desc: "HbA1c correction within 3–6 months. Root-cause herbal and dietary protocols for Type 2, pre-diabetes, and insulin resistance. Not just sugar control.",
    image:
      "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&auto=format&fit=crop&q=80",
  },
  {
    slug: "panchkarma",
    tag: "PANCHKARMA",
    title: "Classical Panchkarma Detox",
    desc: "The classical five-procedure detox. Clears accumulated toxins, restores cellular function, and creates the biological conditions for lasting recovery.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&auto=format&fit=crop&q=80",
  },
];

const scopeItems = [
  {
    label: "PULSE DIAGNOSIS & CASE AUDIT",
    desc: "Nadi pariksha combined with a full review of your existing reports, scans, and medical history before treatment begins.",
  },
  {
    label: "CONDITION-SPECIFIC PROTOCOLS",
    desc: "Separate clinical pathways for CKD, cancer support, Type 2 diabetes, autoimmune disorders, and metabolic conditions.",
  },
  {
    label: "CLASSICAL FORMULATIONS ONLY",
    desc: "Herbs sourced and prepared in-house. No synthetics, no hormonal additives, no dependency-forming compounds.",
  },
  {
    label: "RUNS ALONGSIDE MODERN MEDICINE",
    desc: "Your existing doctors stay involved. We coordinate with nephrologists, oncologists, and endocrinologists regularly.",
  },
  {
    label: "LAB-VERIFIED EVERY 4–6 WEEKS",
    desc: "We don't ask you to trust us. We ask you to test. Progress confirmed against baseline bloods at every follow-up.",
  },
];

const testimonials = [
  {
    tag: "CKD STAGE 3",
    quote:
      "Creatinine at 4.1 when I first came. Four months later, it was 1.8. My nephrologist had no explanation. Three years of conventional management hadn't moved it by 0.2.",
    name: "Sanjay D.",
    role: "Long-Term Patient",
    location: "Mumbai",
  },
  {
    tag: "TYPE 2 DIABETES",
    quote:
      "9.8 HbA1c. I was looking at insulin dependency. Six months of Dr. Joshi's protocol and it was 6.2. Under full medical supervision the entire time.",
    name: "Ramesh K.",
    role: "Metabolic Protocol",
    location: "Nashik",
  },
  {
    tag: "PANCHKARMA",
    quote:
      "Seven years on antacids and three on pain medication. Three weeks of Panchkarma and I walked out without either. I'd stopped believing that was possible.",
    name: "Vikram P.",
    role: "Classical Panchkarma",
    location: "Delhi",
  },
];

const marqueeItems = [
  "KIDNEY DISEASE & CKD",
  "CANCER SUPPORT",
  "DIABETES & METABOLISM",
  "JOINT & SPINE CARE",
  "IMMUNITY DISORDERS",
  "PANCHKARMA",
  "35+ YEARS EXPERTISE",
  "10,000+ RECOVERIES",
  "1,000+ OVERSEAS PATIENTS",
];

const marqueeTrack = [...marqueeItems, ...marqueeItems];

// ──────────────────────────────────────────────────────────────────────────────
// TOKENS
// ──────────────────────────────────────────────────────────────────────────────

const T = {
  navy: "#1B3A6B",
  forest: "#2D6A4F",
  forestLight: "#52b788",
  white: "#FFFFFF",
  offwhite: "#F5F4F1",
  ink: "#1A1A1A",
  muted: "#666666",
  border: "#E2E2E2",
  // Headings  -  Azeret Mono
  heading: "var(--font-azeret), 'Courier New', monospace",
  // Subtext / body  -  Real Head Pro (self-hosted; falls back to Helvetica Neue)
  body: "'Real Head Pro', 'Helvetica Neue', Arial, sans-serif",
  // Button labels  -  IBM Plex Mono
  button: "var(--font-ibm-mono), 'Courier New', monospace",
  // Legacy aliases (used by existing sections, do not remove)
  inter: "var(--font-inter), system-ui, sans-serif",
  serif: "var(--font-cormorant), Georgia, serif",
};

// ──────────────────────────────────────────────────────────────────────────────
// PAGE
// ──────────────────────────────────────────────────────────────────────────────

export default function LandingV2() {
  return (
    <main style={{ fontFamily: T.body, color: T.ink, background: T.white }}>
      <Hero />
      <Welcome />
      <Conditions />
      <Scope />
      <Philosophy />
      <Testimonials />
      <Ticker />
      <FinalCTA />
    </main>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// HERO
// ──────────────────────────────────────────────────────────────────────────────

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden flex items-center"
      style={{ minHeight: "100vh", background: "#080c14" }}
    >
      {/* Parallax bg image */}
      <motion.div
        style={{
          position: "absolute",
          top: "-18%",
          left: 0,
          right: 0,
          bottom: "-18%",
          y: imgY,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&auto=format&fit=crop&q=80"
          alt="Dr. Joshi Ayurvedic Clinic"
          fill
          className="object-cover object-center"
          priority
          style={{ opacity: 0.5 }}
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(5,10,25,0.92) 0%, rgba(5,10,25,0.65) 55%, rgba(5,10,25,0.25) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(5,10,25,0.7) 0%, transparent 55%)",
        }}
      />

      {/* Wave flow divider into Welcome */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, zIndex: 6 }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "72px" }}>
          <path d="M0,72 C320,20 720,72 1080,28 C1260,8 1380,44 1440,72 L1440,72 L0,72 Z" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 lg:px-16" style={{ paddingTop: "calc(80px + 100px)", paddingBottom: "100px" }}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT  -  headline + feature rows */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 mb-8"
              style={{
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: "5px",
                padding: "5px 14px",
                background: "rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span style={{ color: T.forestLight, fontSize: "8px" }}>✦</span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "rgba(255,255,255,0.65)",
                  textTransform: "uppercase",
                }}
              >
                Since 2004 · Clinical Ayurvedic Medicine
              </span>
            </motion.div>

            <motion.h1
              style={{
                fontFamily: T.heading,
                fontSize: "clamp(42px, 5.2vw, 70px)",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "0.01em",
                color: "white",
                marginBottom: "44px",
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Most clinics manage.<br />We recover.
            </motion.h1>

            <div className="flex flex-col gap-5">
              {heroFeatures.map((f, i) => (
                <motion.div
                  key={f.label}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.25 + i * 0.1 }}
                >
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      border: "1px solid rgba(82,183,136,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    <span style={{ color: T.forestLight, fontSize: "11px" }}>{f.icon}</span>
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: T.button,
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: "white",
                        textTransform: "uppercase",
                        marginBottom: "3px",
                      }}
                    >
                      {f.label}
                    </p>
                    <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT  -  body + CTAs + credentials */}
          <motion.div
            className="flex flex-col items-start gap-6 lg:pl-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.72)",
                maxWidth: "400px",
              }}
            >
              Over 10,000 patients. Documented lab results. Creatinine corrected. HbA1c recovered.
              Cancer complications reduced. Clinical Ayurveda with the rigour modern medicine demands.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/treatments"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: T.navy,
                  color: "white",
                  padding: "14px 26px",
                  fontFamily: T.button,
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  borderRadius: "6px",
                  boxShadow: "0 2px 16px -4px rgba(27,58,107,0.6)",
                }}
              >
                OUR SERVICES
              </Link>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  border: "1px solid rgba(255,255,255,0.32)",
                  color: "white",
                  padding: "14px 26px",
                  fontFamily: T.button,
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  borderRadius: "6px",
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(4px)",
                }}
              >
                BOOK AN APPOINTMENT
              </Link>
            </div>

            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "24px",
                width: "100%",
                maxWidth: "400px",
                marginTop: "4px",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "rgba(255,255,255,0.3)",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}
              >
                Credentials
              </p>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>
                BAMS (Pune) · MD Ayurveda · 5 clinics across Mumbai &amp; Maharashtra ·
                1,000+ overseas patients from UK, UAE, USA, Australia
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// WELCOME
// ──────────────────────────────────────────────────────────────────────────────

function Welcome() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const topY = useTransform(scrollYProgress, [0, 1], ["-22px", "22px"]);
  const bottomY = useTransform(scrollYProgress, [0, 1], ["22px", "-22px"]);

  return (
    <section
      ref={ref}
      style={{
        background: T.white,
        position: "relative",
        overflow: "hidden",
        minHeight: "760px",
        display: "flex",
        alignItems: "center",
        padding: "120px 0",
      }}
    >
      {/* Circle backdrop  -  centered behind content */}
      <div
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "560px",
          height: "560px",
          borderRadius: "50%",
          background: T.offwhite,
          zIndex: 0,
        }}
      />

      {/* Top-left image */}
      <motion.div
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          marginTop: "-300px",
          marginLeft: "-480px",
          width: "192px",
          height: "252px",
          overflow: "hidden",
          borderRadius: "8px",
          rotate: -0.5,
          zIndex: 2,
          boxShadow: "0 10px 36px -8px rgba(0,0,0,0.2)",
          y: topY,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&auto=format&fit=crop&q=80"
          alt="Dr. Joshi consultation"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Top-right image */}
      <motion.div
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          marginTop: "-295px",
          marginLeft: "285px",
          width: "188px",
          height: "248px",
          overflow: "hidden",
          borderRadius: "8px",
          rotate: 0.5,
          zIndex: 2,
          boxShadow: "0 10px 36px -8px rgba(0,0,0,0.2)",
          y: topY,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&auto=format&fit=crop&q=80"
          alt="Ayurvedic treatment"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Bottom-left image */}
      <motion.div
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          marginTop: "48px",
          marginLeft: "-475px",
          width: "188px",
          height: "248px",
          overflow: "hidden",
          borderRadius: "8px",
          rotate: 0.5,
          zIndex: 2,
          boxShadow: "0 10px 36px -8px rgba(0,0,0,0.2)",
          y: bottomY,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop&q=80"
          alt="Ayurvedic herbs"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Bottom-right image */}
      <motion.div
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          marginTop: "42px",
          marginLeft: "280px",
          width: "192px",
          height: "252px",
          overflow: "hidden",
          borderRadius: "8px",
          rotate: -0.5,
          zIndex: 2,
          boxShadow: "0 8px 32px -8px rgba(0,0,0,0.18)",
          y: bottomY,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&auto=format&fit=crop&q=80"
          alt="Treatment preparation"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Wave flow divider into Conditions (offwhite) */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, zIndex: 6 }}>
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "64px" }}>
          <path d="M0,0 C480,64 960,0 1440,48 L1440,64 L0,64 Z" fill={T.offwhite} />
        </svg>
      </div>

      {/* Center content  -  no box, just text */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "480px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          className="inline-flex items-center gap-2 mb-6"
          style={{
            border: "1px solid rgba(45,106,79,0.35)",
            borderRadius: "5px",
            padding: "5px 12px",
            background: "rgba(45,106,79,0.06)",
          }}
        >
          <Leaf size={9} style={{ color: T.forest }} />
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: T.forest,
              textTransform: "uppercase",
            }}
          >
            Welcome to Dr. Joshi&apos;s Clinic
          </span>
        </div>

        <h2
          style={{
            fontFamily: T.heading,
            fontSize: "clamp(22px, 2.4vw, 34px)",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "0.01em",
            color: T.ink,
            marginBottom: "20px",
          }}
        >
          Not just herbs.<br />A clinical system.
        </h2>

        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.8,
            color: T.muted,
            maxWidth: "400px",
            margin: "0 auto",
          }}
        >
          We run full diagnostic audits before prescribing anything. Every patient gets a
          condition-specific protocol built from their own lab work, tracked against new
          tests every 4–6 weeks. Ancient science. Modern accountability.
        </p>

        {/* Feature strip */}
        <div
          className="flex items-center justify-center gap-x-4 my-8"
          style={{
            borderTop: `1px solid ${T.border}`,
            borderBottom: `1px solid ${T.border}`,
            padding: "14px 0",
            flexWrap: "nowrap",
          }}
        >
          {["35+ YRS EXPERTISE", "BAMS + MD QUALIFIED", "LAB-TRACKED OUTCOMES"].map(
            (item, i) => (
              <span key={item} className="inline-flex items-center gap-2 flex-shrink-0">
                {i > 0 && (
                  <span style={{ color: T.forestLight, fontSize: "8px" }}>✦</span>
                )}
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    letterSpacing: "0.13em",
                    color: T.ink,
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item}
                </span>
              </span>
            )
          )}
        </div>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/about"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: T.navy,
              color: "white",
              padding: "13px 24px",
              fontFamily: T.button,
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              borderRadius: "6px",
            }}
          >
            MORE ABOUT US
          </Link>
          <Link
            href="/treatments"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: `1px solid ${T.navy}`,
              color: T.navy,
              padding: "13px 24px",
              fontFamily: T.button,
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              borderRadius: "6px",
            }}
          >
            OUR SERVICES
          </Link>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// CONDITIONS
// ──────────────────────────────────────────────────────────────────────────────

function Conditions() {
  return (
    <section style={{ background: T.offwhite, padding: "120px 0", position: "relative" }}>
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        {/* Oralic header: H2 left, body text right */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div
              className="inline-flex items-center gap-2 mb-4 w-fit"
              style={{
                border: "1px solid rgba(45,106,79,0.35)",
                borderRadius: "5px",
                padding: "5px 12px",
                background: "rgba(45,106,79,0.06)",
              }}
            >
              <Leaf size={9} style={{ color: T.forest }} />
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: T.forest,
                  textTransform: "uppercase",
                }}
              >
                Chronic Care
              </span>
            </div>
            <h2
              style={{
                fontFamily: T.heading,
                fontSize: "clamp(24px, 2.8vw, 38px)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "0.01em",
                color: T.ink,
              }}
            >
              Conditions we reverse.<br />Not manage.
            </h2>
          </div>
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.75,
              color: T.muted,
              maxWidth: "340px",
            }}
          >
            Evidence-driven Ayurvedic protocols for India's most undertreated chronic conditions.
            Each pathway is built from your own diagnosis, not a generalised plan.
          </p>
        </div>

        {/* 4-col image-top cards  -  Oralic double-frame card pattern */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {conditions.map((c, i) => (
            <motion.div
              key={c.slug}
              style={{
                background: T.white,
                border: `1px solid ${T.border}`,
                borderRadius: "10px",
                padding: "10px",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 2px 16px -6px rgba(0,0,0,0.08)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
            >
              {/* Image  -  own frame within card */}
              <div
                style={{
                  position: "relative",
                  height: "210px",
                  overflow: "hidden",
                  borderRadius: "6px",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Text  -  own frame within card */}
              <div
                style={{
                  border: `1px solid ${T.border}`,
                  borderRadius: "6px",
                  marginTop: "8px",
                  padding: "22px 22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                }}
              >
                <p
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    color: T.forest,
                    textTransform: "uppercase",
                    marginBottom: "7px",
                  }}
                >
                  {c.tag}
                </p>
                <h3
                  style={{
                    fontFamily: T.heading,
                    fontSize: "15px",
                    fontWeight: 700,
                    color: T.ink,
                    marginBottom: "8px",
                    lineHeight: 1.25,
                    letterSpacing: "0.01em",
                  }}
                >
                  {c.title}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "#777",
                    marginBottom: "18px",
                    flex: 1,
                  }}
                >
                  {c.desc}
                </p>
                <Link
                  href={`/treatments/${c.slug}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: T.navy,
                    color: "white",
                    padding: "11px 18px",
                    fontFamily: T.button,
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    borderRadius: "6px",
                  }}
                >
                  VIEW CARE DETAILS
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave into Scope (white) */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, zIndex: 2 }}>
        <svg viewBox="0 0 1440 52" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "52px" }}>
          <path d="M0,52 L0,28 C360,52 720,0 1080,36 C1260,48 1380,20 1440,52 Z" fill={T.white} />
        </svg>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// SCOPE  -  50/50 checklist section (Oralic "Our Scope" pattern)
// ──────────────────────────────────────────────────────────────────────────────

function Scope() {
  return (
    <section style={{ background: T.white }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2" style={{ minHeight: "600px" }}>

          {/* Left: text */}
          <div
            style={{
              padding: "96px 64px 96px 80px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              className="inline-flex items-center gap-2 mb-8 w-fit"
              style={{
                border: "1px solid rgba(45,106,79,0.35)",
                borderRadius: "5px",
                padding: "5px 12px",
                background: "rgba(45,106,79,0.06)",
              }}
            >
              <Leaf size={9} style={{ color: T.forest }} />
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: T.forest,
                  textTransform: "uppercase",
                }}
              >
                Our Approach
              </span>
            </div>

            <h2
              style={{
                fontFamily: T.heading,
                fontSize: "clamp(24px, 2.8vw, 38px)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "0.01em",
                color: T.ink,
                marginBottom: "20px",
              }}
            >
              What actually happens<br />when you come to us.
            </h2>

            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.8,
                color: T.muted,
                marginBottom: "32px",
                maxWidth: "420px",
              }}
            >
              Clinical, structured, and evidence-tracked. Every step from first consult to
              recovery is documented against your own baseline data.
            </p>

            <div
              style={{
                borderTop: `1px solid ${T.border}`,
                paddingTop: "24px",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  color: "#999",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                What We Do
              </p>
              <div className="flex flex-col gap-4">
                {scopeItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <Check
                      size={14}
                      style={{ color: T.forest, flexShrink: 0, marginTop: "2px" }}
                    />
                    <p style={{ fontSize: "14px", color: T.ink, lineHeight: 1.5 }}>
                      <span style={{ fontWeight: 700 }}>{item.label}</span>
                      <span style={{ color: T.muted }}>: {item.desc}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: full-bleed image */}
          <div style={{ position: "relative", overflow: "hidden", minHeight: "500px" }}>
            <Image
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&auto=format&fit=crop&q=80"
              alt="Ayurvedic treatment in practice"
              fill
              className="object-cover object-center"
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, transparent 65%, rgba(0,0,0,0.12) 100%)",
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// PHILOSOPHY  -  full-dark section (Oralic "Precision care" pattern)
// ──────────────────────────────────────────────────────────────────────────────

function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "500px", padding: "96px 48px" }}
    >
      {/* Parallax bg */}
      <motion.div style={{ position: "absolute", top: "-18%", left: 0, right: 0, bottom: "-18%", y: imgY }}>
        <Image
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920&auto=format&fit=crop&q=80"
          alt="Philosophy background"
          fill
          className="object-cover object-center"
        />
      </motion.div>

      {/* Wave in from Scope (white) */}
      <div style={{ position: "absolute", top: -1, left: 0, right: 0, zIndex: 6 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "56px" }}>
          <path d="M0,0 L1440,0 C1100,56 340,0 0,56 Z" fill={T.white} />
        </svg>
      </div>

      {/* Wave out into Testimonials (offwhite) */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, zIndex: 6 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "56px" }}>
          <path d="M0,56 C400,0 1040,56 1440,12 L1440,56 Z" fill={T.offwhite} />
        </svg>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(8,15,35,0.95) 0%, rgba(15,35,71,0.90) 50%, rgba(8,25,18,0.94) 100%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "760px" }}>
        <motion.div
          className="inline-flex items-center gap-2 mb-8"
          style={{
            border: "1px solid rgba(82,183,136,0.4)",
            borderRadius: "5px",
            padding: "5px 14px",
            background: "rgba(82,183,136,0.08)",
          }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ fontSize: "9px", color: T.forestLight }}>◎</span>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: T.forestLight,
              textTransform: "uppercase",
            }}
          >
            Our Philosophy
          </span>
        </motion.div>

        <motion.h2
          style={{
            fontFamily: T.heading,
            fontSize: "clamp(34px, 4.5vw, 60px)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "0.01em",
            color: "white",
            marginBottom: "28px",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Symptom management<br />is not healing.
        </motion.h2>

        <motion.p
          style={{
            fontSize: "clamp(15px, 1.5vw, 18px)",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.72)",
            maxWidth: "560px",
            margin: "0 auto",
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Modern medicine is exceptional at controlling conditions. Ayurveda is built to correct them.
          At Dr. Joshi&apos;s clinic, we find the biological root of each condition and build protocols
          to eliminate it. Outcomes are measured. Progress is tracked. Recovery is the standard.
        </motion.p>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS  -  "Trusted X. Shared Experiences." (Oralic pattern)
// ──────────────────────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section style={{ background: T.offwhite, padding: "120px 0", position: "relative" }}>
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div
              className="inline-flex items-center gap-2 mb-4 w-fit"
              style={{
                border: "1px solid rgba(45,106,79,0.35)",
                borderRadius: "5px",
                padding: "5px 12px",
                background: "rgba(45,106,79,0.06)",
              }}
            >
              <Leaf size={9} style={{ color: T.forest }} />
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: T.forest,
                  textTransform: "uppercase",
                }}
              >
                Patient Outcomes
              </span>
            </div>
            <h2
              style={{
                fontFamily: T.heading,
                fontSize: "clamp(26px, 3vw, 42px)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "0.01em",
                color: T.ink,
              }}
            >
              10,000+ patients.<br />Documented outcomes.
            </h2>
          </div>
          <p style={{ fontSize: "14px", lineHeight: 1.75, color: T.muted, maxWidth: "280px" }}>
            Not testimonials. Medical recoveries, confirmed by lab results and verified by referring doctors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              style={{
                border: `1px solid ${T.border}`,
                borderRadius: "10px",
                padding: "36px",
                background: T.white,
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 4px 24px -8px rgba(0,0,0,0.10)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
            >
              {/* Condition tag */}
              <div
                style={{
                  display: "inline-block",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: T.forest,
                  textTransform: "uppercase",
                  border: "1px solid rgba(45,106,79,0.3)",
                  borderRadius: "4px",
                  padding: "4px 10px",
                  marginBottom: "20px",
                  width: "fit-content",
                }}
              >
                {t.tag}
              </div>

              {/* Opening quote  -  Oralic uses large `"` */}
              <p
                style={{
                  fontFamily: T.serif,
                  fontSize: "72px",
                  fontWeight: 400,
                  color: "#D8D8D8",
                  lineHeight: 0.8,
                  marginBottom: "8px",
                  letterSpacing: "-2px",
                }}
              >
                &ldquo;
              </p>

              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: "#444",
                  fontStyle: "italic",
                  flex: 1,
                  marginBottom: "24px",
                }}
              >
                {t.quote}
              </p>

              {/* Author  -  avatar + name + role + location */}
              <div
                style={{
                  borderTop: `1px solid ${T.border}`,
                  paddingTop: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "#EEF2F8",
                    border: `1px solid ${T.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontSize: "13px", fontWeight: 700, color: T.navy }}>
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: T.ink }}>{t.name}</p>
                  <p style={{ fontSize: "11px", color: "#999" }}>
                    {t.role} | {t.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave into Ticker (navy) */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, zIndex: 2 }}>
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "48px" }}>
          <path d="M0,0 C480,48 960,0 1440,32 L1440,48 L0,48 Z" fill={T.navy} />
        </svg>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// TICKER / MARQUEE
// ──────────────────────────────────────────────────────────────────────────────

function Ticker() {
  return (
    <div
      style={{
        background: T.navy,
        padding: "22px 0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "0 auto 0 0",
          width: "80px",
          background: `linear-gradient(to right, ${T.navy}, transparent)`,
          zIndex: 10,
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "0 0 0 auto",
          width: "80px",
          background: `linear-gradient(to left, ${T.navy}, transparent)`,
          zIndex: 10,
        }}
      />
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {marqueeTrack.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span
              style={{
                fontFamily: T.button,
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "rgba(255,255,255,0.72)",
                textTransform: "uppercase",
                padding: "0 36px",
              }}
            >
              {item}
            </span>
            <span style={{ fontSize: "8px", color: T.forestLight, opacity: 0.7 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// FINAL CTA
// ──────────────────────────────────────────────────────────────────────────────

function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ padding: "140px 48px", background: T.ink }}
    >
      {/* Wave from Ticker (navy) blending in */}
      <div style={{ position: "absolute", top: -1, left: 0, right: 0, zIndex: 6 }}>
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "48px" }}>
          <path d="M0,48 L0,20 C360,48 720,8 1080,40 C1260,48 1380,24 1440,48 Z" fill={T.navy} />
        </svg>
      </div>

      {/* Parallax bg */}
      <motion.div style={{ position: "absolute", top: "-15%", left: 0, right: 0, bottom: "-15%", y: imgY }}>
        <Image
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&auto=format&fit=crop&q=80"
          alt="Take the first step"
          fill
          className="object-cover"
          style={{ opacity: 0.12 }}
        />
      </motion.div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(8,15,35,0.98) 0%, rgba(15,35,71,0.94) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "620px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          className="inline-flex items-center gap-2 mb-6"
          style={{
            border: "1px solid rgba(82,183,136,0.4)",
            borderRadius: "5px",
            padding: "5px 14px",
            background: "rgba(82,183,136,0.08)",
          }}
        >
          <span style={{ fontSize: "8px", color: T.forestLight }}>✦</span>
          <span
            style={{
              fontFamily: T.button,
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: T.forestLight,
              textTransform: "uppercase",
            }}
          >
            Begin Your Recovery
          </span>
        </div>

        <h2
          style={{
            fontFamily: T.heading,
            fontSize: "clamp(36px, 4.5vw, 60px)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "0.01em",
            color: "white",
            marginBottom: "20px",
          }}
        >
          Your condition has<br />a root cause. We find it.
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.68)",
            marginBottom: "44px",
          }}
        >
          Book a clinical consultation with Dr. Joshi. We review your case, your existing lab work,
          and build a protocol specific to your condition. Over 10,000 patients have found recovery here.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: T.forest,
              color: "white",
              padding: "16px 30px",
              fontFamily: T.button,
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              borderRadius: "6px",
              boxShadow: "0 4px 24px -6px rgba(45,106,79,0.55)",
            }}
          >
            BOOK A CONSULTATION
          </Link>
          <Link
            href="/treatments"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid rgba(255,255,255,0.28)",
              color: "white",
              padding: "16px 30px",
              fontFamily: T.button,
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              borderRadius: "6px",
            }}
          >
            VIEW TREATMENTS
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {[
            "BAMS + MD Qualified",
            "35+ Years Clinical Practice",
            "CKD · Cancer · Diabetes Specialist",
            "1,000+ Overseas Patients Treated",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check size={11} color={T.forestLight} />
              <span
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.45)",
                  letterSpacing: "0.04em",
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
