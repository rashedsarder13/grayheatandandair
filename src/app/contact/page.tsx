import type { Metadata } from "next";
import { Phone } from "lucide-react";

import heroImage from "../../../public/images/insulated-line-vent.jpg";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { ButtonLink } from "@/components/ui/Button";
import { requestHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Request HVAC Service in New Albany, MS",
  description:
    "Request heating or air conditioning service from Gray Heating and Air LLC. Call (662) 317-9930 or send a service request. 900 W Bankhead St, New Albany, MS 38652.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

const faqs = [
  {
    q: "What's the fastest way to reach you?",
    a: `Call ${site.phone.display}. Calling is the quickest way to talk with us about a system that's stopped working.`,
  },
  {
    q: "Do you work on both homes and businesses?",
    a: "Yes. We provide heating and air conditioning services for residential and commercial properties.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in New Albany, MS and serve New Albany and nearby areas. If you're not sure whether we cover your address, give us a call.",
  },
  {
    q: "What should I include in a service request?",
    a: "Tell us what the system is doing (or not doing), when it started, and anything you've noticed — noises, smells, error codes or water around the unit. It helps us prepare for the visit.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request heating & air service"
        intro="Call us or send a service request below. Tell us what's going on and we'll take it from there."
        image={heroImage}
        crumbs={[{ name: "Contact", path: "/contact" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.phone.href} size="lg">
            <Phone aria-hidden="true" className="size-5" />
            Call {site.phone.display}
          </ButtonLink>
          <ButtonLink href={requestHref} variant="outline-light" size="lg">
            Fill Out the Form
          </ButtonLink>
        </div>
      </PageHero>

      <ContactSection />

      <section className="bg-white py-20 sm:py-24" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="faq-title" className="text-3xl font-bold text-ink sm:text-4xl">
            Common questions
          </h2>
          <div className="mt-10 divide-y divide-steel-200 border-y border-steel-200">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-steel-100 text-steel-600 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-steel-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceArea />
    </>
  );
}
