import { MapPinned, Car, BedDouble, Stamp, LifeBuoy, BadgePercent } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    title: "100% Personalized Itineraries",
    description: "Your trip is designed just for you — no generic routes or rigid schedules.",
    icon: MapPinned,
  },
  {
    title: "Private, Air-Conditioned Transport",
    description: "Airport pickup and drop-off with experienced drivers, for a smooth ride start to finish.",
    icon: Car,
  },
  {
    title: "Exclusive Accommodation Deals",
    description: "Trusted hotels, boutique stays, and villas, booked at rates you won't find on your own.",
    icon: BedDouble,
  },
  {
    title: "Visa & Travel, Handled Together",
    description: "Documentation and air-ticketing guidance alongside itinerary planning — one team, one point of contact.",
    icon: Stamp,
  },
  {
    title: "Competitive Airfare",
    description: "We compare options across carriers to find fares that fit your itinerary.",
    icon: BadgePercent,
  },
  {
    title: "24/7 Support",
    description: "Reachable before, during, and after your trip — by phone, WhatsApp, or inquiry form.",
    icon: LifeBuoy,
  },
];

export function TrustSection() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why choose us"
              title="Travel guidance"
              emphasis="you can rely on."
              description="From first inquiry to the day you fly, our specialists stay involved — no automated booking engine standing between you and a real answer."
            />
          </Reveal>

          <div className="flex flex-col">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 60}>
                <div className="flex items-start gap-5 border-t border-line py-6 first:border-t-0 lg:first:border-t">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-haze text-brand">
                    <reason.icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{reason.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
