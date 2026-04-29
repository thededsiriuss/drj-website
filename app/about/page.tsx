import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import OriginStory from "@/components/sections/about/OriginStory";
import DoctorPhilosophy from "@/components/sections/about/DoctorPhilosophy";
import CredentialsTimeline from "@/components/sections/about/CredentialsTimeline";
import WhyChoose from "@/components/sections/about/WhyChoose";
import ClinicLocations from "@/components/sections/about/ClinicLocations";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About Dr. Vyankatesh Joshi | BAMS + MD Ayurvedic Specialist Mumbai",
  description:
    "Meet Dr. Vyankatesh Joshi 35+ years of Ayurvedic expertise, BAMS + MD qualified, 10,000+ patients healed across Mumbai, Maharashtra and overseas. Root cause healing since 2004.",
  keywords:
    "Dr Vyankatesh Joshi, Ayurvedic doctor Mumbai, BAMS MD Ayurveda, Dr Joshi holistic clinic",
  openGraph: {
    title: "About Dr. Vyankatesh Joshi | Ayurvedic Specialist",
    description:
      "35+ years. BAMS + MD. 10,000+ patients healed. Root cause Ayurvedic healing since 2004.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <OriginStory />
      <DoctorPhilosophy />
      <CredentialsTimeline />
      <WhyChoose />
      <ClinicLocations />
      <FinalCTA />
    </main>
  );
}
