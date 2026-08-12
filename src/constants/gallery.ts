import { unsplashPhoto } from "@/lib/unsplash";
import type { GalleryItem } from "@/types";

export const GALLERY_PAGE = {
  eyebrow: "Gallery",
  heading: "The shop, the stock, the finished work.",
  intro:
    "A look at the wear we stock, the fabrics we keep and the work that goes into a made-to-order order.",
} as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  { caption: "Finished jacket", image: unsplashPhoto("1598808503746-f34c53b9323e") },
  { caption: "Garment rack in store", image: unsplashPhoto("1633655442432-620aa55d7ac1") },
  { caption: "Embroidered sherwani", image: unsplashPhoto("1783188223126-69e5d0b56f39") },
  { caption: "Plaid suiting", image: unsplashPhoto("1598915850252-fb07ad1e6768") },
  { caption: "Measuring tools", image: unsplashPhoto("1536867520774-5b4f2628a69b") },
  { caption: "Cutting the cloth", image: unsplashPhoto("1718184021018-d2158af6b321") },
  { caption: "Stitching floor", image: unsplashPhoto("1497997092403-f091fcf5b6c4") },
  { caption: "Needle and thread", image: unsplashPhoto("1502217625004-89c03571bcca") },
  { caption: "Machine at work", image: unsplashPhoto("1745095034955-1019067b7ce4") },
];
