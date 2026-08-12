import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import { FOOTER } from "@/constants/footer";
import { NAV_ITEMS } from "@/constants/navigation";
import { LOGOS, SITE } from "@/constants/site";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.logoPlate}>
            <Image
              src={LOGOS.omGathbandhan.src}
              alt={LOGOS.omGathbandhan.alt}
              width={LOGOS.omGathbandhan.width}
              height={LOGOS.omGathbandhan.height}
              className={styles.logo}
            />
          </div>
          <p className={styles.blurb}>{FOOTER.blurb}</p>
        </div>

        <div>
          <h2 className={styles.columnTitle}>{FOOTER.columns.pages}</h2>
          <nav className={styles.linkList} aria-label="Footer">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className={styles.link}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className={styles.columnTitle}>{FOOTER.columns.visit}</h2>
          <p className={styles.address}>
            {SITE.address.footerLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </Fragment>
            ))}
          </p>
        </div>

        <div>
          <h2 className={styles.columnTitle}>{FOOTER.columns.reach}</h2>
          <div className={styles.linkList}>
            {FOOTER.reachLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.link}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer noopener"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className={styles.logoPlateSmall}>
            <Image
              src={LOGOS.decentTailors.src}
              alt={LOGOS.decentTailors.alt}
              width={LOGOS.decentTailors.width}
              height={LOGOS.decentTailors.height}
              className={styles.logoSmall}
            />
          </div>
        </div>
      </div>

      <div className={styles.bottom}>{SITE.copyright}</div>
    </footer>
  );
}
