# BeautyProductsMorocco.com

International B2B website for **Beauty Products Morocco** (affiliated with **Moroccan Organica**), built with Next.js App Router, TypeScript, Tailwind CSS, and `next-intl` across 4 languages (`en`, `fr`, `ar` RTL, `es`).

## Key Features
- **16 Verified Moroccan Beauty Product Families** (`/products/[slug]` across 4 locales = 64 localized product pages)
- **Interactive Product Selector & Quotation Shortlist** (`/request-quote` + `/api/quote`)
- **Application-Led Discovery** (`/applications`, `/categories/[slug]`)
- **Editorial & Compliance Resources** (`/benefits`, `/wholesale`, `/private-label`, `/quality`, `/about`, `/blog`, `/faq`)
- **Technical SEO, GEO & Structured Data** (Canonical URLs, `hreflang`, XML Sitemap, `robots.ts` staging protection, JSON-LD)

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure `SMTP_*` variables to enable live server-side email delivery from `/api/quote`.
Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only when ready for production indexing after cross-domain doorway review.

## Production Build

```bash
npm run build
npm run start
```
