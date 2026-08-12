import type { Metadata } from "next";

import { FeaturedProducts } from "@/components/sections/home/FeaturedProducts";
import { Hero } from "@/components/sections/home/Hero";
import { Pillars } from "@/components/sections/home/Pillars";
import { StatsBar } from "@/components/sections/home/StatsBar";
import { TailoringHouse } from "@/components/sections/home/TailoringHouse";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata(PAGE_SEO.home),
  title: `${SITE.name} · ${PAGE_SEO.home.title}`,
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StatsBar />
      <FeaturedProducts />
      <TailoringHouse />
      <Pillars />
    </main>
  );
}
