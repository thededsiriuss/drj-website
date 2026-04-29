"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import FinalCTA from "@/components/sections/FinalCTA";

const categories = [
  {
    label: "General",
    faqs: [
      {
        q: "What is Dr. Joshi's specialisation?",
        a: "Dr. Vyankatesh Joshi is a BAMS + MD qualified Ayurvedic physician with 35+ years of clinical experience. He specialises in root cause healing for chronic conditions including kidney disease, cancer support, diabetes, joint disorders, and complex cases that conventional medicine has not resolved.",
      },
      {
        q: "Where are the clinics located?",
        a: "We have 5 clinics across Maharashtra: Dadar West (main clinic), Borivali, Thane, Nashik, and Pune. We also offer online consultations for patients across India and overseas.",
      },
      {
        q: "Do you offer online consultations?",
        a: "Yes. We conduct online consultations via video call, WhatsApp, or phone for patients who cannot visit in person. Our overseas patient program is specifically designed for international patients.",
      },
      {
        q: "What is the consultation fee?",
        a: "Consultation fees vary by format (in-person, online, overseas) and appointment type (new patient, follow-up). Please contact us via WhatsApp or the booking form for current fee information.",
      },
      {
        q: "Are Ayurvedic treatments safe alongside modern medications?",
        a: "Yes, when supervised by a qualified physician. Our protocols are designed with full awareness of modern medications. We review all current prescriptions before any formulation is prescribed to ensure zero conflict.",
      },
    ],
  },
  {
    label: "Treatments",
    faqs: [
      {
        q: "What conditions do you treat?",
        a: "Kidney disease (CKD, creatinine management), cancer care support, Type 2 diabetes and metabolic disorders, arthritis and joint/spine conditions, immunity restoration, Panchkarma detox, liver and digestive health, and women's hormonal health. ",
      },
      {
        q: "How long does a typical treatment course run?",
        a: "Most conditions require a 3–6 month protocol for meaningful, lasting results. Panchkarma programs run 7, 14, or 21 days. Acute conditions may resolve faster; complex or advanced conditions require sustained commitment.",
      },
      {
        q: "Are the herbs and formulations authentic?",
        a: "Yes. We use only authentic, classically sourced Ayurvedic formulations no synthetic compounds, no adulterated preparations. Sourcing and quality are non-negotiable at our clinic.",
      },
      {
        q: "What is Panchkarma?",
        a: "Panchkarma is the classical five-action Ayurvedic detoxification system. It includes Vamana, Virechana, Basti, Nasya, and Raktamokshana a deep, systematic cellular cleanse that resets the entire body. Our signature 21-day program is available at the Dadar clinic.",
      },
      {
        q: "Do you have treatment-specific success data?",
        a: "Yes. Across our documented patient base: 68% of kidney patients showed measurable creatinine reduction, 85% avoided dialysis within our program, 74% of diabetes patients reduced medication, and 78% of arthritis patients reported significant pain reduction.",
      },
    ],
  },
  {
    label: "Consultation",
    faqs: [
      {
        q: "How do I book a first consultation?",
        a: "You can book via the contact form on this website, WhatsApp us at +91 90753 90753, or call directly. We will confirm your slot with a booking confirmation and pre-consultation questionnaire.",
      },
      {
        q: "What should I bring to my first appointment?",
        a: "Please bring all recent blood reports, prescription medications, and any previous diagnosis documents. The more complete your medical history, the more precise our diagnosis will be.",
      },
      {
        q: "How long is the first consultation?",
        a: "The initial consultation typically runs 45–60 minutes. It includes pulse diagnosis, lifestyle audit, case history review, and a preliminary assessment. A formal treatment protocol is shared within 1–2 days.",
      },
      {
        q: "Can I consult for a family member?",
        a: "Yes. Many families consult on behalf of elderly parents or relatives. We can conduct proxy consultations with full medical records and direct follow-up with the patient via call if needed.",
      },
    ],
  },
  {
    label: "Overseas",
    faqs: [
      {
        q: "How does overseas consultation work?",
        a: "Overseas consultations are conducted via video call (Zoom / Google Meet / WhatsApp). We review your medical reports, conduct a consultation, and share a complete written treatment protocol with sourcing instructions for wherever you are located.",
      },
      {
        q: "Can I get Ayurvedic medicines internationally?",
        a: "Yes. We partner with reliable Ayurvedic pharmacies that ship internationally. We will guide you on sourcing within your country's import regulations.",
      },
      {
        q: "Which countries do you serve?",
        a: "We have patients in UAE, UK, USA, Canada, Australia, New Zealand, Singapore, Malaysia, Germany, and 15+ other countries. Timezone is not a barrier we accommodate international scheduling.",
      },
      {
        q: "Is the protocol different for overseas patients?",
        a: "The diagnosis and herbal formulation protocol is the same. We adapt the dietary and lifestyle guidance to what is locally available in your country. Follow-up is typically monthly via video call.",
      },
    ],
  },
  {
    label: "Payment",
    faqs: [
      {
        q: "What payment methods do you accept?",
        a: "We accept UPI, cards, net banking, and cash at the clinic. Online consultation payments can be made via Razorpay (UPI / card / net banking). International patients can pay via Stripe or bank transfer.",
      },
      {
        q: "Is there a cancellation policy?",
        a: "Consultation slots cancelled more than 24 hours in advance are fully refundable. Cancellations within 24 hours are non-refundable but can be rescheduled once within 30 days.",
      },
      {
        q: "Do you confirm slots with payment?",
        a: "Yes. For new patient slots and Panchkarma programs, we require advance payment to confirm the booking. This ensures genuine commitment and protects your time allocation.",
      },
      {
        q: "Are there packages or multi-session plans?",
        a: "Yes. Treatment packages are available for 3-month and 6-month care programs. Package pricing is shared at the time of the first consultation once your treatment plan is confirmed.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-xl overflow-hidden cursor-pointer"
      style={{ border: "1px solid var(--parchment-border)" }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between gap-4 p-5 bg-white hover:bg-parchment transition-colors">
        <p className="text-ink font-semibold text-[14px] leading-snug">{q}</p>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300"
          style={{
            background: open ? "var(--navy)" : "var(--parchment-dark)",
            transform: open ? "rotate(45deg)" : "none",
          }}
        >
          <span
            className="text-white text-[14px] font-bold"
            style={{ color: open ? "white" : "var(--ink-muted)" }}
          >
            +
          </span>
        </span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-5 pb-5 pt-2 bg-white">
              <p className="text-ink-muted text-[14px] leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQsPage() {
  const [activeTab, setActiveTab] = useState("General");

  const active = categories.find((c) => c.label === activeTab)!;

  return (
    <main>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-24 lg:py-28"
        style={{
          background: "linear-gradient(160deg, #081524 0%, #1B3A6B 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-site mx-auto px-8 text-center">
          <div className="eyebrow-pill--light mx-auto w-fit mb-7">
            <span className="text-forest-light text-[10px]">✦</span>
            <span className="eyebrow-text text-white/80">Help Centre</span>
          </div>
          <h1
            className="text-white mb-5"
            style={{ fontSize: "clamp(36px, 5vw, 58px)" }}
          >
            Frequently{" "}
            <span className="text-highlight--light">Asked Questions</span>
          </h1>
          <p className="text-white/50 text-[16px] max-w-[480px] mx-auto leading-relaxed">
            Everything you need to know about our treatments, consultations, and
            how we work.
          </p>
        </div>
      </section>

      {/* FAQ Body */}
      <section className="bg-parchment py-section">
        <div className="max-w-[840px] mx-auto px-8">
          {/* Tabs */}
          <FadeIn direction="up" className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c.label}
                onClick={() => setActiveTab(c.label)}
                className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase transition-all duration-200 ${
                  activeTab === c.label
                    ? "bg-navy text-white"
                    : "bg-white text-ink-muted hover:text-navy"
                }`}
                style={{
                  border:
                    activeTab === c.label
                      ? "1px solid transparent"
                      : "1px solid var(--parchment-border)",
                }}
              >
                {c.label}
              </button>
            ))}
          </FadeIn>

          {/* Questions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-3"
            >
              {active.faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Bottom CTA */}
          <FadeIn direction="up" delay={0.2} className="mt-14 text-center">
            <p className="text-ink-muted text-[15px] mb-5">
              Still have a question? We're a message away.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://wa.me/919075390753"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navy"
              >
                WHATSAPP US
              </a>
              <a href="tel:+919075390753" className="btn-ghost-navy">
                CALL US <span className="text-ink-muted text-[8px]">●</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
