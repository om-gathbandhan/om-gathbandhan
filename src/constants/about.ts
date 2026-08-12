import { unsplashPhoto } from "@/lib/unsplash";
import type { Milestone } from "@/types";

export const ABOUT = {
  eyebrow: "About us",
  heading: "A menswear house built on fit and trust.",
  paragraphs: [
    "Om Gathbandhan opened on 24 April 2004 in Ahmedabad, with a simple idea: keep good fabric, good ready-made clothing and honest tailoring in the same shop, so a customer never has to run between three places for one outfit.",
    "Twenty-two years later we have served more than 850 customers and their families, dressing them for weddings, festivals, interviews and everyday work. We stock branded fabrics and all men's wear items, and we make to order through our own tailoring unit, Decent Tailors.",
    "The shop is run personally by its partner, who still takes measurements himself for most wedding orders.",
  ],
  images: [
    {
      src: unsplashPhoto("1633655442432-620aa55d7ac1", 1200),
      alt: "Garments on the rack in store",
    },
    {
      src: unsplashPhoto("1718184021018-d2158af6b321", 1200),
      alt: "Cutting fabric",
    },
  ],
  milestonesHeading: "Milestones",
} as const;

export const MILESTONES: readonly Milestone[] = [
  { year: "2004", text: "Om Gathbandhan opens on 24 April in Thaltej, Ahmedabad." },
  { year: "2010", text: "Branded fabric range expanded to full suiting and shirting." },
  { year: "2016", text: "Decent Tailors joins as the in-house made-to-order unit." },
  { year: "2026", text: "Twenty-two years, and more than 850 customers served." },
];
