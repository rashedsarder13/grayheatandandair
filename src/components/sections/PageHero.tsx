import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

type Crumb = { name: string; path: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: StaticImageData;
  imageAlt?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover opacity-40"
            placeholder="blur"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        </div>
      )}
      <div className="grid-texture absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-steel-400">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-steel-600" />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-steel-200">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 max-w-3xl sm:mt-14">
          <p className="eyebrow animate-rise text-cool-300">
            <span className="temp-bar" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel-300 sm:text-xl">
              {intro}
            </p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </div>
      </div>
      <JsonLd data={breadcrumbSchema(trail)} />
    </section>
  );
}
