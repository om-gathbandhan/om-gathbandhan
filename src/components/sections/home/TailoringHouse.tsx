import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { TAILORING_HOUSE } from "@/constants/home";
import { LOGOS } from "@/constants/site";

import styles from "./TailoringHouse.module.css";

export function TailoringHouse() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div>
          <div className={styles.plate}>
            <Image
              src={LOGOS.decentTailors.src}
              alt={LOGOS.decentTailors.alt}
              width={LOGOS.decentTailors.width}
              height={LOGOS.decentTailors.height}
              className={styles.logo}
            />
          </div>
          <h2 className={styles.heading}>{TAILORING_HOUSE.heading}</h2>
          <p className={styles.body}>{TAILORING_HOUSE.body}</p>
          <ButtonLink href={TAILORING_HOUSE.cta.href} variant="outlineLight">
            {TAILORING_HOUSE.cta.label}
          </ButtonLink>
        </div>

        <MediaFrame
          src={TAILORING_HOUSE.image.src}
          alt={TAILORING_HOUSE.image.alt}
          ratio="1 / 1"
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 592px"
          inverse
        />
      </Container>
    </section>
  );
}
