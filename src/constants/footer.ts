import { SITE } from "@/constants/site";

export const FOOTER = {
  blurb:
    "Men's traditional and formal wear, branded fabrics and made-to-order tailoring. Ahmedabad, since 2004.",
  columns: {
    pages: "Pages",
    visit: "Visit",
    reach: "Reach us",
  },
  reachLinks: [
    { label: `WhatsApp ${SITE.phone.display}`, href: SITE.whatsappUrl },
    { label: SITE.email, href: SITE.emailUrl },
    { label: "Instagram", href: SITE.social[0].href },
  ],
} as const;
