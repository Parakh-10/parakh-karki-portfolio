# Parakh Karki — Portfolio Website

Premium personal portfolio for **Parakh Karki**, Creative Marketing & Social Media Executive.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis and Lucide icons.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
```

---

## Replace the placeholder assets

The site ships with **designed placeholder visuals** so it works out of the box.
Swap them 1:1 (same filenames) with the real supplied assets before launch:

| Path | Replace with |
| --- | --- |
| `/public/profile/parakh.svg` | Real portrait of Parakh Karki |
| `/public/brand/logo*.svg` | Real PK logo treatments |
| `/public/resume/Parakh-Karki-Resume.pdf` | The real uploaded resume |
| `/public/projects/nawon/*.svg` | NAWON basil seed drink creatives |
| `/public/projects/three-sisters/*.svg` | 3 SISTERS malt beverage creatives |
| `/public/projects/superchef/*.svg` | SUPERCHEF food product creatives |

Regenerate the placeholders with `node scripts/generate-assets.mjs` (handy for
restoring defaults). Filenames are referenced from the data layer, so to add a
new brand visual, drop the file in the matching folder and point to it in
`lib/data.ts`.

> Design rule enforced across the site: product packaging, labels and logos in
> supplied artwork are never altered or recreated.

---

## Update your real details

All site-wide strings live in:

- **`lib/site.ts`** — name, role, base URL, contact email / LinkedIn / Instagram /
  WhatsApp, resume URL. This is the file to update with real contact details.
- **`lib/data.ts`** — projects (case studies), experience, services, skills,
  brands, stats, process, gallery items.
- **`app/layout.tsx`** — SEO metadata / Open Graph / Twitter cards.

Stats in `lib/data.ts > stats` are deliberately conservative (years, brand
count, focus areas). Replace them with verified campaign metrics when real
numbers are available — the components handle any string value.

---

## Structure

```
app/
  layout.tsx          # Root layout, fonts, metadata, providers
  page.tsx            # Home — composes all sections
  work/[slug]/page.tsx# Case study pages (NAWON, 3 SISTERS, SUPERCHEF)
  sitemap.ts / robots.ts / icon.svg / not-found.tsx
components/
  brand/              # Logo system
  layout/             # Navbar, Footer, Preloader, SmoothScroll (Lenis), CustomCursor
  ui/                 # Reveal, TextReveal, Magnetic, Button, SectionLabel, icons
  theme/              # ThemeProvider (dark/light, persisted)
  sections/           # Hero, Stats, Brands, FeaturedWork, About, Timeline,
                      # Services, Skills, Philosophy, Process, Gallery,
                      # ResumeCTA, Contact
  case-study/         # Reusable case study template
lib/
  data.ts             # All content — add projects here
  site.ts             # Site-wide + contact info
  types.ts / utils.ts / scroll.ts
public/
  brand/ projects/ profile/ resume/
scripts/
  generate-assets.mjs # Placeholder asset generator
```

## Adding a new project

Drop new images under `/public/projects/<slug>/`, then add one entry to the
`projects` array in `lib/data.ts`. The featured-work card and the case-study
page (`Overview, Challenge, Direction, Execution, Outcomes, Results,
Deliverables, Next project`) are generated automatically. Add matching
`galleryItems` if it should appear in the filterable gallery.

## Notes

- Default theme is **dark**; light mode is an intentional warm-white theme,
  persisted in `localStorage`.
- Animations respect `prefers-reduced-motion`, Lenis is skipped, and images use
  `next/image` with lazy loading.
- Custom cursor is desktop-only (`pointer: fine`).