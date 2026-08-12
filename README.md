# Om Gathbandhan — Marketing Website

Next.js (App Router) + TypeScript implementation of the approved Om Gathbandhan
design. Every visual value — colours, type scale, spacing, hover states — is
carried over from the design bundle in `../om-gathbandhan-website-design`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint
```

## Project structure

```
src/
├─ app/                     Routes (App Router). Each route owns its page.module.css.
│  ├─ layout.tsx            Fonts, metadata, announcement bar, header, footer, WhatsApp FAB
│  ├─ globals.css           Design tokens (CSS custom properties) + base styles
│  ├─ page.tsx              Home
│  ├─ about/  products/  tailoring/  gallery/  contact/
│  ├─ not-found.tsx         404
│  ├─ sitemap.ts robots.ts  Generated at build time from the routes + site constants
│  └─ icon.svg              Favicon (placeholder — replace with a brand export)
├─ components/
│  ├─ layout/               AnnouncementBar, SiteHeader (+ mobile drawer), SiteFooter, WhatsAppButton
│  ├─ sections/home/        Hero, StatsBar, FeaturedProducts, TailoringHouse, Pillars
│  ├─ sections/contact/     EnquiryForm (client component)
│  └─ ui/                   Container, Button/ButtonLink, MediaFrame, ProductCard,
│                           PageHeader, HairlineGrid
├─ constants/               ← ALL CONTENT LIVES HERE
├─ lib/                     fonts, metadata builder, structured data, helpers
└─ types/                   Shared content types
```

Components are server components by default; only `SiteHeader` (mobile menu) and
`EnquiryForm` (submit state) run on the client.

## Changing content

Nothing is hard-coded in the JSX — edit the files in `src/constants/`:

| File | What it controls |
| --- | --- |
| `site.ts` | Company name, phone/WhatsApp, email, address, hours, social links, map, logos, announcement strip, CTA labels |
| `routes.ts` | Page paths (single source of truth for links + sitemap) |
| `navigation.ts` | Header, drawer and footer menu |
| `home.ts` | Hero, stats, "What we make", tailoring-house block, pillars |
| `about.ts` | About copy, photos, milestones |
| `products.ts` | Product grid + branded-fabrics panel |
| `tailoring.ts` | Tailoring intro, the four steps, wedding-orders block |
| `gallery.ts` | Gallery photos and captions |
| `contact.ts` | Contact labels, enquiry form fields and messages |
| `footer.ts` | Footer blurb, column titles, contact links |
| `seo.ts` | Per-page `<title>` and meta description |

Design tokens (colours, fonts, container width, radius) live at the top of
`src/app/globals.css`.

## Photography

The design mocked photos from Unsplash. `src/lib/unsplash.ts` builds those URLs
and `next.config.ts` allow-lists `images.unsplash.com` for `next/image`.

To switch to real store photography: drop the files into `public/photos/` and
replace `unsplashPhoto("…")` with the path (e.g. `"/photos/sherwani.jpg"`) in the
relevant constants file. No component changes are needed.

## Enquiry form

The design specifies a confirmation-only form (the button flips to
"Thank you, we will call you"), so that is what ships. To actually deliver
enquiries, POST the form data from `handleSubmit` in
`src/components/sections/contact/EnquiryForm.tsx` to an API route or form
service before flipping the state.

## Before going live

- Set the real domain in `SITE.url` (`src/constants/site.ts`) — it drives
  canonical URLs, Open Graph, `sitemap.xml` and `robots.txt`.
- Replace `src/app/icon.svg` with a proper brand favicon.
- Confirm the Facebook URL in `SITE.social` (the design used a placeholder).
