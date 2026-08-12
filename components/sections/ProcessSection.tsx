import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Tell us where you're going",
    description:
      "Share your destination, dates, and travelers through the inquiry form, WhatsApp, or a call.",
  },
  {
    number: "02",
    title: "We find the best options",
    description:
      "A travel specialist reviews fares and routes, then follows up with tailored recommendations.",
  },
  {
    number: "03",
    title: "Travel with confidence",
    description:
      "We stay involved through documentation and booking assistance — and remain reachable after.",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="A simple, guided"
            emphasis="process — not a checkout."
            description="We don't auto-book flights. Every inquiry is reviewed and handled by a person on our team."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 100}>
              <div className="relative flex flex-col gap-3 border-t border-ink/15 pt-6">
                <span className="font-display text-4xl font-light italic text-brand">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
