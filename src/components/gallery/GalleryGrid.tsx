"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { GalleryCategory, GalleryItem } from "@/lib/gallery";

type Props = {
  items: GalleryItem[];
  filterable?: boolean;
  layout?: "bento" | "grid";
};

// 3-column pattern: one large tile, two stacked beside it, then a row of three.
const bentoSpans = ["sm:col-span-2 sm:row-span-2", "", "", "", "", ""];

export function GalleryGrid({ items, filterable = false, layout = "grid" }: Props) {
  const categories = Array.from(new Set(items.map((i) => i.category))) as GalleryCategory[];
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);

  const open = (index: number) => {
    setActive(index);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((cur) => (cur === null ? cur : (cur + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setActive(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = active === null ? null : visible[active];

  return (
    <div>
      {filterable && (
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`h-10 rounded-full px-5 font-display text-sm font-semibold transition-colors ${
                filter === c
                  ? "bg-ink text-white"
                  : "bg-white text-steel-600 ring-1 ring-steel-200 hover:text-ink hover:ring-steel-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul
        className={
          layout === "bento"
            ? "grid auto-rows-[220px] gap-4 sm:grid-cols-3 lg:auto-rows-[240px]"
            : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {visible.map((item, i) => (
          <li
            key={item.src.src}
            className={`reveal ${layout === "bento" ? bentoSpans[i % bentoSpans.length] : "aspect-[4/3]"}`}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block size-full overflow-hidden rounded-xl bg-steel-200 text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={
                  layout === "bento" && i % bentoSpans.length === 0
                    ? "(min-width: 640px) 66vw, 100vw"
                    : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                }
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                placeholder="blur"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 via-40% to-ink/0 opacity-95 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <span>
                  <span className="block font-display text-xs font-semibold tracking-[0.14em] text-cool-300 uppercase">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-display font-semibold text-white">
                    {item.caption}
                  </span>
                  {item.representative && (
                    <span className="mt-0.5 block text-xs text-steel-300">Representative photo</span>
                  )}
                </span>
                <Expand
                  aria-hidden="true"
                  className="size-5 shrink-0 text-white/70 transition-colors group-hover:text-white"
                />
              </span>
              <span className="sr-only">View larger</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.caption : "Photo viewer"}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <figure className="relative flex w-[min(92vw,1200px)] flex-col">
            <div className="relative h-[min(75vh,800px)] w-full">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-steel-300">
              <span>
                <span className="font-display font-semibold text-white">{current.caption}</span>
                {current.representative && " — representative photo"}
              </span>
              {current.credit && (
                <a
                  href={current.credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  Photo: {current.credit.name} / Unsplash
                </a>
              )}
            </figcaption>
            <div className="fixed top-4 right-4 flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
                aria-label="Previous photo"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
                aria-label="Next photo"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="grid size-11 place-items-center rounded-full bg-white text-ink hover:bg-steel-100"
                aria-label="Close photo viewer"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </div>
  );
}
