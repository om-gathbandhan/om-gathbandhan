import { Container } from "@/components/ui/Container";
import { STATS } from "@/constants/home";

import styles from "./StatsBar.module.css";

export function StatsBar() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        {STATS.map((stat) => (
          <div key={stat.label}>
            <div className={styles.value}>{stat.value}</div>
            <div className={styles.label}>{stat.label}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}
