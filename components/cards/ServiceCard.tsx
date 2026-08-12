import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <div className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[var(--shadow-soft-md)]">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-haze text-brand">
        <Icon size={22} aria-hidden="true" />
      </span>
      <h3 className="font-display text-lg font-semibold text-ink">{service.title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-ink-soft">{service.description}</p>
      <Link
        href="/contact"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
      >
        Contact Us
        <ArrowUpRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
