import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import livingRoom from "../../../public/images/residential-living-room.jpg";
import commercialUnits from "../../../public/images/commercial-units.jpg";
import { ButtonLink } from "@/components/ui/Button";

const residential = [
  "AC repair and troubleshooting",
  "Furnace and heat pump service",
  "System installation and replacement",
  "Seasonal maintenance",
];

const commercial = [
  "Heating and cooling repair for businesses",
  "Preventive maintenance for your equipment",
  "Replacement planning around your operation",
  "Ductwork and airflow issues",
];

export function ResidentialCommercial() {
  return (
    <section aria-label="Residential and commercial HVAC">
      {/* Residential — light */}
      <div className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={livingRoom}
              alt="Bright, comfortable living room with a wall-mounted air handler"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
              placeholder="blur"
            />
            <span className="absolute top-5 left-5 rounded-full bg-white/95 px-4 py-2 font-display text-xs font-semibold tracking-[0.16em] text-ink uppercase shadow">
              For Homeowners
            </span>
          </div>
          <div>
            <p className="eyebrow text-cool-600">
              <span className="temp-bar" aria-hidden="true" />
              Residential
            </p>
            <h2 className="mt-4 text-3xl leading-[1.1] font-bold text-ink sm:text-4xl lg:text-[2.75rem]">
              Residential Heating &amp; Cooling
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel-600">
              Keep your home comfortable with professional heating and cooling solutions. Whether
              it&rsquo;s a mid-July AC breakdown or a furnace that won&rsquo;t start on the first
              cold night, we&rsquo;re here to help New Albany homeowners get comfortable again.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {residential.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-cool-500/10 text-cool-600">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact?property=residential#request" size="lg" className="mt-10">
              Request Residential Service
              <ArrowRight aria-hidden="true" className="size-5" />
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Commercial — dark */}
      <div className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
        <div className="grid-texture absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="lg:order-2">
            <div className="reveal relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/10">
              <Image
                src={commercialUnits}
                alt="Row of commercial HVAC condensing units outside a building"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
                placeholder="blur"
              />
              <span className="absolute top-5 left-5 rounded-full bg-ink/85 px-4 py-2 font-display text-xs font-semibold tracking-[0.16em] text-white uppercase ring-1 ring-white/15 backdrop-blur">
                For Businesses
              </span>
            </div>
          </div>
          <div className="lg:order-1">
            <p className="eyebrow text-cool-300">
              <span className="temp-bar" aria-hidden="true" />
              Commercial
            </p>
            <h2 className="mt-4 text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-[2.75rem]">
              Commercial HVAC Solutions
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel-300">
              Reliable HVAC support to help maintain comfortable business environments. A store,
              office or shop that&rsquo;s too hot or too cold affects customers and employees
              alike — we help keep your equipment doing its job.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {commercial.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-200">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-cool-400/15 text-cool-300">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact?property=commercial#request" variant="light" size="lg" className="mt-10">
              Request Commercial Service
              <ArrowRight aria-hidden="true" className="size-5" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
