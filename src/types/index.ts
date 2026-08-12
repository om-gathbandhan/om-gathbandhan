import type { ROUTES } from "@/constants/routes";

/** Any first-party page path of the site. */
export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export interface NavItem {
  label: string;
  href: AppRoute;
}

export interface Stat {
  /** Large display figure, e.g. "850+". */
  value: string;
  label: string;
}

export interface Product {
  name: string;
  description: string;
  image: string;
}

export interface Pillar {
  /** Ordinal shown above the title, e.g. "01". */
  no: string;
  title: string;
  body: string;
}

export interface Milestone {
  year: string;
  text: string;
}

export interface ProcessStep {
  no: string;
  title: string;
  body: string;
}

export interface GalleryItem {
  /** Short description of what the photo shows; used as the alt text. */
  caption: string;
  image: string;
}

export interface EnquiryField {
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "tel" | "email";
  autoComplete: string;
  required: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}
