import type { Metadata } from "next";

import { SITE } from "@/constants/site";
import type { AppRoute } from "@/types";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: AppRoute;
}

/** Builds a consistent per-page `Metadata` object (canonical + Open Graph). */
export function buildMetadata({
  title,
  description,
  path,
}: BuildMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${SITE.name}`,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_IN",
      type: "website",
    },
  };
}
