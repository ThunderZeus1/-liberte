import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Visa assistance, air-ticketing, and travel planning services from ${siteConfig.name}.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-paper pb-20 pt-20 sm:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Our services"
              title="Everything you need,"
              emphasis="handled in one place."
              description="From visa documentation to fare comparisons and itinerary planning — our specialists cover the full trip, not just the ticket."
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist pb-24 sm:pb-32">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 40}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Not sure which service fits your trip?"
        description="Send us a quick inquiry and a specialist will point you in the right direction."
      />
    </>
  );
}
