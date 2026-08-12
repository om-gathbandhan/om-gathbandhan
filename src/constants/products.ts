import { CTA, SITE } from "@/constants/site";
import { unsplashPhoto } from "@/lib/unsplash";
import type { Product } from "@/types";

export const PRODUCTS_PAGE = {
  eyebrow: "Products",
  heading: "All men's wear, one address.",
  intro:
    "Every item below is available ready-made in store, and can also be made to order in the fabric of your choice.",
  fabrics: {
    heading: "Branded fabrics",
    body: "Suiting and shirting from established mills, in cotton, linen, wool blends and festive silks. Buy by the metre, or have it stitched with us.",
    cta: { label: CTA.askAvailability, href: SITE.whatsappUrl },
  },
} as const;

export const PRODUCTS: readonly Product[] = [
  {
    name: "Shirts & Trousers",
    description: "Formal and casual, ready-made or stitched to measure.",
    image: unsplashPhoto("1489987707025-afc232f7ea0f"),
  },
  {
    name: "Ready-made wear",
    description: "Everyday formals off the rack, in all sizes.",
    image: unsplashPhoto("1540221652346-e5dd6b50f3e7"),
  },
  {
    name: "Suits",
    description: "Two and three piece, for office and occasion.",
    image: unsplashPhoto("1598915850252-fb07ad1e6768"),
  },
  {
    name: "Blazers",
    description: "Solid, textured and party blazers.",
    image: unsplashPhoto("1628565931779-4f4f0b4f578a"),
  },
  {
    name: "Sherwani",
    description: "Wedding sherwanis with dupatta and mala options.",
    image: unsplashPhoto("1783188223239-d27dbdd0b95a"),
  },
  {
    name: "Jodhpuri",
    description: "Bandhgala jodhpuri sets for receptions and functions.",
    image: unsplashPhoto("1783188223691-8a233ee51cd8"),
  },
  {
    name: "Kurta-Pyjama",
    description: "Festive and everyday sets in all sizes.",
    image: unsplashPhoto("1783188223126-69e5d0b56f39"),
  },
  {
    name: "Fabrics",
    description: "Branded suiting and shirting, sold by the metre.",
    image: unsplashPhoto("1633655442356-ab2dbc69c772"),
  },
];
