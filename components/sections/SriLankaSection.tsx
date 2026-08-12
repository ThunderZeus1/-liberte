import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceCard } from "@/components/cards/ExperienceCard";
import { sriLankaExperiences } from "@/lib/data/sri-lanka-experiences";

export function SriLankaSection() {
  const [beaches, hillCountry, nineArch, wildlife, ancientCities, wellness] =
    sriLankaExperiences;

  return (
    <section id="sri-lanka" className="scroll-mt-24 bg-mist py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Explore Sri Lanka"
              title="One island,"
              emphasis="every kind of journey."
              description="Beyond visa and air-ticketing support, we plan fully personalized Sri Lanka itineraries — for visitors discovering the island for the first time."
            />
          </Reveal>
          <Reveal delay={80}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
            >
              Plan your Sri Lanka trip
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px]">
          <Reveal className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <ExperienceCard
              experience={beaches}
              featured
              className="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-2">
            <ExperienceCard experience={hillCountry} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-1">
            <ExperienceCard experience={nineArch} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </Reveal>
          <Reveal delay={140} className="lg:col-span-1">
            <ExperienceCard experience={wildlife} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </Reveal>
          <Reveal delay={180} className="sm:col-span-2 lg:col-span-2">
            <ExperienceCard experience={ancientCities} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </Reveal>
          <Reveal delay={220} className="sm:col-span-2 lg:col-span-2">
            <ExperienceCard experience={wellness} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
