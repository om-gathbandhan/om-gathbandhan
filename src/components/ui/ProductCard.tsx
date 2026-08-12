import { cx } from "@/lib/cx";
import type { Product } from "@/types";

import { MediaFrame } from "./MediaFrame";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  /** `featured` is the slightly larger home-page treatment. */
  variant?: "featured" | "catalogue";
  sizes: string;
}

export function ProductCard({
  product,
  variant = "catalogue",
  sizes,
}: ProductCardProps) {
  return (
    <article className={cx(styles.card, styles[variant])}>
      <MediaFrame
        src={product.image}
        alt={product.name}
        ratio="3 / 4"
        sizes={sizes}
      />
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.description}>{product.description}</p>
    </article>
  );
}
