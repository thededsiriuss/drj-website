import type { Metadata } from "next";

// DRAFT A — Full Copy Version
// Integrated approach, clinical tone, CKD + Cancer focus
// Blue/white palette, green as minimal accent only
// Sections ordered per client feedback (May 2025)

export const metadata: Metadata = {
  title: "Draft A — Full Copy | Dr. Joshi's Integrated CKD & Cancer Care",
  description: "Homepage draft A: full clinical copy. Integrated nephrology and oncology support. Blue/white design system.",
  robots: { index: false, follow: false },
};

import HeroA from "@/components/sections/v2/HeroA";
import IntegratedApproach from "@/components/sections/v2/IntegratedApproach";
import TrustSignals from "@/components/sections/v2/TrustSignals";
import FocusAreas from "@/components/sections/v2/FocusAreas";
import PatientStories from "@/components/sections/v2/PatientStories";
import StatsSection from "@/components/sections/v2/StatsSection";
import TreatmentProtocol from "@/components/sections/v2/TreatmentProtocol";
import MethodComparison from "@/components/sections/v2/MethodComparison";
import HealthPortal from "@/components/sections/v2/HealthPortal";
import FinalCTA from "@/components/sections/FinalCTA";

export default function DraftAPage() {
  return (
    <main>
      {/* Sec 1 — Hero: CKD + cancer, integrated approach, blue/white */}
      <HeroA />

      {/* Sec 2 — How the integrated approach works */}
      <IntegratedApproach minimal={false} />

      {/* Sec 3 — Trust signals + media mentions */}
      <TrustSignals />

      {/* Sec 4 — CKD + Cancer: 2 cards only */}
      <FocusAreas minimal={false} />

      {/* Sec 5 — Patient testimonials (moved up) */}
      <PatientStories />

      {/* Sec 6 — Numbers / stats (placeholders flagged for client data) */}
      <StatsSection />

      {/* Sec 7 — Treatment protocol: nephrology + oncology steps */}
      <TreatmentProtocol minimal={false} />

      {/* Sec 9 — Conventional Method vs Our Method */}
      <MethodComparison minimal={false} />

      {/* Sec 10 — Health portal: track biomarkers */}
      <HealthPortal />

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}
