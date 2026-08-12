import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "haze",
}: {
  children: ReactNode;
  tone?: "haze" | "outline";
}) {
  const toneClass =
    tone === "haze"
      ? "bg-haze text-brand"
      : "border border-white/30 text-white";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${toneClass}`}
    >
      {children}
    </span>
  );
}
