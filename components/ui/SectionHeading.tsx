type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  emphasis?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  /** Use "h1" when this is the page's primary heading (one per page). */
  as?: "h1" | "h2";
  className?: string;
};

/**
 * title = the light-weight editorial word(s); emphasis = the heavy/black
 * word(s) that follow on the next line. Mirrors the two-weight headline
 * device used across the site without hardcoding it per-section.
 */
export function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  align = "left",
  tone = "dark",
  as: HeadingTag = "h2",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const bodyTone = tone === "dark" ? "text-ink-soft" : "text-white/75";
  const eyebrowTone = tone === "dark" ? "text-brand" : "text-white";

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className={`text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowTone}`}>
          {eyebrow}
        </span>
      )}
      <HeadingTag className="font-display text-4xl leading-[1.08] sm:text-5xl">
        <span className="font-light italic">{title}</span>
        {emphasis && (
          <>
            <br />
            <span className="font-black not-italic">{emphasis}</span>
          </>
        )}
      </HeadingTag>
      {description && <p className={`text-base leading-relaxed ${bodyTone}`}>{description}</p>}
    </div>
  );
}
