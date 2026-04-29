import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Privacy Policy | Dr. Joshi's Holistic Clinic",
  description: "Privacy policy for Dr. Joshi's Holistic Clinic website.",
};

export default function PrivacyPage() {
  return (
    <main>
      <section
        className="relative overflow-hidden py-24 lg:py-28"
        style={{
          background: "linear-gradient(160deg, #081524 0%, #1B3A6B 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-site mx-auto px-8">
          <FadeIn direction="up">
            <p className="text-[10px] font-bold tracking-[0.18em] text-forest-light uppercase mb-4">
              Legal
            </p>
            <h1
              className="text-white"
              style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
            >
              Privacy Policy
            </h1>
            <p className="text-white/50 text-[14px] mt-3">
              Last updated: April 2025
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-parchment py-section">
        <div className="max-w-[760px] mx-auto px-8">
          <FadeIn direction="up">
            <div className="prose-like flex flex-col gap-8">
              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  Information We Collect
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  We collect information you provide directly name, phone
                  number, email address, and health-related details submitted
                  through our contact and booking forms. We also collect
                  standard website analytics data (pages visited, session
                  duration, device type) through privacy-respecting analytics
                  tools.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  How We Use Your Information
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed mb-3">
                  Information you provide is used solely to respond to your
                  enquiry, schedule consultations, and communicate about your
                  care. We do not sell, rent, or share your personal information
                  with third parties for marketing purposes.
                </p>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  Health information shared during consultations is treated as
                  confidential clinical data and handled in accordance with
                  applicable medical privacy standards.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  WhatsApp & Communication
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  When you contact us via WhatsApp, conversations are subject to
                  WhatsApp's own privacy policy. We use WhatsApp solely for
                  patient communication and do not share WhatsApp data with
                  third parties.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">Cookies</h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  This website uses minimal cookies necessary for basic
                  functionality. We do not use advertising cookies or cross-site
                  tracking. Analytics cookies, if used, are anonymised.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  Your Rights
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  You may request access to, correction of, or deletion of your
                  personal data at any time. Contact us at the details below and
                  we will respond within 7 business days.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">Contact</h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  For privacy-related queries:{" "}
                  <span className="text-navy font-semibold">
                    +91 90753 90753
                  </span>{" "}
                  or visit our clinic in Pune.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
