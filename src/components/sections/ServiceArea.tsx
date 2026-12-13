import { MapPin, Navigation, Phone } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function ServiceArea() {
  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="area-title">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Service Area"
            title={<span id="area-title">Proudly serving New Albany, Mississippi</span>}
            intro="We're based in New Albany and provide heating and air conditioning service to homes and businesses in town and nearby areas."
          />

          <ul className="mt-10 divide-y divide-steel-200 border-y border-steel-200">
            <li className="flex gap-4 py-5">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-heat-500" />
              <div>
                <span className="block font-display font-semibold text-ink">
                  {site.address.city}, {site.address.region}
                </span>
                <span className="text-steel-600">
                  {site.address.street}, {site.address.city}, {site.address.region}{" "}
                  {site.address.postalCode}
                </span>
              </div>
            </li>
            <li className="flex gap-4 py-5">
              <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cool-600" />
              <div>
                <span className="block font-display font-semibold text-ink">
                  Outside New Albany?
                </span>
                <span className="text-steel-600">
                  Give us a call at{" "}
                  <a href={site.phone.href} className="font-semibold text-ink underline underline-offset-4">
                    {site.phone.display}
                  </a>{" "}
                  to check whether we can reach your address.
                </span>
              </div>
            </li>
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.links.googleMaps} variant="dark">
              <MapPin aria-hidden="true" className="size-4" />
              View on Google Maps
            </ButtonLink>
            <ButtonLink href={site.links.directions} variant="outline-dark">
              <Navigation aria-hidden="true" className="size-4" />
              Get Directions
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="reveal overflow-hidden rounded-2xl border border-steel-200 bg-steel-100 shadow-[0_30px_60px_-30px_rgb(11_13_16/0.35)]">
            <iframe
              title={`Map showing ${site.name} at ${site.address.street}, ${site.address.city}, ${site.address.region}`}
              src={site.links.mapEmbed}
              className="block aspect-[4/3] h-auto w-full border-0 lg:aspect-[5/4]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
