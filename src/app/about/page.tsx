import type { Metadata } from "next";
import Image from "next/image";
import { Building2, House, MapPin, Star } from "lucide-react";

import heroImage from "../../../public/images/heating-heat-pump.jpg";
import sideImage from "../../../public/images/hero-condenser.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FinalCta } from "@/components/sections/FinalCta";
import { LogoMark } from "@/components/ui/Logo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Locally Owned HVAC Company in New Albany, MS",
  description:
    "Gray Heating and Air LLC is a locally owned heating and air conditioning company in New Albany, Mississippi, providing HVAC repair, installation and maintenance.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const facts = [
  { icon: MapPin, label: "Based in", value: "New Albany, MS" },
  { icon: House, label: "Residential", value: "Heating & cooling" },
  { icon: Building2, label: "Commercial", value: "HVAC solutions" },
  {
    icon: Star,
    label: `${site.rating.source} rating`,
    value: `${site.rating.value} stars · ${site.rating.count} reviews`,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your local heating & air team in New Albany"
        intro="Gray Heating and Air LLC is a locally owned HVAC company specializing in heating and air conditioning repair, installation and maintenance."
        image={heroImage}
        crumbs={[{ name: "About Us", path: "/about" }]}
      />

      <section className="bg-white py-20 sm:py-28" aria-labelledby="story-title">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-cool-600">
              <span className="temp-bar" aria-hidden="true" />
              Who we are
            </p>
            <h2 id="story-title" className="mt-4 text-3xl leading-[1.1] font-bold text-ink sm:text-4xl lg:text-[2.75rem]">
              Heating and cooling done right, for the community we call home
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-steel-600">
              <p>
                We&rsquo;re a locally owned company based on West Bankhead Street in New Albany.
                Our work is simple to describe: keep the heating and air conditioning in local
                homes and businesses running the way it should.
              </p>
              <p>
                That means troubleshooting a system that&rsquo;s stopped cooling, getting the heat
                back on when the weather turns, installing new equipment when it&rsquo;s time for
                a replacement, and keeping systems maintained so they&rsquo;re ready for the
                season ahead.
              </p>
              <p>
                On every call, we focus on the things customers care about most: showing up,
                explaining what&rsquo;s going on in plain language, and doing careful work.
              </p>
            </div>

            <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-steel-200 bg-steel-200 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4 bg-white p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-steel-50 text-cool-600 ring-1 ring-steel-200">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-steel-500">{label}</span>
                    <span className="font-display font-semibold text-ink">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="reveal relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={sideImage}
                alt="Outdoor air conditioning unit beside a home"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
                placeholder="blur"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 left-6 flex items-center gap-4 rounded-xl bg-ink p-5 pr-7 shadow-2xl ring-1 ring-white/10 sm:left-10">
              <LogoMark className="h-12" />
              <span>
                <span className="block font-brand text-sm tracking-[0.14em] text-white uppercase">
                  Gray Heating &amp; Air LLC
                </span>
                <span className="text-sm text-steel-400">Locally owned &middot; New Albany, MS</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-steel-100">
        <WhyChoose />
      </div>
      <ServiceArea />
      <FinalCta />
    </>
  );
}
