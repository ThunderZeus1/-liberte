import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/lib/data/destinations";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-paper transition-shadow duration-300 hover:shadow-[var(--shadow-soft-md)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.region}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            {destination.region}
          </p>
          <h3 className="font-display text-2xl font-semibold text-white">{destination.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="text-sm leading-relaxed text-ink-soft">{destination.description}</p>
        <ul className="flex flex-wrap gap-2">
          {destination.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink-soft"
            >
              {highlight}
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
        >
          Enquire Now
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
