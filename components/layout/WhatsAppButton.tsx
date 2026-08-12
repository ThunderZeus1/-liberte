import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hi ${siteConfig.name}, I'd like to ask about a trip.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-paper shadow-[var(--shadow-soft-lg)] transition-transform hover:scale-105 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
