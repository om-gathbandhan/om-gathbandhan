import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS, PRODUCTS_PAGE } from "@/constants/products";
import { PAGE_SEO } from "@/constants/seo";
import { buildMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata(PAGE_SEO.products);

export default function ProductsPage() {
  return (
    <Container as="main" className={styles.main}>
      <PageHeader
        eyebrow={PRODUCTS_PAGE.eyebrow}
        title={PRODUCTS_PAGE.heading}
        intro={PRODUCTS_PAGE.intro}
        introMaxWidth="60ch"
        className={styles.header}
      />

      <div className={styles.grid}>
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.name}
            product={product}
            sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 280px"
          />
        ))}
      </div>

      <section className={styles.fabrics}>
        <div>
          <h2 className={styles.fabricsHeading}>{PRODUCTS_PAGE.fabrics.heading}</h2>
          <p className={styles.fabricsBody}>{PRODUCTS_PAGE.fabrics.body}</p>
        </div>
        <ButtonLink
          href={PRODUCTS_PAGE.fabrics.cta.href}
          variant="accent"
          className={styles.fabricsCta}
        >
          {PRODUCTS_PAGE.fabrics.cta.label}
        </ButtonLink>
      </section>
    </Container>
  );
}
