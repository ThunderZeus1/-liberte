import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { photos } from "@/lib/data/photos";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — ${siteConfig.descriptor.toLowerCase()} built around personal, specialist-led assistance.`,
};

const values = [
  {
    title: "People first",
    description: "Every inquiry reaches a specialist, not an automated queue.",
  },
  {
    title: "Clear guidance",
    description: "We explain the options plainly, including trade-offs, before you decide.",
  },
  {
    title: "Follow-through",
    description: "We stay reachable through documentation, booking, and the trip itself.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-paper pb-20 pt-20 sm:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="About us"
              title="Travel planning,"
              emphasis="handled by people."
              description={siteConfig.description}
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist pb-24 sm:pb-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-soft-md)] lg:order-2">
            <Image
              src={photos.consultation}
              alt="Travel specialist assisting a client"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </Reveal>

          <div className="flex flex-col gap-6 lg:order-1">
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Built on the idea that travel advice should come from a person.
            </h2>
            <p className="text-base leading-relaxed text-ink-soft">
              {siteConfig.name} exists to make air-ticketing and visa processes less confusing —
              comparing routes and fares, explaining documentation requirements, and staying
              involved from the first inquiry through the day you travel. We don&apos;t operate a
              booking engine; every request is reviewed by a specialist.
            </p>
            <div className="flex flex-wrap gap-8 pt-2">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-brand">{stat.value}</p>
                  <p className="text-sm text-ink-soft">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we value"
              title="A few things"
              emphasis="we don't compromise on."
              align="center"
              className="mx-auto"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-line bg-paper p-7">
                  <h3 className="font-display text-lg font-semibold text-ink">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
