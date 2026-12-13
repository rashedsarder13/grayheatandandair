import { ArrowUpRight, Quote } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookIcon, GoogleIcon } from "@/components/ui/icons";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";

function formatDate(date?: string) {
  if (!date) return null;
  const [y, m] = date.split("-");
  if (!m) return y;
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function Reviews({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section className="bg-steel-50 py-20 sm:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              as={headingAs}
              eyebrow="Customer Reviews"
              title={<span id="reviews-title">Rated {site.rating.value} stars by New Albany customers</span>}
              intro="Our customers' feedback is posted publicly on Google. Read what they have to say, in their own words."
            />
            <p className="mt-8 border-l-2 border-cool-500 pl-5 leading-relaxed text-steel-600">
              Had us out recently? We&rsquo;d appreciate hearing how we did. You can leave a review
              from our{" "}
              <a
                href={site.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-cool-600 underline underline-offset-4 hover:text-cool-700"
              >
                Google listing
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="reveal relative overflow-hidden rounded-2xl bg-ink p-8 text-white sm:p-10">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-16 size-72 rounded-full bg-cool-500/20 blur-3xl"
              />
              <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-6">
                  <p className="font-display text-7xl leading-none font-extrabold tracking-tight sm:text-8xl">
                    {site.rating.value}
                  </p>
                  <div>
                    <Stars className="size-6" label={`${site.rating.value} out of 5 stars`} />
                    <p className="mt-2 text-steel-300">
                      Based on{" "}
                      <span className="font-semibold text-white">
                        {site.rating.count} {site.rating.source} reviews
                      </span>
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-steel-400">
                      <GoogleIcon className="size-4" />
                      Google Business Profile
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row">
                <ButtonLink href={site.links.googleMaps} variant="light">
                  Read our reviews on Google
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </ButtonLink>
                <ButtonLink href={site.links.facebook} variant="outline-light">
                  <FacebookIcon className="size-4" />
                  Find us on Facebook
                  <span className="sr-only">(opens in a new tab)</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        {reviews.length > 0 && (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={`${r.author}-${r.date ?? r.text.slice(0, 20)}`} className="reveal">
                <figure className="flex h-full flex-col rounded-xl border border-steel-200 bg-white p-7">
                  <div className="flex items-center justify-between">
                    <Stars rating={r.rating} />
                    <Quote aria-hidden="true" className="size-6 text-steel-200" />
                  </div>
                  <blockquote className="mt-5 flex-1 leading-relaxed text-steel-700">
                    <p>{r.text}</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-steel-100 pt-5 text-sm">
                    <span>
                      <span className="block font-display font-semibold text-ink">{r.author}</span>
                      {formatDate(r.date) && (
                        <span className="text-steel-500">{formatDate(r.date)}</span>
                      )}
                    </span>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-steel-500 hover:text-ink"
                    >
                      {r.source === "Google" ? (
                        <GoogleIcon className="size-4" />
                      ) : (
                        <FacebookIcon className="size-4" />
                      )}
                      View on {r.source}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
