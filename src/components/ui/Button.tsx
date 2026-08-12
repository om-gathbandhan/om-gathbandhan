import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cx } from "@/lib/cx";
import type { AppRoute } from "@/types";

import styles from "./Button.module.css";

type ButtonVariant = "accent" | "dark" | "outline" | "outlineLight";
type ButtonSize = "md" | "sm";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  /** Internal route or absolute URL. Absolute URLs open in a new tab. */
  href: string;
}

type ActionButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

const isHttpUrl = (href: string) => /^(https?:)?\/\//.test(href);
const isNonRouteHref = (href: string) => isHttpUrl(href) || /^(mailto|tel):/.test(href);

/** Link styled as a button. External URLs get `target`/`rel` automatically. */
export function ButtonLink({
  href,
  children,
  variant = "accent",
  size = "md",
  className,
}: LinkButtonProps) {
  const classes = cx(styles.button, styles[size], styles[variant], className);

  if (isNonRouteHref(href)) {
    const opensNewTab = isHttpUrl(href);

    return (
      <a
        href={href}
        className={classes}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noreferrer noopener" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href as AppRoute} className={classes}>
      {children}
    </Link>
  );
}

/** `<button>` element sharing the exact button styling. */
export function Button({
  children,
  variant = "accent",
  size = "md",
  className,
  type = "button",
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.button, styles[size], styles[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
