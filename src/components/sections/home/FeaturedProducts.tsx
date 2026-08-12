import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { FEATURED_PRODUCTS, FEATURED_SECTION } from "@/constants/home";

import styles from "./FeaturedProducts.module.css";

export function FeaturedProducts() {
  return (
    <Container as="section" className={styles.section}>
      <div className={styles.head}>
        <h2 className={styles.heading}>{FEATURED_SECTION.heading}</h2>
        <Link href={FEATURED_SECTION.link.href} className={styles.link}>
          {FEATURED_SECTION.link.label}
        </Link>
      </div>

      <div className={styles.grid}>
        {FEATURED_PRODUCTS.map((product) => (
          <ProductCard
            key={product.name}
            product={product}
            variant="featured"
            sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 280px"
          />
        ))}
      </div>
    </Container>
  );
}
