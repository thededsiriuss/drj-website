import type { Metadata } from "next";

// DRAFT B — Minimal Copy Version
// Same section structure as Draft A
// Stripped-back copy: short headlines, no body paragraphs, let layout breathe
// Sections ordered per client feedback (May 2025)

export const metadata: Metadata = {
  title: "Draft B — Minimal Copy | Dr. Joshi's Integrated CKD & Cancer Care",
  description: "Homepage draft B: minimal copy. Same structure as Draft A with stripped-back language.",
  robots: { index: false, follow: false },
};

import HeroB from "@/components/sections/v2/HeroB";
import IntegratedApproach from "@/components/sections/v2/IntegratedApproach";
import TrustSignals from "@/components/sections/v2/TrustSignals";
import FocusAreas from "@/components/sections/v2/FocusAreas";
import PatientStories from "@/components/sections/v2/PatientStories";
import StatsSection from "@/components/sections/v2/StatsSection";
import TreatmentProtocol from "@/components/sections/v2/TreatmentProtocol";
import MethodComparison from "@/components/sections/v2/MethodComparison";
import HealthPortal from "@/components/sections/v2/HealthPortal";
import FinalCTA from "@/components/sections/FinalCTA";

export default function DraftBPage() {
  return (
    <main>
      {/* Sec 1 — Hero: minimal, large type, one CTA */}
      <HeroB />

      {/* Sec 2 — Integrated approach: short pillar labels only */}
      <IntegratedApproach minimal={true} />

      {/* Sec 3 — Trust signals (same in both) */}
      <TrustSignals />

      {/* Sec 4 — CKD + Cancer: compact cards */}
      <FocusAreas minimal={true} />

      {/* Sec 5 — Patient testimonials (same in both) */}
      <PatientStories />

      {/* Sec 6 — Stats (same in both) */}
      <StatsSection />

      {/* Sec 7 — Protocol: step titles only, no body copy */}
      <TreatmentProtocol minimal={true} />

      {/* Sec 9 — Comparison: short list items only */}
      <MethodComparison minimal={true} />

      {/* Sec 10 — Health portal (same in both) */}
      <HealthPortal />

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}
