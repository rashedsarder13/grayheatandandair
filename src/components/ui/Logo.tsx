import Image from "next/image";
import Link from "next/link";

import mark from "../../../public/brand/gray-mark.png";

type Props = {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Render without the home link (e.g. inside another link). */
  plain?: boolean;
};

const markSizes = { sm: "h-9", md: "h-10 sm:h-11", lg: "h-14" };
const wordSizes = {
  sm: "text-[0.95rem]",
  md: "text-[0.95rem] tracking-[0.1em] sm:text-[1.15rem] sm:tracking-[0.14em]",
  lg: "text-xl",
};

export function LogoMark({ className = "h-11" }: { className?: string }) {
  return (
    <Image
      src={mark}
      alt=""
      aria-hidden="true"
      sizes="64px"
      className={`w-auto ${className}`}
    />
  );
}

export function Logo({ tone = "dark", size = "md", className = "", plain = false }: Props) {
  const content = (
    <>
      <LogoMark className={markSizes[size]} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-brand whitespace-nowrap uppercase ${size === "md" ? "" : "tracking-[0.14em]"} ${wordSizes[size]} ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          Gray Heating &amp; Air
        </span>
        <span
          className={`mt-1.5 font-display text-[0.625rem] font-semibold tracking-[0.32em] uppercase ${
            tone === "dark" ? "text-steel-400" : "text-steel-500"
          }`}
        >
          New Albany, MS
        </span>
      </span>
    </>
  );

  if (plain) {
    return <span className={`flex items-center gap-3 ${className}`}>{content}</span>;
  }

  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 sm:gap-3 ${className}`}
      aria-label="Gray Heating and Air LLC — home"
    >
      {content}
    </Link>
  );
}
