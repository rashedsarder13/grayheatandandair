import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <div className="grid-texture absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <LogoMark className="mx-auto h-16" />
        <p className="mt-10 font-display text-sm font-semibold tracking-[0.2em] text-cool-300 uppercase">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          We couldn&rsquo;t find that page.
        </h1>
        <p className="mt-5 text-lg text-steel-300">
          The page may have moved. Try one of the links below, or give us a call.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="light" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink href={site.phone.href} size="lg">
            <Phone aria-hidden="true" className="size-5" />
            Call {site.phone.display}
          </ButtonLink>
        </div>
        <ul className="mt-14 flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="inline-flex h-10 items-center rounded-full px-4 text-sm text-steel-300 ring-1 ring-white/15 hover:text-white hover:ring-white/40"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
