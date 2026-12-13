import Image from "next/image";
import {
  Building2,
  HeartHandshake,
  MessageSquareText,
  ScanSearch,
  Thermometer,
  Wrench,
} from "lucide-react";

import thermostat from "../../../public/images/thermostat-control.jpg";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { requestHref, site } from "@/lib/site";

const reasons = [
  {
    icon: HeartHandshake,
    title: "Customer-focused service",
    body: "Locally owned and based right here in New Albany, focused on taking good care of the people we work for.",
  },
  {
    icon: Thermometer,
    title: "Heating and cooling expertise",
    body: "Air conditioners, furnaces and heat pumps — we work on the equipment that keeps you comfortable in every season.",
  },
  {
    icon: Building2,
    title: "Residential & light commercial",
    body: "HVAC solutions for homes as well as shops, offices and other small commercial properties.",
  },
  {
    icon: ScanSearch,
    title: "Professional troubleshooting",
    body: "We find the actual cause of the problem instead of guessing, so the fix addresses what's really wrong.",
  },
  {
    icon: Wrench,
    title: "Attention to detail",
    body: "Careful, thorough work on every job — the small details are what keep a system running right.",
  },
  {
    icon: MessageSquareText,
    title: "Clear communication",
    body: "We explain what we found and what your options are in plain language before work begins.",
  },
];

export function WhyChoose() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Why Gray Heating & Air"
            title={<span id="why-title">A local HVAC team that treats your home like it matters</span>}
            intro="When your heat or air stops working, you want someone who shows up, explains things honestly and does the job right. That's the standard we hold ourselves to."
          />
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-xl lg:block">
            <Image
              src={thermostat}
              alt="Hand adjusting a digital thermostat on a wall"
              fill
              sizes="(min-width: 1280px) 500px, 40vw"
              className="object-cover"
              placeholder="blur"
            />
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:hidden">
            <ButtonLink href={requestHref}>Request Service</ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-dark">
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-px overflow-hidden rounded-xl border border-steel-200 bg-steel-200 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, body }) => (
              <li key={title} className="reveal bg-white p-7 sm:p-8">
                <span className="grid size-12 place-items-center rounded-lg bg-steel-50 text-cool-600 ring-1 ring-steel-200">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-steel-600">{body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 hidden items-center gap-4 lg:flex">
            <ButtonLink href={requestHref}>Request Service</ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-dark">
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
