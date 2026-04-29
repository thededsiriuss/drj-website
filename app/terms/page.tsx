import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Terms of Use | Dr. Joshi's Holistic Clinic",
  description: "Terms of use for Dr. Joshi's Holistic Clinic website.",
};

export default function TermsPage() {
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
              Terms of Use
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
                  Use of This Website
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  This website is operated by Dr. Joshi's Holistic Clinic. By
                  accessing this site, you agree to these terms. The content on
                  this site is provided for informational purposes and does not
                  constitute medical advice.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  Medical Disclaimer
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed mb-3">
                  All content on this website including articles, treatment
                  descriptions, patient outcomes, and statistics is for general
                  informational purposes only. It does not constitute medical
                  advice and should not be used as a substitute for professional
                  medical consultation, diagnosis, or treatment.
                </p>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  Individual results vary. Outcomes described on this site
                  represent documented cases and should not be interpreted as
                  guaranteed results. Always consult a qualified medical
                  professional before making changes to your treatment plan.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  Intellectual Property
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  All content on this website text, images, design, and layout
                  is the property of Dr. Joshi's Holistic Clinic unless
                  otherwise stated. You may not reproduce, distribute, or use
                  any content without prior written permission.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  External Links
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  This site may contain links to third-party websites. We are
                  not responsible for the content, privacy practices, or
                  accuracy of external sites. Links are provided for convenience
                  only.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  Limitation of Liability
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  Dr. Joshi's Holistic Clinic shall not be liable for any
                  damages arising from the use of or inability to use this
                  website, or from reliance on any information contained herein.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">
                  Changes to These Terms
                </h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  We reserve the right to update these terms at any time.
                  Continued use of the website after changes constitutes
                  acceptance of the revised terms.
                </p>
              </div>

              <div>
                <h2 className="text-ink font-bold text-[22px] mb-3">Contact</h2>
                <p className="text-ink-muted text-[15px] leading-relaxed">
                  For questions about these terms:{" "}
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
