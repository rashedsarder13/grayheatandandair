import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

import ductwork from "../../../public/images/ductwork-detail.jpg";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { requestHref, site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-2" aria-labelledby="final-cta-title">
      <div className="absolute inset-0 -z-10">
        <Image
          src={ductwork}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <LogoMark className="h-14" />
          <h2
            id="final-cta-title"
            className="mt-8 text-4xl leading-[1.05] font-extrabold text-white sm:text-5xl lg:text-6xl"
          >
            Comfort Starts With the Right HVAC Team.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-steel-300 sm:text-xl">
            Contact Gray Heating and Air LLC for your heating and cooling needs in New Albany, MS.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-72">
          <ButtonLink href={site.phone.href} size="lg" className="text-lg">
            <Phone aria-hidden="true" className="size-5" />
            Call Today &middot; {site.phone.display}
          </ButtonLink>
          <ButtonLink href={requestHref} variant="outline-light" size="lg">
            Request Service Online
            <ArrowRight aria-hidden="true" className="size-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
