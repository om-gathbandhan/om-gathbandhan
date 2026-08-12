import { Container } from "@/components/ui/Container";
import { HairlineGrid } from "@/components/ui/HairlineGrid";
import { PILLARS, PILLARS_SECTION } from "@/constants/home";

import styles from "./Pillars.module.css";

export function Pillars() {
  return (
    <Container as="section" className={styles.section}>
      <h2 className={styles.heading}>{PILLARS_SECTION.heading}</h2>
      <HairlineGrid minColumnWidth="250px">
        {PILLARS.map((pillar) => (
          <div key={pillar.no} className={styles.item}>
            <div className={styles.no}>{pillar.no}</div>
            <h3 className={styles.title}>{pillar.title}</h3>
            <p className={styles.body}>{pillar.body}</p>
          </div>
        ))}
      </HairlineGrid>
    </Container>
  );
}
