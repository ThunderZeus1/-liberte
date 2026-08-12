import type { LucideIcon } from "lucide-react";
import { Luggage, Stamp, Building2, FileText, Compass, ShieldCheck, Globe2 } from "lucide-react";

export type TravelInfoTopic = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const travelInfoTopics: TravelInfoTopic[] = [
  {
    slug: "baggage-information",
    title: "Baggage Information",
    description: "Weight limits, carry-on rules, and excess baggage guidance by airline.",
    icon: Luggage,
  },
  {
    slug: "visa-information",
    title: "Visa Information",
    description: "Requirements and documentation guidance for common destinations.",
    icon: Stamp,
  },
  {
    slug: "airport-information",
    title: "Airport Information",
    description: "Check-in windows, transfers, and what to expect on departure day.",
    icon: Building2,
  },
  {
    slug: "travel-documents",
    title: "Travel Documents",
    description: "Passport validity, supporting paperwork, and what to carry.",
    icon: FileText,
  },
  {
    slug: "travel-tips",
    title: "Travel Tips",
    description: "Practical guidance for smoother departures and connections.",
    icon: Compass,
  },
  {
    slug: "airline-policies",
    title: "Airline Policies",
    description: "Change, cancellation, and fare-rule basics to know before you book.",
    icon: ShieldCheck,
  },
  {
    slug: "international-travel-advice",
    title: "International Travel Advice",
    description: "General guidance for first-time and frequent international travelers.",
    icon: Globe2,
  },
];
