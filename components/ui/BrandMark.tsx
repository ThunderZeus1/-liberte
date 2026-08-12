import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Logo } from "@/components/ui/Logo";

/**
 * Full logo lockup (icon + "Liberté" wordmark + descriptor) fixed top-left,
 * floating alongside the tubelight nav — the complete mark, not a trimmed
 * icon-only version, so the brand stays fully recognizable.
 */
export function BrandMark() {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className="fixed left-4 top-4 z-50 flex items-center rounded-[var(--radius-lg)] border border-line bg-paper/80 px-4 py-2.5 backdrop-blur-lg shadow-[var(--shadow-soft-sm)] sm:left-6 sm:top-6"
    >
      <Logo size="sm" />
    </Link>
  );
}
