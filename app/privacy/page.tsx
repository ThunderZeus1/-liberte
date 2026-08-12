import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-ink">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink-soft">
          Placeholder policy — replace with {siteConfig.name}&apos;s reviewed privacy policy
          before launch, covering what inquiry-form data is collected, how it is used, and how
          long it is retained.
        </p>
        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed text-ink-soft">
          <p>
            We collect the information you submit through our inquiry form and contact channels
            (name, phone/WhatsApp number, email, and trip details) solely to respond to your
            travel and visa inquiries. We do not sell this information to third parties.
          </p>
          <p>
            Contact {siteConfig.email} with any questions about how your information is handled.
          </p>
        </div>
      </Container>
    </section>
  );
}
