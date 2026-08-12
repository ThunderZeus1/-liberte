import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site-config";

/**
 * WhatsApp + "Send an Inquiry" cluster, fixed top-right to mirror BrandMark
 * on the opposite corner. Hidden on mobile — the floating WhatsAppButton
 * and the bottom tubelight nav's Contact item already cover that breakpoint.
 */
export function NavActions() {
  return (
    <div className="fixed right-4 top-4 z-50 hidden items-center gap-3 sm:right-6 sm:top-6 sm:flex">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper/80 text-ink backdrop-blur-lg shadow-[var(--shadow-soft-sm)] transition-colors hover:border-brand hover:text-brand"
      >
        <MessageCircle size={18} aria-hidden="true" />
      </a>
      <Button href="/contact" size="md" className="shadow-[var(--shadow-soft-sm)]">
        Send an Inquiry
      </Button>
    </div>
  );
}
