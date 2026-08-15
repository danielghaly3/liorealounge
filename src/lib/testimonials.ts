/**
 * Client reviews published on liorealounge.ca. Lightly trimmed for length —
 * wording is otherwise unchanged. No testimonials are invented here.
 */
export type Testimonial = {
  quote: string;
  name: string;
  service: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Today I had my laser session with Sharon, and it was such a wonderful experience after some not-so-great ones before. Sharon did not rush at all and explained every step of what she was doing in detail. I felt very comfortable and well taken care of throughout the session. The clinic itself is extremely clean, neat, and beautiful, and every staff member was very polite and welcoming.",
    name: "Spark Creation",
    service: "Laser Treatment",
  },
  {
    quote:
      "Lioréa Lounge truly gives the best service from start to finish. From the shampoo and conditioner to the relaxing head massage, every detail feels luxurious and professional. The way they take care of you makes the whole experience feel calm, refreshing, and special.",
    name: "Jai",
    service: "The Lounge Experience",
  },
  {
    quote:
      "I am absolutely thrilled with my new haircut. I walked out feeling exceptionally happy and completely satisfied with my new look. Mina did a fantastic job — she really listened to what I wanted and made the whole experience so enjoyable.",
    name: "Aaisha",
    service: "Hair & Styling",
  },
];
