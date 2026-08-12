import { photos } from "@/lib/data/photos";

export type SriLankaExperience = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
};

/** Sourced from libertevst.com — the destinations and experiences the
 * company curates itineraries around for visitors exploring Sri Lanka. */
export const sriLankaExperiences: SriLankaExperience[] = [
  {
    slug: "beaches-coast",
    title: "Beaches & Coast",
    description:
      "Whale watching out of Mirissa, world-class breaks in Arugam Bay, and coral reefs off Hikkaduwa — palm-fringed shores for every pace of traveler.",
    tags: ["Mirissa", "Arugam Bay", "Hikkaduwa"],
    image: photos.beaches,
  },
  {
    slug: "hill-country",
    title: "Hill Country & Tea Trails",
    description:
      "Rolling tea plantations, misty valleys, and cool mountain air across Sri Lanka's central highlands.",
    tags: ["Ella", "Nuwara Eliya", "Tea estates"],
    image: photos.hillCountry,
  },
  {
    slug: "nine-arch-bridge",
    title: "Kandy–Ella Scenic Rail",
    description:
      "One of the world's great train journeys — carriages threading through tea country to the iconic Nine Arch Bridge in Ella.",
    tags: ["Nine Arch Bridge", "Scenic rail"],
    image: photos.nineArchBridge,
  },
  {
    slug: "wildlife-safaris",
    title: "Wildlife Safaris",
    description:
      "Leopard safaris in Yala, elephant sightings in their natural habitat, and bird-watching across protected wetland reserves.",
    tags: ["Yala", "Leopards", "Elephants"],
    image: photos.wildlife,
  },
  {
    slug: "ancient-cities-culture",
    title: "Ancient Cities & Culture",
    description:
      "UNESCO World Heritage sites including Sigiriya Rock Fortress, the sacred city of Anuradhapura, the Temple of the Tooth in Kandy, and the ramparts of Galle Fort.",
    tags: ["Sigiriya", "Anuradhapura", "Kandy", "Galle"],
    image: photos.ancientCities,
  },
  {
    slug: "wellness-ayurveda",
    title: "Wellness & Ayurveda",
    description:
      "Traditional Ayurvedic treatments, yoga retreats, and spa experiences set in serene coastal and hill-country locations.",
    tags: ["Ayurveda", "Yoga retreats", "Spa"],
    image: photos.wellness,
  },
];
