import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import heroImage from "../../../public/images/hero-condenser.jpg";
import { ButtonLink } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { GoogleIcon, ServiceIcon } from "@/components/ui/icons";
import { requestHref, site } from "@/lib/site";
import type { ServiceIcon as ServiceIconName } from "@/lib/services";

const quickLinks: { label: string; detail: string; href: string; icon: ServiceIconName }[] = [
  { label: "AC Repair", detail: "Cooling troubleshooting", href: "/services/ac-repair", icon: "snowflake" },
  { label: "Heating Service", detail: "Furnace & heat pumps", href: "/services/heating", icon: "flame" },
  { label: "Installation", detail: "New & replacement systems", href: "/services/ac-installation", icon: "air-vent" },
  { label: "Maintenance", detail: "Seasonal check-ups", href: "/services/maintenance", icon: "clipboard" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink" aria-labelledby="hero-title">
      {/* Photo: full-bleed on mobile, right-weighted on desktop */}
      <div className="absolute inset-0 -z-10 lg:left-[38%]">
        <Image
          src={heroImage}
          alt="Outdoor air conditioning condenser mounted against a brick home"
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[60%_center]"
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40 lg:bg-gradient-to-r lg:from-ink lg:via-ink/55 lg:to-ink/5" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="grid-texture absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,black,transparent_55%)]" />

      <div className="mx-auto max-w-7xl px-5 pt-20 pb-14 sm:px-8 sm:pt-28 lg:pt-32 lg:pb-20">
        <div className="max-w-2xl">
          <p className="eyebrow animate-rise text-cool-300">
            <span className="temp-bar" aria-hidden="true" />
            Heating &amp; Air Conditioning &middot; New Albany, MS
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]"
          >
            Reliable Heating &amp; Cooling.{" "}
            <span className="block text-steel-300">Comfort You Can Count On.</span>
          </h1>

          <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-steel-300 [animation-delay:160ms] sm:text-xl">
            Professional heating and air conditioning services in New Albany, MS. From AC repairs
            to heating solutions, we&rsquo;re here to help keep your home comfortable.
          </p>

          <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <ButtonLink href={requestHref} size="lg">
              Request HVAC Service
              <ArrowRight aria-hidden="true" className="size-5" />
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
              <Phone aria-hidden="true" className="size-5" />
              Call {site.phone.display}
            </ButtonLink>
          </div>

          <a
            href={site.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex animate-rise items-center gap-4 rounded-lg border border-white/10 bg-white/[0.04] py-3 pr-5 pl-3 backdrop-blur-sm transition-colors [animation-delay:320ms] hover:border-white/25"
          >
            <span className="grid size-11 place-items-center rounded-md bg-white">
              <GoogleIcon className="size-6" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="flex items-center gap-2">
                <span className="font-display text-lg font-bold text-white">{site.rating.value}</span>
                <Stars label={`${site.rating.value} out of 5 stars on Google`} />
              </span>
              <span className="text-sm text-steel-300">
                <span className="text-white">{site.rating.value}-Star Google Rating</span>
                <span className="mx-2 text-steel-500" aria-hidden="true">|</span>
                {site.rating.count} Customer Reviews
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </span>
            </span>
          </a>
        </div>
      </div>

      {/* Quick service strip */}
      <div className="relative border-t border-white/10 bg-ink/80 backdrop-blur-md">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((q, i) => (
            <li
              key={q.href}
              className={`border-white/10 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
            >
              <Link
                href={q.href}
                className="group flex h-full items-center gap-3 px-5 py-5 transition-colors hover:bg-white/[0.04] sm:gap-4 sm:px-8 sm:py-6"
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-md sm:size-11 ${
                    q.icon === "flame" ? "bg-heat-500/15 text-heat-400" : "bg-cool-500/15 text-cool-300"
                  }`}
                >
                  <ServiceIcon name={q.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-semibold text-white">{q.label}</span>
                  <span className="hidden text-sm text-steel-400 sm:block">{q.detail}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-auto hidden size-4 text-steel-500 transition-transform group-hover:translate-x-0.5 group-hover:text-white sm:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
