import type { MetadataRoute } from "next";

import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return Object.values(ROUTES).map((path) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority: path === ROUTES.home ? 1 : 0.8,
  }));
}
