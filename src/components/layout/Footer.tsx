import Link from "next/link";
import { cacheLife } from "next/cache";
import { MapPin, Phone, Navigation } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { FacebookIcon } from "@/components/ui/icons";
import { navItems, site, fullAddress, requestHref } from "@/lib/site";
import { services } from "@/lib/services";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-steel-300">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-28 sm:px-8 md:pb-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" size="lg" />
            <p className="mt-6 max-w-sm leading-relaxed text-steel-400">
              Locally owned heating and air conditioning company serving New Albany, Mississippi
              and nearby areas with HVAC repair, installation and maintenance.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-cool-400 hover:text-cool-300"
                aria-label="Gray Heating & Air on Facebook (opens in a new tab)"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={site.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-cool-400 hover:text-cool-300"
                aria-label="Gray Heating & Air on Google Maps (opens in a new tab)"
              >
                <MapPin aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="font-display text-sm font-semibold tracking-[0.16em] text-white uppercase">
                Company
              </h2>
              <ul className="mt-5 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={requestHref} className="transition-colors hover:text-white">
                    Request Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-semibold tracking-[0.16em] text-white uppercase">
                Heating &amp; Cooling
              </h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="transition-colors hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-semibold tracking-[0.16em] text-white uppercase">
                Contact
              </h2>
              <ul className="mt-5 space-y-4">
                <li>
                  <a
                    href={site.phone.href}
                    className="flex items-start gap-3 font-display text-lg font-semibold text-white transition-colors hover:text-cool-300"
                  >
                    <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-cool-400" />
                    {site.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={site.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 transition-colors hover:text-white"
                  >
                    <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-cool-400" />
                    <span>
                      {site.address.street}
                      <br />
                      {site.address.city}, {site.address.region} {site.address.postalCode}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 transition-colors hover:text-white"
                  >
                    <Navigation aria-hidden="true" className="mt-1 size-4 shrink-0 text-cool-400" />
                    Get directions
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-steel-500 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; <CopyrightYear /> {site.legalName}. All rights reserved.
          </p>
          <p>
            HVAC services in {site.address.city}, {site.address.regionName} &middot;{" "}
            <span className="sr-only">Address: </span>
            {fullAddress}
          </p>
        </div>
      </div>
    </footer>
  );
}
