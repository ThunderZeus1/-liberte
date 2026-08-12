import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { TravelInfoCard } from "@/components/cards/TravelInfoCard";
import { travelInfoTopics } from "@/lib/data/travel-info";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Travel Information",
  description: `Baggage, visa, airport, and travel document guidance from ${siteConfig.name}.`,
};

export default function TravelInformationPage() {
  return (
    <>
      <section className="bg-paper pb-20 pt-20 sm:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Travel information"
              title="Good to know"
              emphasis="before you fly."
              description="General guidance to help you prepare. For specifics tied to your booking, reach out directly."
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist pb-24 sm:pb-32">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {travelInfoTopics.map((topic, index) => (
              <Reveal key={topic.slug} delay={index * 40}>
                <TravelInfoCard topic={topic} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Have a specific question?"
        description="Message us with your route and travel dates for guidance tailored to your trip."
      />
    </>
  );
}
