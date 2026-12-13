import { MapPin, Navigation, Phone } from "lucide-react";

import { ServiceRequestForm } from "@/components/contact/ServiceRequestForm";
import { FacebookIcon } from "@/components/ui/icons";
import { fullAddress, site } from "@/lib/site";

export function ContactSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;
  return (
    <section id="request" className="scroll-mt-24 bg-steel-50 py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-cool-600">
            <span className="temp-bar" aria-hidden="true" />
            Contact &amp; Service Request
          </p>
          <Heading
            id="contact-title"
            className="mt-4 text-3xl leading-[1.1] font-bold text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            Let&rsquo;s Get Your Home Comfortable Again.
          </Heading>
          <p className="mt-5 text-lg leading-relaxed text-steel-600">
            Whether you need AC repair, heating service, or an HVAC installation estimate, get in
            touch with Gray Heating and Air LLC.
          </p>

          <ul className="mt-10 space-y-4">
            <li>
              <a
                href={site.phone.href}
                className="group flex items-center gap-5 rounded-xl bg-ink p-5 text-white transition-colors hover:bg-ink-3"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-heat-500">
                  <Phone aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-steel-400">Call or tap to dial</span>
                  <span className="font-display text-2xl font-bold tracking-tight">
                    {site.phone.display}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 rounded-xl border border-steel-200 bg-white p-5 transition-colors hover:border-steel-300"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-steel-100 text-cool-600">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-steel-500">Address</span>
                  <span className="font-display font-semibold text-ink">{fullAddress}</span>
                </span>
              </a>
            </li>
            <li className="grid grid-cols-2 gap-4">
              <a
                href={site.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-steel-200 bg-white p-4 font-display font-semibold text-ink transition-colors hover:border-steel-300"
              >
                <Navigation aria-hidden="true" className="size-5 text-cool-600" />
                Directions
              </a>
              <a
                href={site.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-steel-200 bg-white p-4 font-display font-semibold text-ink transition-colors hover:border-steel-300"
              >
                <FacebookIcon className="size-5 text-[#1877F2]" />
                Facebook
              </a>
            </li>
          </ul>

          <p className="mt-8 text-sm leading-relaxed text-steel-500">
            For a system that has stopped working, calling is the quickest way to reach us.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ServiceRequestForm />
        </div>
      </div>
    </section>
  );
}
