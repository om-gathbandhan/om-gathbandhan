import type { CSSProperties, ReactNode } from "react";

import { cx } from "@/lib/cx";

import styles from "./HairlineGrid.module.css";

interface HairlineGridProps {
  children: ReactNode;
  /** Minimum column width before the grid wraps, e.g. "250px". */
  minColumnWidth: string;
  className?: string;
}

export function HairlineGrid({
  children,
  minColumnWidth,
  className,
}: HairlineGridProps) {
  return (
    <div
      className={cx(styles.grid, className)}
      style={{ "--min-column": minColumnWidth } as CSSProperties}
    >
      {children}
    </div>
  );
}
