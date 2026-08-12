import { Fragment } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { HERO } from "@/constants/home";

import styles from "./Hero.module.css";

export function Hero() {
  return (
    <Container as="section" className={styles.section}>
      <div>
        <p className={styles.eyebrow}>{HERO.eyebrow}</p>
        <h1 className={styles.title}>
          {HERO.headingLines.map((line, index) => (
            <Fragment key={line}>
              {index > 0 ? <br /> : null}
              {line}
            </Fragment>
          ))}
        </h1>
        <p className={styles.body}>{HERO.body}</p>
        <div className={styles.actions}>
          <ButtonLink href={HERO.primaryCta.href} variant="dark">
            {HERO.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={HERO.secondaryCta.href} variant="outline">
            {HERO.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>

      <MediaFrame
        src={HERO.image.src}
        alt={HERO.image.alt}
        ratio="4 / 5"
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 592px"
        priority
      />
    </Container>
  );
}
