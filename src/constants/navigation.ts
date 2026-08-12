import { ROUTES } from "@/constants/routes";
import type { NavItem } from "@/types";

/** Primary navigation — shared by the header, the mobile drawer and the footer. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Products", href: ROUTES.products },
  { label: "Custom Tailoring", href: ROUTES.tailoring },
  { label: "Gallery", href: ROUTES.gallery },
  { label: "Contact", href: ROUTES.contact },
];
