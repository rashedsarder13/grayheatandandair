"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navItems, requestHref, site, fullAddress } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-white/10 bg-ink/95 shadow-[0_10px_30px_-15px_rgb(0_0_0/0.6)] backdrop-blur-md"
          : "border-white/5 bg-ink"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8 lg:h-20">
        <Logo tone="dark" size="md" className="shrink-0" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-md px-3 py-2 font-display text-[0.9375rem] font-medium transition-colors ${
                      active ? "text-white" : "text-steel-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="temp-bar absolute inset-x-3 -bottom-[1px] !w-auto"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2.5 rounded-md px-2 py-1.5 text-white transition-colors hover:text-cool-300 xl:flex"
          >
            <span className="grid size-9 place-items-center rounded-full bg-white/10">
              <Phone aria-hidden="true" className="size-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.6875rem] font-medium tracking-wide text-steel-400 uppercase">
                Call us
              </span>
              <span className="font-display text-[0.9375rem] font-semibold">
                {site.phone.display}
              </span>
            </span>
          </a>

          <ButtonLink href={requestHref} className="max-sm:hidden">
            Request Service
          </ButtonLink>

          <a
            href={site.phone.href}
            className="grid size-11 place-items-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/15 sm:hidden"
            aria-label={`Call ${site.phone.display}`}
          >
            <Phone aria-hidden="true" className="size-5" />
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Outside <header>: its backdrop-filter would otherwise trap this fixed panel. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto border-t border-white/10 bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-5 pt-4 pb-10 sm:px-8">
          <ul className="divide-y divide-white/10">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-4 font-display text-2xl font-semibold ${
                      active ? "text-white" : "text-steel-300"
                    }`}
                  >
                    {item.label}
                    <ArrowRight
                      aria-hidden="true"
                      className={`size-5 ${active ? "text-heat-400" : "text-steel-600"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 grid gap-3">
            <ButtonLink href={requestHref} size="lg" onClick={close}>
              Request Service
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
              <Phone aria-hidden="true" className="size-5" />
              Call {site.phone.display}
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm text-steel-400">{fullAddress}</p>
        </nav>
      </div>
    </>
  );
}
