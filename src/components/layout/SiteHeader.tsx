"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useCallback, useEffect, useId, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { NAV_ITEMS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { CTA, LOGOS, SITE } from "@/constants/site";
import { cx } from "@/lib/cx";

import styles from "./SiteHeader.module.css";

const NAV_BREAKPOINT = "(min-width: 1024px)";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [renderedPath, setRenderedPath] = useState(pathname);
  const drawerId = useId();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  // Close the drawer whenever navigation happens (including browser
  // back/forward). Adjusting state during render is the recommended pattern
  // for reacting to a prop/derived-value change without an extra effect pass.
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setIsMenuOpen(false);
  }

  // Close on Escape, on resize past the breakpoint, and lock body scroll.
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const query = window.matchMedia(NAV_BREAKPOINT);
    const onBreakpointChange = () => {
      if (query.matches) closeMenu();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    query.addEventListener("change", onBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      query.removeEventListener("change", onBreakpointChange);
    };
  }, [isMenuOpen, closeMenu]);

  const isCurrent = (href: string) => pathname === href;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={ROUTES.home} className={styles.brand} aria-label={SITE.name}>
          <Image
            src={LOGOS.omGathbandhan.src}
            alt={LOGOS.omGathbandhan.alt}
            width={LOGOS.omGathbandhan.width}
            height={LOGOS.omGathbandhan.height}
            className={styles.logo}
            priority
          />
          <span className={styles.lockup} aria-hidden="true">
            {SITE.lockupLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </Fragment>
            ))}
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink
            href={SITE.whatsappUrl}
            variant="accent"
            size="sm"
            className={styles.enquire}
          >
            {CTA.enquire}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className={cx(styles.menuToggle, isMenuOpen && styles.menuToggleOpen)}
          aria-expanded={isMenuOpen}
          aria-controls={drawerId}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {isMenuOpen ? (
        <div className={styles.drawer} id={drawerId}>
          <nav className={styles.drawerInner} aria-label="Primary (mobile)">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.drawerLink}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink
              href={SITE.whatsappUrl}
              variant="accent"
              className={styles.drawerCta}
            >
              {CTA.enquire}
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
