import type { Metadata } from "next";

import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ResidentialCommercial } from "@/components/sections/ResidentialCommercial";
import { EmergencyBand } from "@/components/sections/EmergencyBand";
import { WorkPreview } from "@/components/sections/WorkPreview";
import { Reviews } from "@/components/sections/Reviews";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyChoose />
      <EmergencyBand />
      <WorkPreview />
      <ResidentialCommercial />
      <Reviews />
      <ServiceArea />
      <ContactSection />
      <FinalCta />
    </>
  );
}
