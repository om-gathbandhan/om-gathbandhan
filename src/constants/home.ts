import { ROUTES } from "@/constants/routes";
import { unsplashPhoto } from "@/lib/unsplash";
import type { Pillar, Product, Stat } from "@/types";

export const HERO = {
  eyebrow: "22 Years of Menswear",
  /** Rendered as separate lines to preserve the design's line break. */
  headingLines: ["Dressed for every", "occasion, since 2004."],
  body: "Om Gathbandhan brings together branded fabrics, ready-made menswear and complete made-to-order tailoring under one roof in Thaltej, Ahmedabad. Suits, sherwanis, jodhpuris, kurta-pyjama, shirts and trousers, finished to fit.",
  primaryCta: { label: "View the range", href: ROUTES.products },
  secondaryCta: { label: "Custom tailoring", href: ROUTES.tailoring },
  image: {
    src: unsplashPhoto("1783188223239-d27dbdd0b95a", 1200),
    alt: "Cream sherwani on display",
  },
} as const;

export const STATS: readonly Stat[] = [
  { value: "2004", label: "Established" },
  { value: "22", label: "Years of service" },
  { value: "850+", label: "Customers served" },
  { value: "2", label: "Houses, one roof" },
];

export const FEATURED_SECTION = {
  heading: "What we make",
  link: { label: "All products →", href: ROUTES.products },
} as const;

export const FEATURED_PRODUCTS: readonly Product[] = [
  {
    name: "Suits & Blazers",
    description: "Formal two and three piece, single and double breasted.",
    image: unsplashPhoto("1598808503746-f34c53b9323e"),
  },
  {
    name: "Sherwani & Jodhpuri",
    description: "Wedding and festive wear, with matching accessories.",
    image: unsplashPhoto("1783188223691-8a233ee51cd8"),
  },
  {
    name: "Kurta-Pyjama",
    description: "Cotton, silk and blended sets for every function.",
    image: unsplashPhoto("1783188223126-69e5d0b56f39"),
  },
  {
    name: "Branded Fabrics",
    description: "Suiting and shirting by the metre, ready to stitch.",
    image: unsplashPhoto("1718184021018-d2158af6b321"),
  },
];

export const TAILORING_HOUSE = {
  heading: "Our tailoring house",
  body: "Decent Tailors is our own tailoring unit. Every metre of fabric bought at Om Gathbandhan can be cut, stitched and finished here, to your measurements. One team, from cloth to fitting.",
  cta: { label: "How it works", href: ROUTES.tailoring },
  image: {
    src: unsplashPhoto("1497997092403-f091fcf5b6c4", 1000),
    alt: "Stitching in progress",
  },
} as const;

export const PILLARS_SECTION = {
  heading: "Why our customers return",
} as const;

export const PILLARS: readonly Pillar[] = [
  {
    no: "01",
    title: "Everything in one shop",
    body: "Fabric, ready-made and tailoring together. No running between three shops for one outfit.",
  },
  {
    no: "02",
    title: "Fit first",
    body: "Measurements taken in person, with a trial fitting before final delivery on made-to-order work.",
  },
  {
    no: "03",
    title: "Known faces",
    body: "Families who came for a wedding in 2004 come back for the next generation.",
  },
];
