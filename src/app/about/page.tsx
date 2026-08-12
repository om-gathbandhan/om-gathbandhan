import type { Metadata } from "next";
import { Fragment } from "react";

import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PageHeader } from "@/components/ui/PageHeader";
import { ABOUT, MILESTONES } from "@/constants/about";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { buildMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata(PAGE_SEO.about);

const IMAGE_SIZES = "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 592px";

export default function AboutPage() {
  return (
    <Container as="main" className={styles.main}>
      <PageHeader
        eyebrow={ABOUT.eyebrow}
        title={ABOUT.heading}
        titleMaxWidth="20ch"
        className={styles.header}
      />

      <div className={styles.layout}>
        <div>
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}

          <div className={styles.partner}>
            <div className={styles.partnerLabel}>{SITE.partner.role}</div>
            <div className={styles.partnerName}>{SITE.partner.name}</div>
            <address className={styles.partnerAddress}>
              {SITE.address.lines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </address>
          </div>
        </div>

        <div className={styles.media}>
          {ABOUT.images.map((image) => (
            <MediaFrame
              key={image.src}
              src={image.src}
              alt={image.alt}
              ratio="4 / 3"
              sizes={IMAGE_SIZES}
            />
          ))}
        </div>
      </div>

      <section className={styles.milestones}>
        <h2 className={styles.milestonesHeading}>{ABOUT.milestonesHeading}</h2>
        <div className={styles.milestoneGrid}>
          {MILESTONES.map((milestone) => (
            <div key={milestone.year} className={styles.milestone}>
              <div className={styles.milestoneYear}>{milestone.year}</div>
              <p className={styles.milestoneText}>{milestone.text}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
