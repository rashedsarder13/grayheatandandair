import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/icons";
import { services, type Service } from "@/lib/services";
import { site } from "@/lib/site";

function ServiceCard({ service, headingLevel }: { service: Service; headingLevel: "h2" | "h3" }) {
  const Heading = headingLevel;
  const heat = service.icon === "flame";
  return (
    <article className="reveal group relative flex flex-col overflow-hidden rounded-xl border border-steel-200 bg-white shadow-[0_1px_2px_rgb(11_13_16/0.04)] transition-[box-shadow,border-color] duration-300 hover:border-steel-300 hover:shadow-[0_24px_48px_-24px_rgb(11_13_16/0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-steel-100">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        <span
          className={`absolute bottom-4 left-4 grid size-11 place-items-center rounded-md shadow-lg ${
            heat ? "bg-heat-500 text-white" : "bg-white text-cool-600"
          }`}
        >
          <ServiceIcon name={service.icon} className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="text-xl leading-snug font-bold text-ink">
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
            {service.title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 leading-relaxed text-steel-600">{service.summary}</p>
        <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-steel-100 pt-5">
          <Link
            href={`/contact?service=${service.slug}#request`}
            className="inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-semibold text-heat-600 transition-colors hover:text-heat-700"
          >
            Request Service
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-steel-500 transition-colors group-hover:text-ink">
            Details
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function ServicesGrid({
  showHeading = true,
  headingLevel = "h3",
}: {
  showHeading?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <section id="services" className="bg-steel-50 py-20 sm:py-28" aria-labelledby={showHeading ? "services-title" : undefined}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showHeading && (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our Services"
              title={<span id="services-title">Heating and cooling services for New Albany homes and businesses</span>}
              intro="From a quick AC repair to a full system replacement, we handle the heating and air conditioning work that keeps your property comfortable year-round."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 font-display font-semibold text-ink hover:text-cool-600"
            >
              View all services
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        )}

        <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ${showHeading ? "mt-14" : ""}`}>
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} headingLevel={headingLevel} />
          ))}

          <aside className="reveal relative flex flex-col justify-between overflow-hidden rounded-xl bg-ink p-7 text-white">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 size-64 rounded-full bg-heat-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 size-64 rounded-full bg-cool-500/20 blur-3xl"
            />
            <div className="relative">
              <span className="temp-bar" aria-hidden="true" />
              <p className="mt-5 font-display text-2xl leading-tight font-bold">
                Not sure what your system needs?
              </p>
              <p className="mt-3 leading-relaxed text-steel-300">
                Tell us what&rsquo;s going on and we&rsquo;ll help figure out the next step.
              </p>
            </div>
            <a
              href={site.phone.href}
              className="relative mt-8 inline-flex items-center gap-3 font-display text-xl font-bold text-white hover:text-cool-300"
            >
              <span className="grid size-11 place-items-center rounded-full bg-heat-500">
                <Phone aria-hidden="true" className="size-5" />
              </span>
              {site.phone.display}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
