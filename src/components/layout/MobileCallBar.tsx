import Link from "next/link";
import { ClipboardList, Phone } from "lucide-react";

import { requestHref, site } from "@/lib/site";

/** Always-visible call / request bar on small screens. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={site.phone.href}
          className="flex h-12 items-center justify-center gap-2 rounded-md bg-heat-500 font-display font-semibold text-white active:bg-heat-600"
        >
          <Phone aria-hidden="true" className="size-[18px]" />
          Call Now
        </a>
        <Link
          href={requestHref}
          className="flex h-12 items-center justify-center gap-2 rounded-md bg-white font-display font-semibold text-ink active:bg-steel-100"
        >
          <ClipboardList aria-hidden="true" className="size-[18px]" />
          Request Service
        </Link>
      </div>
    </div>
  );
}
