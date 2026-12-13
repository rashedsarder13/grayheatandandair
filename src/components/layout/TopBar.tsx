import { MapPin, Phone, Star } from "lucide-react";

import { FacebookIcon } from "@/components/ui/icons";
import { site, fullAddress } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden bg-ink-2 text-[0.8125rem] text-steel-400 lg:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-8">
        <p className="flex items-center gap-2">
          <span className="inline-block size-1.5 rounded-full bg-cool-400" aria-hidden="true" />
          Heating &amp; air conditioning for homes and businesses in New Albany, MS
        </p>
        <ul className="flex items-center gap-6">
          <li>
            <a
              href={site.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Star aria-hidden="true" className="size-3.5 fill-amber-400 text-amber-400" />
              {site.rating.value} on {site.rating.source} &middot; {site.rating.count} reviews
            </a>
          </li>
          <li>
            <a
              href={site.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <MapPin aria-hidden="true" className="size-3.5" />
              {fullAddress}
            </a>
          </li>
          <li>
            <a
              href={site.links.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
              aria-label="Facebook (opens in a new tab)"
            >
              <FacebookIcon className="size-3.5" />
            </a>
          </li>
          <li>
            <a
              href={site.phone.href}
              className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-cool-300"
            >
              <Phone aria-hidden="true" className="size-3.5" />
              {site.phone.display}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
