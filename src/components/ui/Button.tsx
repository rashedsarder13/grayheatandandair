import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "light" | "outline-light" | "outline-dark" | "dark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-md font-display font-semibold tracking-tight transition-[background-color,border-color,color,box-shadow,transform] duration-200 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-heat-500 text-white shadow-[0_8px_24px_-10px_rgb(216_50_63/0.7)] hover:bg-heat-600 focus-visible:outline-heat-500",
  light: "bg-white text-ink hover:bg-steel-100 focus-visible:outline-white",
  dark: "bg-ink text-white hover:bg-ink-3 focus-visible:outline-ink",
  "outline-light":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white",
  "outline-dark":
    "border border-ink/20 text-ink hover:border-ink/50 hover:bg-ink/[0.03] focus-visible:outline-ink",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/**
 * Renders next/link for internal routes and a plain anchor for tel:, sms:,
 * mailto: and external URLs (external links open in a new tab).
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  const cls = buttonClasses(variant, size, className);
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const isExternal = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={cls}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
