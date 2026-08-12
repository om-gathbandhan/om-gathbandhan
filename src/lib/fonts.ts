import { Jost, Marcellus } from "next/font/google";

/**
 * Body typeface — matches the design's `font-family: Jost, Helvetica, sans-serif`.
 */
export const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

/**
 * Display typeface — matches the design's `font-family: Marcellus, serif`.
 */
export const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const fontVariables = `${jost.variable} ${marcellus.variable}`;
