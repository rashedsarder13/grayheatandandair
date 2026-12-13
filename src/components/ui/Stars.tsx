import { Star } from "lucide-react";

export function Stars({
  rating = 5,
  className = "size-4",
  label,
}: {
  rating?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={label ?? `${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`${className} ${
            i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-steel-300 text-steel-300"
          }`}
        />
      ))}
    </span>
  );
}
