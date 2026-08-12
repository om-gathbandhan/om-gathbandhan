import type { ImageAsset, SocialLink } from "@/types";

const WHATSAPP_NUMBER_E164 = "918906979797";
const EMAIL = "om_gathbandhan@yahoo.co.in";

/**
 * Company-wide facts: identity, contact details, address and social profiles.
 * Everything the site says about the business lives here.
 */
export const SITE = {
  name: "Om Gathbandhan",
  legalName: "Om Gathbandhan",
  /** Rendered beside the logo in the header, one line per entry. */
  lockupLines: ["Mens", "Traditional"],
  establishedYear: 2004,
  /** Update when the domain goes live — used for canonical URLs and sitemap. */
  url: "https://omgathbandhan.com",
  description:
    "Om Gathbandhan brings together branded fabrics, ready-made menswear and complete made-to-order tailoring under one roof in Thaltej, Ahmedabad.",

  phone: {
    display: "8906 97 97 97",
    e164: `+${WHATSAPP_NUMBER_E164}`,
    tel: `tel:+${WHATSAPP_NUMBER_E164}`,
  },
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER_E164}`,
  email: EMAIL,
  emailUrl: `mailto:${EMAIL}`,

  address: {
    lines: [
      "12, Aditya Complex, S.A.L Hospital Road,",
      "Surdhara Circle, Thaltej, Ahmedabad",
    ],
    /** Slightly different line breaks are used in the footer column. */
    footerLines: [
      "12, Aditya Complex,",
      "S.A.L Hospital Road, Surdhara Circle,",
      "Thaltej, Ahmedabad",
    ],
    street: "12, Aditya Complex, S.A.L Hospital Road, Surdhara Circle",
    locality: "Thaltej, Ahmedabad",
    region: "Gujarat",
    country: "IN",
  },

  hours: "Store hours: Monday to Saturday, 10:00 to 21:00. Sunday by appointment.",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Surdhara%20Circle%2C%20Thaltej%2C%20Ahmedabad&z=15&output=embed",
  mapTitle: "Map to Om Gathbandhan",

  partner: {
    role: "Partner",
    name: "Jitendra G. Rodge",
  },

  social: [
    {
      label: "Instagram · omgathbandhan2004",
      href: "https://instagram.com/omgathbandhan2004",
    },
    {
      label: "Facebook · Om Gathbandhan / Decent Tailor",
      href: "https://facebook.com/",
    },
  ] satisfies SocialLink[],

  copyright: "© 2026 Om Gathbandhan · Tailoring by Decent Tailors",
} as const;

/** Rotating strip above the header. */
export const ANNOUNCEMENT_ITEMS = [
  "Established 2004 · Ahmedabad",
  "Ready-made · Fabrics · Made to Order",
] as const;

/** Global call-to-action labels reused across pages. */
export const CTA = {
  enquire: "Enquire",
  whatsapp: "WhatsApp us",
  askAvailability: "Ask for availability",
  bookMeasurement: "Book a measurement",
} as const;

/**
 * Brand marks shipped in `public/logos`. Intrinsic dimensions are recorded so
 * `next/image` can reserve space and avoid layout shift.
 */
export const LOGOS = {
  omGathbandhan: {
    src: "/logos/om-gathbandhan.png",
    alt: "Om Gathbandhan",
    width: 781,
    height: 177,
  },
  decentTailors: {
    src: "/logos/decent-tailors.png",
    alt: "Decent Tailors",
    width: 666,
    height: 318,
  },
  decentTailorsMark: {
    src: "/logos/decent-tailors-mark.png",
    alt: "",
    width: 518,
    height: 747,
  },
} as const satisfies Record<string, ImageAsset>;
