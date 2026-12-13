import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";

import heroImage from "../../../public/images/commercial-rooftop-service.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookIcon } from "@/components/ui/icons";
import { gallery, hasRepresentativePhotos } from "@/lib/gallery";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work — HVAC Installation & Service Gallery",
  description:
    "Air conditioners, heat pumps, ductwork and commercial HVAC equipment — the kinds of systems Gray Heating and Air LLC services in New Albany, MS.",
  alternates: { canonical: "/our-work" },
  openGraph: { url: "/our-work" },
};

export default function OurWorkPage() {
  const credits = [
    ...gallery.filter((g) => g.credit).map((g) => g.credit!),
    { name: "yanagi", url: "https://unsplash.com/photos/_7huNth8Y2s" },
    { name: "aboodi vesakaran", url: "https://unsplash.com/photos/n_i-VRvBxM0" },
    { name: "Spencer Liao", url: "https://unsplash.com/photos/L23Drc99Cyk" },
    { name: "alpha innotec", url: "https://unsplash.com/photos/thIufsr8kwg" },
  ];
  const uniqueCredits = Array.from(new Map(credits.map((c) => [c.url, c])).values());

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="HVAC systems we install, repair and maintain"
        intro="Residential and commercial heating and cooling equipment — outdoor condensers, heat pumps, controls and ductwork."
        image={heroImage}
        crumbs={[{ name: "Our Work", path: "/our-work" }]}
      >
        <ButtonLink href={site.links.facebook} variant="light" size="lg">
          <FacebookIcon className="size-5 text-[#1877F2]" />
          See recent jobs on Facebook
          <span className="sr-only">(opens in a new tab)</span>
        </ButtonLink>
      </PageHero>

      <section className="bg-steel-50 py-16 sm:py-24" aria-label="Photo gallery">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {hasRepresentativePhotos && (
            <div className="mb-10 flex items-start gap-3 rounded-xl border border-steel-200 bg-white p-5 text-steel-700">
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cool-600" />
              <p>
                <span className="font-semibold text-ink">About these photos:</span> images marked
                &ldquo;representative&rdquo; illustrate the types of equipment we work on and are
                not photos of specific Gray Heating &amp; Air projects. For photos from our own
                jobs, visit our{" "}
                <a
                  href={site.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-cool-600 underline underline-offset-4"
                >
                  Facebook page
                </a>
                .
              </p>
            </div>
          )}
          <GalleryGrid items={gallery} filterable />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="work-services-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="work-services-title" className="text-2xl font-bold text-ink sm:text-3xl">
            Have a project in mind?
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-steel-600">
            Tell us about your home or building and the service you need.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/contact?service=${s.slug}#request`}
                  className="inline-flex h-10 items-center rounded-full bg-steel-50 px-4 text-sm font-medium text-steel-700 ring-1 ring-steel-200 hover:bg-white hover:text-ink"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-14 text-xs leading-relaxed text-steel-400">
            Photography via Unsplash:{" "}
            {uniqueCredits.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-steel-600">
                  {c.name}
                </a>
                {i < uniqueCredits.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
