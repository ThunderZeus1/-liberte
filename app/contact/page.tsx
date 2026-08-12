import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCard } from "@/components/cards/ContactCard";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Talk to a travel expert at ${siteConfig.name} by phone, WhatsApp, email, or inquiry form.`,
};

export default function ContactPage() {
  const hoursValue = siteConfig.hours.map((h) => `${h.days}: ${h.time}`).join(" · ");

  return (
    <>
      <section className="bg-paper pb-16 pt-20 sm:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Talk to a travel expert"
              title="We're easy to"
              emphasis="reach — pick what works."
              description="Call, message us on WhatsApp, or send an inquiry below. A specialist reviews every request personally."
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delay={0}>
              <ContactCard icon={Phone} label="Call Us" value={siteConfig.phoneDisplay} href={siteConfig.phoneHref} />
            </Reveal>
            <Reveal delay={50}>
              <ContactCard icon={MessageCircle} label="WhatsApp" value="Chat with us" href={whatsappLink()} />
            </Reveal>
            <Reveal delay={100}>
              <ContactCard icon={Mail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            </Reveal>
            <Reveal delay={150}>
              <ContactCard
                icon={MapPin}
                label="Office"
                value={`${siteConfig.address.line1}, ${siteConfig.address.line2}`}
              />
            </Reveal>
          </div>

          <Reveal delay={200} className="mt-5">
            <div className="flex items-start gap-4 rounded-[var(--radius-lg)] border border-line bg-mist/60 p-6">
              <Clock size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  Opening Hours
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{hoursValue}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper pb-24 pt-4 sm:pb-32">
        <Container>
          <Reveal>
            <InquiryForm
              variant="full"
              eyebrow="Send an inquiry"
              heading="Tell us about your trip."
              description="The more detail you share, the faster we can help."
              ctaLabel="Send Inquiry"
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
