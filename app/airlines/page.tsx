import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { AirlineLogo } from "@/components/AirlineLogo";
import { airlines } from "@/lib/data/airlines";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Airlines",
  description: `Airlines ${siteConfig.name} assists customers with when comparing routes and fares.`,
};

export default function AirlinesPage() {
  return (
    <>
      <section className="bg-paper pb-20 pt-20 sm:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Airlines we assist customers with"
              title="Compare across"
              emphasis="the carriers that matter."
              description="We're not affiliated with the airlines below — we help you compare fares and routing across them. Confirm partnership details before implying an official relationship."
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper pb-24 sm:pb-32">
        <Container>
          <Reveal>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {airlines.map((airline) => (
                <AirlineLogo key={airline} name={airline} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        heading="Comparing fares across airlines?"
        description="Send us your route and dates — we'll help you weigh the options."
      />
    </>
  );
}
