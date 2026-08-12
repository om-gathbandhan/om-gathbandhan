import Image from "next/image";

import { cx } from "@/lib/cx";

import styles from "./MediaFrame.module.css";

interface MediaFrameProps {
  src: string;
  alt: string;
  /** CSS `aspect-ratio` value, e.g. "4 / 5". */
  ratio: string;
  /** `sizes` hint for the responsive image — always pass a realistic value. */
  sizes: string;
  /** Use the dark surface treatment (on the inverse sections). */
  inverse?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Bordered, fixed-ratio photo frame. Mirrors the design's cropped image blocks
 * (`overflow:hidden` + `object-fit:cover` over a warm placeholder surface).
 */
export function MediaFrame({
  src,
  alt,
  ratio,
  sizes,
  inverse = false,
  priority = false,
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cx(styles.frame, inverse && styles.inverse, className)}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={styles.image}
      />
    </div>
  );
}
