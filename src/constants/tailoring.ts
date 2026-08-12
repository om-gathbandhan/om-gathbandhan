import { CTA, SITE } from "@/constants/site";
import { unsplashPhoto } from "@/lib/unsplash";
import type { ProcessStep } from "@/types";

export const TAILORING_PAGE = {
  heading: "Made to order, by Decent Tailors.",
  intro:
    "Our sister concern handles all customised tailoring for Om Gathbandhan. Suits, sherwanis, jodhpuris, blazers, kurta-pyjama, shirts and trousers, cut for you from the fabric you pick.",
  wedding: {
    heading: "Wedding orders",
    body: "For weddings we take the full family order together, so colours and finishes match across the groom, father, brothers and friends. Book four to six weeks ahead of the date.",
    cta: { label: CTA.bookMeasurement, href: SITE.whatsappUrl },
    image: {
      src: unsplashPhoto("1536867520774-5b4f2628a69b", 1400),
      alt: "Measuring tape and shears",
    },
  },
} as const;

export const TAILORING_STEPS: readonly ProcessStep[] = [
  {
    no: "1",
    title: "Choose the fabric",
    body: "Pick from our branded suiting, shirting and festive fabrics, or bring your own.",
  },
  {
    no: "2",
    title: "Measurements",
    body: "Taken in store, noted against your name for every future order.",
  },
  {
    no: "3",
    title: "Cutting & stitching",
    body: "Cut and stitched by Decent Tailors, our own unit, not sent outside.",
  },
  {
    no: "4",
    title: "Trial & delivery",
    body: "A trial fitting, final alterations, then collection from the store.",
  },
];
