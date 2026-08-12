import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms of use for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-ink">Terms of Use</h1>
        <p className="mt-4 text-sm text-ink-soft">
          Placeholder terms — replace with {siteConfig.name}&apos;s reviewed terms of use before
          launch.
        </p>
        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed text-ink-soft">
          <p>
            This website provides information about {siteConfig.name}&apos;s visa and travel
            services and allows you to submit inquiries. It does not process bookings, payments,
            or ticket issuance — all arrangements are confirmed directly with our team after
            contact.
          </p>
          <p>
            Content on this site, including destination and service descriptions, is provided for
            general guidance and may change without notice.
          </p>
        </div>
      </Container>
    </section>
  );
}
