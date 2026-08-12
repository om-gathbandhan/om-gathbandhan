import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import type { AppRoute } from "@/types";

interface PageSeo {
  title: string;
  description: string;
  path: AppRoute;
}

/** Per-page titles and descriptions, consumed by each route's `metadata` export. */
export const PAGE_SEO = {
  home: {
    title: "Men's Traditional & Formal Wear in Ahmedabad",
    description: SITE.description,
    path: ROUTES.home,
  },
  about: {
    title: "About Us",
    description:
      "A menswear house built on fit and trust — Om Gathbandhan has dressed Ahmedabad for weddings, festivals and work since 2004.",
    path: ROUTES.about,
  },
  products: {
    title: "Products",
    description:
      "Suits, blazers, sherwanis, jodhpuris, kurta-pyjama, shirts, trousers and branded fabrics — ready-made in store or made to order.",
    path: ROUTES.products,
  },
  tailoring: {
    title: "Custom Tailoring",
    description:
      "Made to order by Decent Tailors, our own tailoring unit: choose the fabric, get measured, trial fitting and delivery.",
    path: ROUTES.tailoring,
  },
  gallery: {
    title: "Gallery",
    description:
      "The shop, the stock and the finished work at Om Gathbandhan, Thaltej, Ahmedabad.",
    path: ROUTES.gallery,
  },
  contact: {
    title: "Contact",
    description: `Visit us at ${SITE.address.street}, ${SITE.address.locality}, or send an enquiry on WhatsApp ${SITE.phone.display}.`,
    path: ROUTES.contact,
  },
} as const satisfies Record<string, PageSeo>;
