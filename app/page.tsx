import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Dr. Joshi's Holistic Multispeciality Clinic | Ayurvedic Treatment in Mumbai",
  description: "Dr. Vyankatesh Joshi offers evidence-based Ayurvedic treatment in Mumbai for kidney disease (CKD), diabetes, cancer support, arthritis, and chronic conditions. 35+ years experience. 5 branches  -  Dadar, Borivali, Thane, Nashik, Pune. Book a consultation today.",
  keywords: [
    "Ayurvedic treatment Mumbai",
    "Ayurvedic kidney treatment Mumbai",
    "CKD Ayurvedic treatment",
    "creatinine reduction Ayurveda",
    "Dr Vyankatesh Joshi",
    "Ayurvedic cancer treatment Mumbai",
    "Ayurvedic diabetes treatment",
    "Panchakarma Mumbai",
    "holistic Ayurveda clinic Mumbai",
    "Dr Joshi Ayurveda",
  ],
  openGraph: {
    title: "Dr. Joshi's Holistic Multispeciality Clinic | Ayurvedic Treatment Mumbai",
    description: "35+ years of clinical Ayurvedic expertise. Specialising in kidney disease, diabetes, cancer support, and chronic conditions. 10,000+ patients treated. Book your consultation.",
    url: "https://drjoshis.in",
    siteName: "Dr. Joshi's Holistic Multispeciality Clinic",
    locale: "en_IN",
    type: "website",
  },
};
import TrustMarquee from "@/components/sections/TrustMarquee";
import CircleAbout from "@/components/sections/CircleAbout";
import TreatmentsSlider from "@/components/sections/TreatmentsSlider";
import ProcessSteps from "@/components/sections/ProcessSteps";
import SuccessStories from "@/components/sections/SuccessStories";
import ComparisonTable from "@/components/sections/ComparisonTable";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <main>
      {/* Sec 1 — Hero: CKD + cancer, integrated approach */}
      <Hero />

      {/* Sec 2 — How the integrated approach works */}
      <CircleAbout />

      {/* Sec 3 — Trust signals + clinical credibility */}
      <TrustMarquee />

      {/* Sec 4 — CKD + Cancer: 2 focus cards */}
      <TreatmentsSlider />

      {/* Sec 5 — Patient testimonials */}
      <SuccessStories />

      {/* Sec 6 — Stats / numbers (client data pending) */}
      {/* TODO: Replace TrustMarquee stats with real data from client team */}

      {/* Sec 7 — Treatment protocol: nephrology + oncology */}
      <ProcessSteps />

      {/* Sec 9 — Conventional Method vs Our Method */}
      <ComparisonTable />

      {/* Sec 10 — Health portal / biomarker tracking */}
      {/* TODO: Add HealthPortal section once client confirms portal feature */}

      <FinalCTA />

      <FAQAccordion />
    </main>
  );
}
