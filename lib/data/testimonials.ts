/**
 * Placeholder testimonials only — do not present as real customer
 * quotes. Replace with genuine, permissioned reviews before launch.
 */
export type Testimonial = {
  name: string;
  tripType: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Nadeesha Perera",
    tripType: "Family Holiday",
    quote:
      "Sample testimonial text — planning our Bali trip was effortless, every detail from flights to hotel transfers was handled smoothly. Replace with a real, permissioned customer quote before launch.",
    rating: 5,
  },
  {
    name: "Rajiv Fernando",
    tripType: "Corporate Travel",
    quote:
      "Sample testimonial text — quick visa turnaround and clear communication made last-minute business travel painless. Replace with a real, permissioned customer quote before launch.",
    rating: 5,
  },
  {
    name: "Ishara Wickramasinghe",
    tripType: "Student Visa & Travel",
    quote:
      "Sample testimonial text — the team guided me through every document for my student visa and I felt supported the whole way. Replace with a real, permissioned customer quote before launch.",
    rating: 5,
  },
];
