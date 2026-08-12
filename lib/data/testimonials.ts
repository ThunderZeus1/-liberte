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
    name: "Placeholder Traveler",
    tripType: "Family Holiday",
    quote:
      "Sample testimonial text — replace with a real, permissioned customer quote before launch.",
    rating: 5,
  },
  {
    name: "Placeholder Traveler",
    tripType: "Corporate Travel",
    quote:
      "Sample testimonial text — replace with a real, permissioned customer quote before launch.",
    rating: 5,
  },
  {
    name: "Placeholder Traveler",
    tripType: "Student Visa & Travel",
    quote:
      "Sample testimonial text — replace with a real, permissioned customer quote before launch.",
    rating: 5,
  },
];
