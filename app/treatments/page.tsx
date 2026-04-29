import type { Metadata } from "next";
import TreatmentsHero from "@/components/sections/treatments/TreatmentsHero";
import TreatmentsGrid from "@/components/sections/treatments/TreatmentsGrid";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Ayurvedic Treatments | Dr. Joshi's Holistic Clinic Mumbai",
  description:
    "Authentic Ayurvedic treatments for kidney disease, cancer care, diabetes, joint pain, immunity, and Panchkarma detox. Root cause healing by BAMS + MD specialists.",
  keywords:
    "Ayurvedic treatments Mumbai, kidney Ayurveda, cancer Ayurveda, Panchkarma Mumbai, diabetes Ayurveda, joint pain Ayurveda",
  openGraph: {
    title: "Ayurvedic Treatments | Dr. Joshi's Clinic",
    description:
      "Every condition. One root cause approach. BAMS + MD specialists.",
    type: "website",
  },
};

export default function TreatmentsPage() {
  return (
    <main>
      <TreatmentsHero />
      <TreatmentsGrid />
      <FinalCTA />
    </main>
  );
}
