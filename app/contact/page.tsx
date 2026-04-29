"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { MapPin } from "lucide-react";

const branches = [
  {
    city: "Dadar West",
    address:
      "Shop 19, Ground Floor, Raoji Sojpal Building, Gokhale Rd, Mumbai 400028",
    isMain: true,
  },
  { city: "Borivali", address: "Borivali West, Mumbai 400091", isMain: false },
  { city: "Thane", address: "Thane West, Maharashtra 400601", isMain: false },
  { city: "Nashik", address: "Nashik, Maharashtra 422001", isMain: false },
  { city: "Pune", address: "Pune, Maharashtra 411001", isMain: false },
];

const consultTypes = [
  "New Patient",
  "Follow-up",
  "Online / Overseas",
  "Panchkarma Enquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    condition: "",
    type: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handle = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: POST to API route / Formspree / n8n webhook
    setSent(true);
  };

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
          <motion.div
            className="eyebrow-pill--light mx-auto w-fit mb-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-forest-light text-[10px]">✦</span>
            <span className="eyebrow-text text-white/80">Get In Touch</span>
          </motion.div>
          <motion.h1
            className="text-white mb-5"
            style={{ fontSize: "clamp(36px, 5vw, 58px)" }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Book a consultation
          </motion.h1>
          <motion.p
            className="text-white/50 text-[16px] max-w-[440px] mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            Online, offline, or overseas. We'll find the right format for your
            needs.
          </motion.p>
        </div>
      </section>

      {/* Contact body */}
      <section className="bg-parchment py-section">
        <div className="max-w-site mx-auto px-8 grid lg:grid-cols-[1fr_420px] gap-16 items-start">
          {/* Form */}
          <FadeIn direction="right">
            <div className="eyebrow-pill--green w-fit mb-6">
              <span className="text-forest text-[10px]">✦</span>
              <span className="eyebrow-text text-forest">Book Now</span>
            </div>
            <h2
              className="text-ink font-bold mb-8"
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
            >
              Tell us about your condition
            </h2>

            {sent ? (
              <motion.div
                className="rounded-2xl p-8 text-center"
                style={{
                  background: "var(--forest-muted)",
                  border: "1px solid rgba(45,106,79,0.2)",
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-forest text-[40px] mb-4">✓</p>
                <h3 className="text-ink font-bold text-[18px] mb-2">
                  Message received!
                </h3>
                <p className="text-ink-muted text-[14px] leading-relaxed">
                  We'll respond within 24 hours to confirm your appointment
                  slot. For urgent queries, WhatsApp us directly.
                </p>
                <a
                  href="https://wa.me/919075390753"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy mt-6 inline-flex"
                >
                  WHATSAPP US
                </a>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-ink-muted block mb-2">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handle}
                      placeholder="Your full name"
                      className="w-full rounded-lg px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 transition-all"
                      style={{
                        border: "1px solid var(--parchment-border)",
                        background: "white",
                      }}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-ink-muted block mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handle}
                      placeholder="+91 or country code"
                      className="w-full rounded-lg px-4 py-3 text-[14px] text-ink outline-none focus:ring-2 transition-all"
                      style={{
                        border: "1px solid var(--parchment-border)",
                        background: "white",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-ink-muted block mb-2">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handle}
                    placeholder="your@email.com"
                    className="w-full rounded-lg px-4 py-3 text-[14px] text-ink outline-none"
                    style={{
                      border: "1px solid var(--parchment-border)",
                      background: "white",
                    }}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-ink-muted block mb-2">
                      Condition / Concern
                    </label>
                    <input
                      name="condition"
                      value={form.condition}
                      onChange={handle}
                      placeholder="e.g. Kidney disease, Diabetes"
                      className="w-full rounded-lg px-4 py-3 text-[14px] text-ink outline-none"
                      style={{
                        border: "1px solid var(--parchment-border)",
                        background: "white",
                      }}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-ink-muted block mb-2">
                      Consultation Type
                    </label>
                    <select
                      name="type"
                      value={form.type}
                      onChange={handle}
                      className="w-full rounded-lg px-4 py-3 text-[14px] text-ink outline-none"
                      style={{
                        border: "1px solid var(--parchment-border)",
                        background: "white",
                      }}
                    >
                      <option value="">Select type</option>
                      {consultTypes.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold tracking-[0.08em] uppercase text-ink-muted block mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    rows={4}
                    placeholder="Tell us about your condition, history, and what you're looking for..."
                    className="w-full rounded-lg px-4 py-3 text-[14px] text-ink outline-none resize-none"
                    style={{
                      border: "1px solid var(--parchment-border)",
                      background: "white",
                    }}
                  />
                </div>

                <button type="submit" className="btn-navy self-start mt-2">
                  SEND MESSAGE
                </button>

                <p className="text-ink-muted text-[12px] mt-1">
                  We respond within 24 hours. For urgent queries, WhatsApp us
                  directly.
                </p>
              </form>
            )}
          </FadeIn>

          {/* Right Info */}
          <FadeIn direction="left" delay={0.1} className="flex flex-col gap-6">
            {/* Quick contact */}
            <div className="rounded-2xl p-7 bg-navy">
              <p className="text-[10px] font-bold tracking-[0.15em] text-white/40 uppercase mb-5">
                Quick Contact
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="tel:+919075390753"
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,255,255,0.1)" }}
                  >
                    <span className="text-white text-[14px]">📞</span>
                  </div>
                  <div>
                    <p className="text-white/40 text-[11px] uppercase tracking-[0.08em]">
                      Phone
                    </p>
                    <p className="text-white font-semibold text-[14px] group-hover:text-white/70 transition-colors">
                      +91 90753 90753
                    </p>
                  </div>
                </a>
                <a
                  href="https://wa.me/919075390753"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(37,211,102,0.15)" }}
                  >
                    <span className="text-[14px]">💬</span>
                  </div>
                  <div>
                    <p className="text-white/40 text-[11px] uppercase tracking-[0.08em]">
                      WhatsApp
                    </p>
                    <p className="text-white font-semibold text-[14px]">
                      +91 90753 90753
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:contact@drjoshis.in"
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,255,255,0.1)" }}
                  >
                    <span className="text-[14px]">✉</span>
                  </div>
                  <div>
                    <p className="text-white/40 text-[11px] uppercase tracking-[0.08em]">
                      Email
                    </p>
                    <p className="text-white font-semibold text-[14px] group-hover:text-white/70 transition-colors">
                      contact@drjoshis.in
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Clinic locations */}
            <div
              className="rounded-2xl p-7 bg-white"
              style={{ border: "1px solid var(--parchment-border)" }}
            >
              <p className="text-[10px] font-bold tracking-[0.15em] text-ink-muted uppercase mb-5">
                Our Clinics
              </p>
              <div className="flex flex-col gap-4">
                {branches.map((b) => (
                  <div key={b.city} className="flex items-start gap-3">
                    <MapPin
                      size={13}
                      className={`mt-0.5 flex-shrink-0 ${b.isMain ? "text-forest" : "text-ink-muted"}`}
                    />
                    <div>
                      <p className="text-ink font-bold text-[13px]">
                        {b.city}
                        {b.isMain && (
                          <span className="ml-2 text-[9px] text-forest font-bold tracking-[0.08em] uppercase">
                            Main
                          </span>
                        )}
                      </p>
                      <p className="text-ink-muted text-[12px] leading-relaxed">
                        {b.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div
              className="rounded-2xl p-6"
              style={{
                background: "var(--forest-muted)",
                border: "1px solid rgba(45,106,79,0.15)",
              }}
            >
              <p className="text-[10px] font-bold tracking-[0.15em] text-forest uppercase mb-4">
                Clinic Hours
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { d: "Mon – Sat", t: "9:00 AM – 7:00 PM" },
                  { d: "Sunday", t: "10:00 AM – 2:00 PM" },
                  { d: "Online Consult", t: "By appointment" },
                ].map((h) => (
                  <div key={h.d} className="flex justify-between">
                    <span className="text-forest text-[13px] font-semibold">
                      {h.d}
                    </span>
                    <span className="text-forest/70 text-[13px]">{h.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
