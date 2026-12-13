import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import heroImage from "../../../public/images/commercial-wall-units.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { EmergencyBand } from "@/components/sections/EmergencyBand";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/icons";
import { services } from "@/lib/services";
import { requestHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "HVAC Services in New Albany, MS — AC Repair, Heating & Installation",
  description:
    "AC repair, AC installation and replacement, heating and furnace service, HVAC maintenance, refrigerant leak repair, duct services and commercial HVAC in New Albany, MS.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Heating & air conditioning services in New Albany, MS"
        intro="Repair, installation and maintenance for the systems that keep your home or business comfortable — explained clearly and done with care."
        image={heroImage}
        crumbs={[{ name: "Services", path: "/services" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={requestHref} size="lg">
            Request Service
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
            <Phone aria-hidden="true" className="size-5" />
            Call {site.phone.display}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Jump list */}
      <nav aria-label="Services on this page" className="border-b border-steel-200 bg-white">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 sm:px-8 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-steel-50 px-4 text-sm font-medium text-steel-700 ring-1 ring-steel-200 transition-colors hover:bg-white hover:text-ink"
              >
                <ServiceIcon name={s.icon} className="size-4 text-cool-600" />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-white">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className={`scroll-mt-28 py-16 sm:py-24 ${i % 2 === 1 ? "bg-steel-50" : "bg-white"}`}
          >
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
              <div className={`reveal relative aspect-[4/3] overflow-hidden rounded-xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
              <div>
                <span
                  className={`grid size-12 place-items-center rounded-lg ${
                    s.icon === "flame" ? "bg-heat-500/10 text-heat-600" : "bg-cool-500/10 text-cool-600"
                  }`}
                >
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <h2 id={`${s.slug}-title`} className="mt-5 text-3xl font-bold text-ink sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-steel-600">{s.intro}</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <ButtonLink href={`/contact?service=${s.slug}#request`}>Request Service</ButtonLink>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-2 font-display font-semibold text-ink hover:text-cool-600"
                  >
                    Learn more<span className="sr-only"> about {s.title}</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <EmergencyBand />
      <FinalCta />
    </>
  );
}
