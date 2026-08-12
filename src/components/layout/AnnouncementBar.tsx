import { Fragment } from "react";

import { ANNOUNCEMENT_ITEMS } from "@/constants/site";

import styles from "./AnnouncementBar.module.css";

/** Thin dark strip above the header. */
export function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      {ANNOUNCEMENT_ITEMS.map((item, index) => (
        <Fragment key={item}>
          {index > 0 ? (
            <span className={styles.separator} aria-hidden="true">
              |
            </span>
          ) : null}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  );
}
