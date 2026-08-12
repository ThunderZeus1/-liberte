import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { destinations } from "@/lib/data/destinations";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Destinations",
  description: `Popular destinations ${siteConfig.name} helps travelers reach, with visa and air-ticketing assistance for each.`,
};

export default function DestinationsPage() {
  return (
    <>
      <section className="bg-paper pb-20 pt-20 sm:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Popular destinations"
              title="Where our travelers"
              emphasis="are headed."
              description="A starting point, not a limit — reach out even if your destination isn't listed here."
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist pb-24 sm:pb-32">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination, index) => (
              <Reveal key={destination.slug} delay={index * 50}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Have a destination in mind?"
        description="Tell us where you're going and we'll help you compare routes and requirements."
      />
    </>
  );
}
