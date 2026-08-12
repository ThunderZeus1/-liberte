import type { TravelInfoTopic } from "@/lib/data/travel-info";

export function TravelInfoCard({ topic }: { topic: TravelInfoTopic }) {
  const Icon = topic.icon;

  return (
    <div className="flex items-start gap-4 rounded-[var(--radius-lg)] border border-line bg-paper p-6 transition-colors duration-300 hover:border-brand/40">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-brand">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-display text-base font-semibold text-ink">{topic.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{topic.description}</p>
      </div>
    </div>
  );
}
