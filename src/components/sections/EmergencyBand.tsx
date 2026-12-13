import { Flame, Phone, Snowflake } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { requestHref, site } from "@/lib/site";

export function EmergencyBand() {
  return (
    <section className="relative isolate overflow-hidden bg-heat-600" aria-labelledby="urgent-title">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgb(255_255_255/0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-24 -z-10 size-[28rem] rounded-full bg-heat-700/60 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2 text-white/80">
            <Snowflake aria-hidden="true" className="size-5" />
            <Flame aria-hidden="true" className="size-5" />
            <span className="font-display text-xs font-semibold tracking-[0.18em] uppercase">
              Heating or cooling down?
            </span>
          </div>
          <h2
            id="urgent-title"
            className="mt-4 text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-5xl"
          >
            HVAC Problems? Let&rsquo;s Get Your Comfort Back.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            If your air conditioner quits in the heat or your heat stops working on a cold night,
            give us a call. Tell us what&rsquo;s happening and we&rsquo;ll talk through the next
            step to get your system running again.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <ButtonLink href={site.phone.href} variant="light" size="lg" className="text-lg">
            <Phone aria-hidden="true" className="size-5 text-heat-600" />
            Call {site.phone.display}
          </ButtonLink>
          <ButtonLink href={requestHref} variant="outline-light" size="lg">
            Send a Service Request
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
