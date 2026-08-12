import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site-config";

export function CTASection({
  eyebrow = "Ready when you are",
  heading = "Talk to a travel expert today.",
  description = "No booking engines, no guesswork — just a specialist who answers your questions and finds the right options.",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  return (
    <section className="bg-navy py-24 text-white sm:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {heading}
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="max-w-xl text-base leading-relaxed text-white/70">{description}</p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" size="lg" icon={ArrowRight}>
              Send an Inquiry
            </Button>
            <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="outline-light" size="lg" icon={MessageCircle} iconPosition="left">
              WhatsApp Us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
