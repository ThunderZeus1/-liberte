import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Hero } from "@/components/sections/Hero";
import { SriLankaSection } from "@/components/sections/SriLankaSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AirlinesSection } from "@/components/sections/AirlinesSection";
import { CTASection } from "@/components/sections/CTASection";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { TravelInfoCard } from "@/components/cards/TravelInfoCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { services } from "@/lib/data/services";
import { destinations } from "@/lib/data/destinations";
import { travelInfoTopics } from "@/lib/data/travel-info";
import { testimonials } from "@/lib/data/testimonials";
import { photos } from "@/lib/data/photos";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SriLankaSection />
      <TrustSection />

      <section className="bg-mist py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="What we help with"
                title="Services built around"
                emphasis="how you actually travel."
              />
            </Reveal>
            <Reveal delay={80}>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
              >
                View all services
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={index * 50}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Popular destinations"
                title="Places our travelers"
                emphasis="keep returning to."
              />
            </Reveal>
            <Reveal delay={80}>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
              >
                View all destinations
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.slice(0, 4).map((destination, index) => (
              <Reveal key={destination.slug} delay={index * 60}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <AirlinesSection />
      <ProcessSection />

      <section className="bg-mist py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-soft-md)]">
            <Image
              src={photos.consultation}
              alt="Travel specialist consulting with a client"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="About us"
                title="A team that treats your trip"
                emphasis="like it's their own."
                description={`${siteConfig.name} was built around one idea: travel planning should feel like a conversation with someone who knows what they're doing, not a form you fill out and hope for the best.`}
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="flex flex-wrap gap-8">
                {siteConfig.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl font-semibold text-brand">{stat.value}</p>
                    <p className="text-sm text-ink-soft">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={160}>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
              >
                More about us
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Travel information"
                title="Good to know before"
                emphasis="you fly."
              />
            </Reveal>
            <Reveal delay={80}>
              <Link
                href="/travel-information"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
              >
                View all guides
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {travelInfoTopics.slice(0, 6).map((topic, index) => (
              <Reveal key={topic.slug} delay={index * 50}>
                <TravelInfoCard topic={topic} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What travelers say"
              title="Real trips,"
              emphasis="real feedback."
              description="Sample content shown while we collect permissioned reviews from real customers."
              align="center"
              className="mx-auto"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name + index} delay={index * 60}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
