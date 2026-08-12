import Image from "next/image";
import { ArrowRight, MessageCircle, PlaneTakeoff } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { photos } from "@/lib/data/photos";

export function Hero() {
  return (
    <section className="relative -mt-16 overflow-hidden bg-ink sm:-mt-24">
      <div className="absolute inset-0">
        <Image
          src={photos.heroSriLanka}
          alt="Aerial view of Sri Lanka's palm-lined coastline"
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/25 to-transparent" />
      </div>

      <Container className="relative flex min-h-[100svh] flex-col justify-end gap-12 pb-24 pt-36 sm:min-h-[88vh] sm:pb-28 sm:pt-44 lg:pb-32">
        <div className="flex max-w-2xl flex-col gap-7">
          <Reveal>
            <span className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-md">
              <PlaneTakeoff size={14} className="shrink-0" aria-hidden="true" />
              {siteConfig.descriptor}
              <span className="hidden sm:inline">· Sri Lanka</span>
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display text-5xl leading-[1.05] text-white sm:text-7xl lg:text-[5.25rem]">
              <span className="font-light italic">Discover Sri Lanka,</span>
              <br />
              <span className="font-black not-italic">Perfectly Planned.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              {siteConfig.description}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/contact" size="lg" icon={ArrowRight}>
                Plan Your Trip
              </Button>
              <Button href="#sri-lanka" variant="outline-light" size="lg">
                Explore Sri Lanka
              </Button>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white/80"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </Container>

      <div className="relative z-10 mt-[-6.5rem] sm:mt-[-7.5rem]">
        <Container>
          <Reveal delay={320}>
            <InquiryForm
              variant="compact"
              eyebrow="Planning your next journey?"
              heading="Get personalized travel assistance."
              description="Tell us a little about your trip — our specialists take it from there."
              ctaLabel="Request Assistance"
            />
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
