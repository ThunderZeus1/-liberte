export type Destination = {
  slug: string;
  name: string;
  region: string;
  description: string;
  highlights: string[];
  image: string;
};

export const destinations: Destination[] = [
  {
    slug: "dubai",
    name: "Dubai",
    region: "United Arab Emirates",
    description:
      "A city built on ambition — soaring skylines, desert escapes, and a stopover culture unlike anywhere else.",
    highlights: ["Burj Khalifa & Downtown", "Desert safaris", "Luxury shopping"],
    image: "/images/destinations/dubai.jpg",
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "Southeast Asia",
    description:
      "Precision, greenery, and world-class cuisine — a compact city that rewards curiosity.",
    highlights: ["Marina Bay", "Hawker food culture", "Gardens by the Bay"],
    image: "/images/destinations/singapore.jpg",
  },
  {
    slug: "london",
    name: "London",
    region: "United Kingdom",
    description:
      "Centuries of history set against a city that never stops reinventing itself.",
    highlights: ["Historic landmarks", "West End theatre", "Museums & galleries"],
    image: "/images/destinations/london.jpg",
  },
  {
    slug: "paris",
    name: "Paris",
    region: "France",
    description:
      "Effortless elegance — café culture, riverside walks, and landmark architecture at every turn.",
    highlights: ["Eiffel Tower & Seine", "Art & fashion", "Café culture"],
    image: "/images/destinations/paris.jpg",
  },
  {
    slug: "bangkok",
    name: "Bangkok",
    region: "Thailand",
    description:
      "Ornate temples, riverside markets, and a food scene that draws travelers back again and again.",
    highlights: ["Grand Palace & temples", "Street food", "River markets"],
    image: "/images/destinations/bangkok.jpg",
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    region: "Japan",
    description:
      "Where tradition and hyper-modern design sit side by side, block by block.",
    highlights: ["Shibuya & Shinjuku", "Traditional districts", "Culinary depth"],
    image: "/images/destinations/tokyo.jpg",
  },
  {
    slug: "malaysia",
    name: "Kuala Lumpur",
    region: "Malaysia",
    description:
      "Twin towers, rainforest edges, and a genuinely multicultural food and culture scene.",
    highlights: ["Petronas Towers", "Batu Caves", "Diverse cuisine"],
    image: "/images/destinations/malaysia.jpg",
  },
  {
    slug: "australia",
    name: "Sydney",
    region: "Australia",
    description:
      "Harbourside icons, coastal walks, and an easy, outdoor pace of life.",
    highlights: ["Opera House & Harbour", "Coastal walks", "Beach culture"],
    image: "/images/destinations/australia.jpg",
  },
];
