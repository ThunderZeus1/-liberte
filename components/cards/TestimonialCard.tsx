import { Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Testimonial } from "@/lib/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex h-full flex-col gap-5 rounded-[var(--radius-lg)] border border-line bg-paper p-7">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-brand">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ))}
        </div>
        <Badge>Sample</Badge>
      </div>
      <p className="flex-1 font-display text-lg italic leading-relaxed text-ink">
        “{testimonial.quote}”
      </p>
      <div>
        <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
        <p className="text-xs text-ink-soft">{testimonial.tripType}</p>
      </div>
    </div>
  );
}
