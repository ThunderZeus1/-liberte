import Image from "next/image";
import type { SriLankaExperience } from "@/lib/data/sri-lanka-experiences";

export function ExperienceCard({
  experience,
  featured = false,
  className = "",
}: {
  experience: SriLankaExperience;
  featured?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`group relative isolate flex overflow-hidden rounded-[var(--radius-lg)] bg-ink ${className}`}
    >
      <Image
        src={experience.image}
        alt={experience.title}
        fill
        sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/0" />

      <div className="relative mt-auto flex flex-col gap-2 p-5 sm:p-6">
        <h3
          className={`font-display font-semibold text-white ${featured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}
        >
          {experience.title}
        </h3>
        <p
          className={`text-white/75 leading-relaxed ${featured ? "max-w-md text-sm" : "text-xs"} ${featured ? "" : "line-clamp-2"}`}
        >
          {experience.description}
        </p>
        <ul className="mt-1 flex flex-wrap gap-1.5">
          {experience.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-white/90 backdrop-blur-sm"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
