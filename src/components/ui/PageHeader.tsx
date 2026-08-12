import { cx } from "@/lib/cx";

import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Optional measure for the heading, e.g. "20ch". */
  titleMaxWidth?: string;
  /** Optional measure for the intro paragraph, e.g. "60ch". */
  introMaxWidth?: string;
  /** Wrapper class — pages use it to set the space below the header block. */
  className?: string;
}

/** Eyebrow + display heading + optional intro, shared by the inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  titleMaxWidth,
  introMaxWidth,
  className,
}: PageHeaderProps) {
  return (
    <div className={cx(intro && styles.withIntro, className)}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.title} style={{ maxWidth: titleMaxWidth }}>
        {title}
      </h1>
      {intro ? (
        <p className={styles.intro} style={{ maxWidth: introMaxWidth }}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
