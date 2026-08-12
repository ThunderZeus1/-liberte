import type { LucideIcon } from "lucide-react";
import {
  Stamp,
  Plane,
  PlaneTakeoff,
  Users,
  Briefcase,
  Palmtree,
  GraduationCap,
  Home,
  Luggage,
  MessageCircle,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "visa-assistance",
    title: "Visa Assistance & Documentation",
    description:
      "Guidance through visa requirements, documentation, and application submission for a wide range of destinations.",
    icon: Stamp,
  },
  {
    slug: "international-air-tickets",
    title: "International Air Tickets",
    description:
      "Fare comparisons and routing assistance across major and regional carriers worldwide.",
    icon: Plane,
  },
  {
    slug: "domestic-air-tickets",
    title: "Domestic Air Tickets",
    description:
      "Straightforward domestic booking assistance for business trips, visits, and short getaways.",
    icon: PlaneTakeoff,
  },
  {
    slug: "group-travel",
    title: "Group Travel",
    description:
      "Coordinated itineraries and fares for group departures, from small parties to large delegations.",
    icon: Users,
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    description:
      "Dedicated support for business travel programs — fares, scheduling, and policy-aligned bookings.",
    icon: Briefcase,
  },
  {
    slug: "holiday-packages",
    title: "Holiday Packages",
    description:
      "Curated leisure itineraries combining flights, stays, and experiences for a seamless trip.",
    icon: Palmtree,
  },
  {
    slug: "student-travel",
    title: "Student Travel",
    description:
      "Fare and documentation support tailored to students travelling for study abroad.",
    icon: GraduationCap,
  },
  {
    slug: "family-travel",
    title: "Family Travel",
    description:
      "Itinerary planning that accounts for the whole family — schedules, seating, and comfort.",
    icon: Home,
  },
  {
    slug: "airport-assistance",
    title: "Airport Assistance",
    description:
      "Support around check-in, transfers, and documentation to keep departure day stress-free.",
    icon: Luggage,
  },
  {
    slug: "travel-consultation",
    title: "Travel Consultation",
    description:
      "One-on-one consultation to plan routes, timing, and documentation before you commit to a trip.",
    icon: MessageCircle,
  },
];
