import { ArrowRight, Info } from "lucide-react";

import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookIcon } from "@/components/ui/icons";
import { gallery, hasRepresentativePhotos } from "@/lib/gallery";
import { site } from "@/lib/site";

export function WorkPreview() {
  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="work-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Work"
            title={<span id="work-title">The heating and cooling equipment we work on every day</span>}
            intro="Outdoor condensers, heat pumps, furnaces, controls and ductwork — for homes and commercial properties around New Albany."
          />
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/our-work" variant="outline-dark">
              View gallery
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14">
          <GalleryGrid items={gallery.slice(0, 6)} layout="bento" />
        </div>

        {hasRepresentativePhotos && (
          <p className="mt-6 flex items-start gap-2.5 text-sm text-steel-500">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              Photos shown are representative of the types of systems we service. See recent jobs
              on our{" "}
              <a
                href={site.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-cool-600 underline underline-offset-4 hover:text-cool-700"
              >
                <FacebookIcon className="size-3.5" />
                Facebook page
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
