export function AirlineLogo({ name }: { name: string }) {
  return (
    <div className="flex h-24 items-center justify-center rounded-[var(--radius-md)] border border-line bg-paper px-6 text-center transition-colors duration-300 hover:border-brand/40">
      <span className="font-display text-base font-semibold tracking-wide text-ink-soft transition-colors group-hover:text-ink">
        {name}
      </span>
    </div>
  );
}
