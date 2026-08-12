import type { Metadata } from "next";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HairlineGrid } from "@/components/ui/HairlineGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PAGE_SEO } from "@/constants/seo";
import { LOGOS } from "@/constants/site";
import { TAILORING_PAGE, TAILORING_STEPS } from "@/constants/tailoring";
import { buildMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata(PAGE_SEO.tailoring);

export default function TailoringPage() {
  return (
    <main>
      <Container as="section" className={styles.intro}>
        <div className={styles.logos}>
          <Image
            src={LOGOS.decentTailorsMark.src}
            alt={LOGOS.decentTailorsMark.alt}
            width={LOGOS.decentTailorsMark.width}
            height={LOGOS.decentTailorsMark.height}
            className={styles.mark}
            priority
          />
          <Image
            src={LOGOS.decentTailors.src}
            alt={LOGOS.decentTailors.alt}
            width={LOGOS.decentTailors.width}
            height={LOGOS.decentTailors.height}
            className={styles.wordmark}
            priority
          />
        </div>
        <h1 className={styles.heading}>{TAILORING_PAGE.heading}</h1>
        <p className={styles.introText}>{TAILORING_PAGE.intro}</p>
      </Container>

      <Container as="section" className={styles.steps}>
        <h2 className="srOnly">How made-to-order works</h2>
        <HairlineGrid minColumnWidth="220px">
          {TAILORING_STEPS.map((step) => (
            <div key={step.no} className={styles.step}>
              <div className={styles.stepNo}>{step.no}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
            </div>
          ))}
        </HairlineGrid>
      </Container>

      <Container as="section" className={styles.wedding}>
        <MediaFrame
          src={TAILORING_PAGE.wedding.image.src}
          alt={TAILORING_PAGE.wedding.image.alt}
          ratio="3 / 2"
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 596px"
        />
        <div>
          <h2 className={styles.weddingHeading}>
            {TAILORING_PAGE.wedding.heading}
          </h2>
          <p className={styles.weddingBody}>{TAILORING_PAGE.wedding.body}</p>
          <ButtonLink href={TAILORING_PAGE.wedding.cta.href} variant="dark">
            {TAILORING_PAGE.wedding.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
