/**
 * Single source of truth for brand + contact details.
 * Verified against libertevst.com (name, phone, email, address, hours).
 * Socials and headline stats are still unconfirmed — keep as neutral
 * placeholders until the client supplies real handles/figures. Nothing
 * else in the codebase should hardcode a name, number, or address.
 */
export const siteConfig = {
  name: "Liberté",
  shortName: "Liberté",
  descriptor: "Visa Services and Travels",
  tagline: "Discover Sri Lanka, Perfectly Planned.",
  description:
    "Liberté Visa Services and Travels plans journeys both ways — visa assistance and air-ticketing for travelers heading abroad, and fully personalized Sri Lanka itineraries for visitors discovering the island. One team, from first inquiry to touchdown.",
  url: "https://www.liberte-travels.example",

  phoneDisplay: "+94 113 360 3331",
  phoneHref: "tel:+941133603331",
  whatsappNumber: "941133603331", // digits only, no "+", used in wa.me links
  email: "info@libertevst.com",

  address: {
    line1: "No. 107 C, Buthgamuwa Road, Kalapaluwawa",
    line2: "Rajagiriya, Sri Lanka",
  },

  hours: [{ days: "Every day", time: "8:00 AM – 11:00 PM" }],

  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
  },

  // Placeholder figures — do not present as real until confirmed.
  stats: [
    { value: "12+", label: "Years of Travel Expertise" },
    { value: "35+", label: "Destinations Covered" },
    { value: "5000+", label: "Travelers Assisted" },
  ],
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
