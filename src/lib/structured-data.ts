import { SITE } from "@/constants/site";

/**
 * schema.org LocalBusiness payload — helps the shop surface correctly in
 * search results and map listings.
 */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone.e164,
  email: SITE.email,
  foundingDate: "2004-04-24",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "21:00",
    },
  ],
  sameAs: SITE.social.map((item) => item.href),
} as const;
