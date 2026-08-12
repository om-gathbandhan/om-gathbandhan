import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PageHeader } from "@/components/ui/PageHeader";
import { GALLERY_ITEMS, GALLERY_PAGE } from "@/constants/gallery";
import { PAGE_SEO } from "@/constants/seo";
import { buildMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata(PAGE_SEO.gallery);

export default function GalleryPage() {
  return (
    <Container as="main" className={styles.main}>
      <PageHeader
        eyebrow={GALLERY_PAGE.eyebrow}
        title={GALLERY_PAGE.heading}
        intro={GALLERY_PAGE.intro}
        introMaxWidth="56ch"
        className={styles.header}
      />

      <div className={styles.grid}>
        {GALLERY_ITEMS.map((item) => (
          <MediaFrame
            key={item.caption}
            src={item.image}
            alt={item.caption}
            ratio="4 / 3"
            sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 400px"
          />
        ))}
      </div>
    </Container>
  );
}
