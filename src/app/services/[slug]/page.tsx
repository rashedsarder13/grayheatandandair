import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleAlert, Phone } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/lib/services";
import { serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${service.seoTitle} | Gray Heating and Air LLC`,
      description: service.seoDescription,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const requestLink = `/contact?service=${service.slug}#request`;

  return (
    <>
      <PageHero
        eyebrow={`${service.label} · New Albany, MS`}
        title={service.title}
        intro={service.summary}
        image={service.image}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={requestLink} size="lg">
            Request {service.label}
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
            <Phone aria-hidden="true" className="size-5" />
            Call {site.phone.display}
          </ButtonLink>
        </div>
      </PageHero>

      <div className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-steel-700 sm:text-2xl sm:leading-relaxed">
              {service.intro}
            </p>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <section aria-labelledby="signs-title">
                <h2 id="signs-title" className="flex items-center gap-3 text-2xl font-bold text-ink">
                  <CircleAlert aria-hidden="true" className="size-6 text-heat-500" />
                  When to call us
                </h2>
                <ul className="mt-6 space-y-3">
                  {service.signs.map((sign) => (
                    <li key={sign} className="flex gap-3 rounded-lg bg-steel-50 p-4 text-steel-700">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-heat-500" />
                      {sign}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="approach-title">
                <h2 id="approach-title" className="flex items-center gap-3 text-2xl font-bold text-ink">
                  <ServiceIcon name={service.icon} className="size-6 text-cool-600" />
                  How we approach it
                </h2>
                <ol className="mt-6 space-y-3">
                  {service.approach.map((step, i) => (
                    <li key={step} className="flex gap-4 rounded-lg border border-steel-200 p-4 text-steel-700">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 1024px) 800px, 100vw"
                className="object-cover"
                placeholder="blur"
              />
            </div>
            <p className="mt-3 text-sm text-steel-500">Representative photo.</p>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="overflow-hidden rounded-2xl bg-ink p-7 text-white">
                <span className="temp-bar" aria-hidden="true" />
                <h2 className="mt-5 text-2xl font-bold">Ready to get it taken care of?</h2>
                <p className="mt-3 leading-relaxed text-steel-300">
                  Call us or send a request and tell us what&rsquo;s going on with your system.
                </p>
                <div className="mt-7 grid gap-3">
                  <ButtonLink href={site.phone.href} size="lg">
                    <Phone aria-hidden="true" className="size-5" />
                    {site.phone.display}
                  </ButtonLink>
                  <ButtonLink href={requestLink} variant="outline-light" size="lg">
                    Request Service Online
                  </ButtonLink>
                </div>
              </div>

              <nav aria-label="Other services" className="rounded-2xl border border-steel-200 p-7">
                <h2 className="font-display text-sm font-semibold tracking-[0.16em] text-steel-500 uppercase">
                  Other services
                </h2>
                <ul className="mt-4 divide-y divide-steel-100">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex items-center gap-3 py-3 font-medium text-ink hover:text-cool-600"
                      >
                        <ServiceIcon name={s.icon} className="size-4 text-steel-400 group-hover:text-cool-600" />
                        {s.title}
                        <ArrowRight aria-hidden="true" className="ml-auto size-4 text-steel-300 group-hover:text-cool-600" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </div>

      <FinalCta />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}
