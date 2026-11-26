# Silver Slate Animation — website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

The look comes from **Theme 2** (Fredoka + DM Sans, cream/ink with blue/red/amber/green accents, thick ink borders and hard shadows).
Sections 2–4 keep the layout of **Theme 1**, restyled with Theme 2.

| # | Section | Source | Component |
|---|---------|--------|-----------|
| 1 | Hero + nav + marquee | Theme 2 | `Hero.tsx`, `Marquee.tsx` |
| 2 | We are Silver Slate + values | Theme 1 | `About.tsx` |
| 3 | What we offer | Theme 1 | `Services.tsx` |
| 4 | Originals & work (filterable) | Theme 1 | `Work.tsx`, `WorkGrid.tsx` |
| 5 | Loved by our clients | Theme 2 | `Testimonials.tsx` |
| 6 | Got a story to tell? | Theme 2 | `Contact.tsx` |
| 7 | Footer | Theme 2 | `SiteFooter.tsx` |

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
|--------|---------|
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `node scripts/generate-assets.mjs` | Regenerates `public/og.jpg` and the PNG app icons |

## Where to edit things

- **Site info, nav, socials, SEO copy:** `src/lib/site.ts`
- **Section content (values, services, works, testimonials):** `src/lib/content.ts`
- **Design tokens (colours, fonts, breakpoints, animations):** `src/app/globals.css` (`@theme`)
- **Images:** `src/assets/img/` (statically imported, then resized to AVIF/WebP by `next/image`)

## SEO & performance

- Metadata, Open Graph and Twitter cards, canonical URL, `robots.txt`, `sitemap.xml`, web manifest and icons
- JSON-LD `Organization` + `WebSite` structured data
- The whole page is prerendered as static HTML. Only the filter, the mobile menu and the scroll-reveal run in the browser.
- Fonts are self-hosted via `next/font`; the hero image is preloaded with high priority; other images lazy-load with a blur placeholder
- Scroll-reveal only hides content once JS is running (`html.js`), so crawlers and no-JS visitors see everything
- Animations are disabled for visitors who set `prefers-reduced-motion`
- Security headers are set in `next.config.ts`

## Before launch (TODO)

- [ ] Replace the placeholder testimonials in `src/lib/content.ts` with real, approved quotes
- [ ] Add real social profile URLs in `src/lib/site.ts`
- [ ] Point "Watch showreel" at the real showreel
- [ ] Set `NEXT_PUBLIC_SITE_URL` in the hosting environment
