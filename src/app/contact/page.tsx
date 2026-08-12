import type { Metadata } from "next";
import { Fragment } from "react";

import { EnquiryForm } from "@/components/sections/contact/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { CONTACT_PAGE } from "@/constants/contact";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { cx } from "@/lib/cx";
import { buildMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata(PAGE_SEO.contact);

export default function ContactPage() {
  const { details } = CONTACT_PAGE;

  return (
    <Container as="main" className={styles.main}>
      <PageHeader
        eyebrow={CONTACT_PAGE.eyebrow}
        title={CONTACT_PAGE.heading}
        className={styles.header}
      />

      <div className={styles.layout}>
        <div>
          <div className={styles.detail}>
            <h2 className={styles.detailLabel}>{details.storeLabel}</h2>
            <address className={styles.address}>
              {SITE.name}
              <br />
              {SITE.address.lines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </address>
          </div>

          <div className={styles.detail}>
            <h2 className={styles.detailLabel}>{details.phoneLabel}</h2>
            <a
              href={SITE.whatsappUrl}
              className={styles.detailLink}
              target="_blank"
              rel="noreferrer noopener"
            >
              {SITE.phone.display}
            </a>
          </div>

          <div className={styles.detail}>
            <h2 className={styles.detailLabel}>{details.emailLabel}</h2>
            <a href={SITE.emailUrl} className={styles.detailLink}>
              {SITE.email}
            </a>
          </div>

          <div className={styles.detail}>
            <h2 className={cx(styles.detailLabel, styles.socialLabel)}>
              {details.socialLabel}
            </h2>
            <div className={styles.socialLinks}>
              {SITE.social.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <EnquiryForm />
      </div>

      <div className={styles.map}>
        <iframe
          title={SITE.mapTitle}
          src={SITE.mapEmbedUrl}
          className={styles.mapFrame}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </Container>
  );
}
