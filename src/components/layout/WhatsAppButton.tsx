import { CTA, SITE } from "@/constants/site";

import styles from "./WhatsAppButton.module.css";

/** Persistent floating WhatsApp call-to-action. */
export function WhatsAppButton() {
  return (
    <a
      href={SITE.whatsappUrl}
      className={styles.fab}
      target="_blank"
      rel="noreferrer noopener"
    >
      {CTA.whatsapp}
    </a>
  );
}
