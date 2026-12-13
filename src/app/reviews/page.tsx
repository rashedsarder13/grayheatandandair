import type { Metadata } from "next";

import heroImage from "../../../public/images/residential-living-room.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { Reviews } from "@/components/sections/Reviews";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Customer Reviews — ${site.rating.value}-Star Rated HVAC in New Albany, MS`,
  description: `Gray Heating and Air LLC is rated ${site.rating.value} stars from ${site.rating.count} Google reviews. Read what New Albany, MS customers say about our heating and air service.`,
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title={`${site.rating.value}-star rated heating & air service`}
        intro={`${site.rating.count} customers have reviewed Gray Heating and Air LLC on Google. Here's where to read them.`}
        image={heroImage}
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
      />
      <Reviews />
      <ContactSection />
      <FinalCta />
    </>
  );
}
