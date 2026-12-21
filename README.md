# Silver Slate Animation — silverslate.in

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 port of `Theme1/index.html`, one page, statically generated.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run assets     # regenerate favicon / app icons / social share image
```

## Where to edit

| What | File |
| --- | --- |
| Domain, email, trailer link, social links, SEO title/description | `src/lib/site.ts` |
| All page copy: characters, originals, **awards**, values, steps, stats, testimonials | `src/lib/content.ts` |
| Images | `src/assets/img/` (imported in `content.ts`) |
| Colours, fonts, breakpoints, animations | `src/app/globals.css` (`@theme`) |

- **Trailer:** set `trailerUrl` in `site.ts`. "Watch the trailer" then opens it in a new tab (it falls back to `#contact`).
- **Social links:** fill in `social` in `site.ts`. Empty links render as `#` and are left out of the structured data.
- **Awards / testimonials:** still placeholders from Theme1 (marked `TODO` in `content.ts`).

## SEO included

Metadata + canonical (`https://silverslate.in`), Open Graph/Twitter image (`src/app/opengraph-image.jpg`),
JSON-LD (Organization, WebSite, WebPage, TVSeries "Wild Sparkles", ItemList of originals), `robots.txt`,
`sitemap.xml` with images, web manifest, icons, a single `<h1>`, landmarks, alt text, skip link, and
optimized responsive images via `next/image`. Scroll-reveal content is visible without JS, so crawlers always see it.

Override the domain for previews with `NEXT_PUBLIC_SITE_URL`.

## Notes on fidelity

Tokens, fonts (Bricolage Grotesque + DM Sans), spacing and breakpoints (1040 / 900 / 640 px → `tab:` / `mid:` / `mob:`)
are 1:1 with Theme1. Grid tracks use plain `1fr` (not Tailwind's `minmax(0,1fr)`) to reproduce Theme1's layout exactly.
Effects that need pseudo-elements or keyframes live as small named classes in `globals.css`; everything else is utilities.
