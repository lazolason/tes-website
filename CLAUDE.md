# CLAUDE.md

Guidance for AI coding agents working in this repository.

## Project Overview

Mexel Energy Sustain marketing website. Next.js 15 (App Router), TypeScript (strict mode), Tailwind CSS. The site is a static export (`output: 'export'`) deployed to Afrihost. There is no active CMS and no Sanity dependency. All content is static in `.tsx` files.

## Commands

```bash
npm install
npm run dev               # http://localhost:3000
npm run build             # static export to out/
npm run preview:export:serve  # serve out/ on http://127.0.0.1:3301
npm start                 # alias for preview:export:serve
npm run lint
npm run typecheck
npm run test:smoke
npm run optimize-images   # recompress public/ and regenerate responsive WebP variants
```

Node.js 20 or newer. Use `npm ci` when a lockfile install is needed; `package-lock.json` is committed.

## Architecture

### Routing and pages

App Router in `app/`. Main routes: `/`, `/mexel432/`, `/tes/`, `/products/`, `/applications/`, `/industries/` (with power-energy, mining, hvac-data-centers), `/knowledge-hub/` (with engineering-playbook pages, case studies and resources), `/company-profile/` (React page styled with scoped CSS in `app/company-profile/company-profile.css`), `/contact/`, `/about/`, `/legal/`.

### Layout

- `app/layout.tsx`: root layout with Navbar, Footer, FloatingCTA, PageTransition and base metadata. Do not put a canonical URL or robots meta here; pages set their own metadata.
- `app/contact/layout.tsx`: metadata for the client-side contact page.
- `app/company-profile/page.tsx`: metadata plus `components/company-profile/CompanyProfileContent.tsx`.

### Components

Functional React components with TypeScript. `"use client"` where interactivity is needed.

Key components: `Navbar` (mega menu, mobile menu, keyboard Escape/outside click handling), `Footer`, `FloatingCTA`, `LiveDashboard` (illustrative SVG scenario chart, not live telemetry), `BeforeAfterSlider`, `ModernProcess`, `PremiumHero`, `FadeIn`, `SystemHeader`, and UI primitives in `components/ui/`.

### Styling

Tailwind CSS utility-first. `app/globals.css` holds base styles and reduced-motion rules. `tailwind.config.ts` defines the palette; `emerald.600` is overridden to `#047857` so white text meets WCAG AA contrast. Company profile styles are scoped under `.company-profile`.

### TypeScript

`tsconfig.json` has `strict: true`. Define interfaces for component props. Avoid `any`.

## Content and SEO

- Use `buildMetadata` from `lib/seo.ts` for every page's `metadata` export. It sets an absolute title, per-page canonical, Open Graph image, Twitter card and optional keywords.
- Canonical URLs are relative to `NEXT_PUBLIC_SITE_URL`, which defaults to `https://mexelenergysustain.com`.
- `app/sitemap.ts` lists all routes; add new routes there. `app/robots.ts` disallows only `/forms/` and `/contact.php`.
- `app/not-found.tsx` renders the custom 404; `public/.htaccess` maps it with `ErrorDocument 404 /404.html`.

## Images

`next.config.mjs` uses a custom image loader (`lib/imageLoader.ts`) because static export has no server-side image optimiser. `npm run optimize-images` recompresses oversized raster files in `public/` in place and generates WebP variants in `public/images/responsive/` for `RESPONSIVE_SOURCES` in `scripts/optimize-images.js`. Add new raster `<Image>` sources to that list and rerun the script. Use `sizes` on responsive images.

## Contact form

- Production: `public/contact.php` includes `public/forms/contact.php`, which validates input, applies an IP rate limit based on `REMOTE_ADDR`, checks a honeypot and always verifies reCAPTCHA when a secret is configured. Never trust client-supplied flags such as `recaptcha_required` or `X-Forwarded-For` for security decisions.
- Local dev: `app/api/contact/route.ts` mirrors validation for `npm run dev`; it is not included in the static export.

## CI and testing

- `.github/workflows/a11y.yml` runs `npm ci`, builds and runs pa11y-ci against the preview server using `.pa11yci.json`. Pa11y intentionally ignores `color-contrast` (axe returns needs-review errors for text over background images and translucent overlays); Lighthouse CI's accessibility assertion covers computed contrast.
- `.github/workflows/lighthouse.yml` runs Lighthouse CI with `lighthouserc.json` assertions.
- `npm run test:smoke` runs the regression suite against `out/`.

## Business lane guardrail

This site is the MES/TES lane (cooling-water and condenser treatment with Mexel 432). Boiler and steam-side opportunities belong to the PISO/ODACON lane and must not be offered as MES/TES services or options.
