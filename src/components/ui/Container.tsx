import type { ElementType, ReactNode } from "react";

import { cx } from "@/lib/cx";

import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  /** Element to render as — `div` by default. */
  as?: ElementType;
  className?: string;
}

/** Centred content column: 1240px max width with the 24px page gutter. */
export function Container({ children, as: Tag = "div", className }: ContainerProps) {
  return <Tag className={cx(styles.container, className)}>{children}</Tag>;
}
