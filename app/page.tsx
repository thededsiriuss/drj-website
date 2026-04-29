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
import Philosophy from "@/components/sections/Philosophy";
import ScopeOfCare from "@/components/sections/ScopeOfCare";
import TreatmentsSlider from "@/components/sections/TreatmentsSlider";
import ProcessSteps from "@/components/sections/ProcessSteps";
import SuccessStories from "@/components/sections/SuccessStories";
import ComparisonTable from "@/components/sections/ComparisonTable";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CircleAbout />
      <TreatmentsSlider />
      <TrustMarquee />
      {/* <ScopeOfCare /> */}
      <ProcessSteps />
      <SuccessStories />
      <ComparisonTable />
      <FinalCTA />
      <Philosophy />
      <FAQAccordion />
    </main>
  );
}
