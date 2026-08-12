/**
 * Single source of truth for every first-party path on the site.
 * Declared `as const` so the values stay literal types and remain
 * compatible with Next.js typed routes.
 */
export const ROUTES = {
  home: "/",
  about: "/about",
  products: "/products",
  tailoring: "/tailoring",
  gallery: "/gallery",
  contact: "/contact",
} as const;
