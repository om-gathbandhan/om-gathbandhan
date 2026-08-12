import type { Metadata, Viewport } from "next";

import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { fontVariables } from "@/lib/fonts";
import { localBusinessJsonLd } from "@/lib/structured-data";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · ${PAGE_SEO.home.title}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "menswear Ahmedabad",
    "sherwani Ahmedabad",
    "custom tailoring Thaltej",
    "branded fabrics",
    "Decent Tailors",
    "Om Gathbandhan",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    url: SITE.url,
    title: `${SITE.name} · ${PAGE_SEO.home.title}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1F1A17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={fontVariables}>
      <body>
        <AnnouncementBar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        <script
          type="application/ld+json"
          // Static, build-time constant — no user input is interpolated.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
