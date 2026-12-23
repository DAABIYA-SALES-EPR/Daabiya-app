"use client";

export function BrandMark({
  initial,
  size = "sm",
}: {
  initial: string;
  size?: "sm" | "lg";
}) {
  const dims = size === "lg" ? "h-9 w-9 text-lg shadow-sm" : "h-7 w-7 text-xs";
  return (
    <span className={`coddle-brand-mark shrink-0 ${dims}`}>{initial}</span>
  );
}
