import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  as: Tag = "h2",
  className = "",
}: Props) {
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`eyebrow ${center ? "justify-center" : ""} ${
            dark ? "text-cool-300" : "text-cool-600"
          }`}
        >
          <span className="temp-bar" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={`mt-4 text-3xl leading-[1.1] font-bold sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={`mt-5 text-lg leading-relaxed ${dark ? "text-steel-300" : "text-steel-600"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
