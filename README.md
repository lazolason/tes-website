# Mexel Energy Sustain Website

Marketing website for Mexel Energy Sustain (TES cooling-water efficiency), built with Next.js 15 (App Router), TypeScript and Tailwind CSS. It is a fully static export deployed to Afrihost; there is no CMS and all content lives in the repository.

## Requirements

- Node.js 20 or newer
- npm

## Commands

```bash
npm install              # install dependencies (package-lock.json is committed)
npm run dev              # local dev server on http://localhost:3000
npm run build            # static export to out/
npm run preview:export:serve  # serve out/ on http://127.0.0.1:3301
npm start                # alias for preview:export:serve
npm run lint             # ESLint
npm run typecheck        # tsc --noEmit
npm run test:smoke       # smoke tests against the static export
npm run optimize-images  # recompress public/ images and regenerate responsive variants
npm run analyze          # build with the bundle analyzer
```

## Structure

- `app/` - App Router pages, layouts, metadata, sitemap and robots.
- `components/` - Shared React components, including `company-profile/`.
- `lib/` - Navigation data, analytics helpers, SEO metadata helper (`lib/seo.ts`) and the image loader (`lib/imageLoader.ts`).
- `public/` - Static assets copied as-is to `out/` (`.htaccess`, contact form PHP endpoint, images, icons).
- `scripts/` - Image optimisation, favicon/OG generation, asset inventory, static preview server and smoke tests.
- `.github/workflows/` - Accessibility (pa11y/axe) and Lighthouse CI checks on pull requests.

Note: `pa11y-ci` ignores the `color-contrast` rule because axe marks text over background images and translucent overlays as needs further review; Lighthouse CI enforces the accessibility score (including computed contrast) at 0.95 or higher.

## Content and SEO

All content is static in `.tsx` files. Each page should build its metadata with `buildMetadata` from `lib/seo.ts` so it gets its own canonical URL, Open Graph image and Twitter card. Do not set a canonical URL in the root layout.

## Images

`next.config.mjs` uses a custom loader for static export. `npm run optimize-images` recompresses large images in `public/` and generates WebP variants in `public/images/responsive/` for every raster image rendered through `<Image>`. When adding a new `<Image>` raster source, add its path to `RESPONSIVE_SOURCES` in `scripts/optimize-images.js` and rerun the script.

## Contact form

In production the form posts JSON to `/contact.php` (which includes `public/forms/contact.php`). The PHP endpoint requires reCAPTCHA whenever a secret is configured, via the `MEXEL_RECAPTCHA_SECRET` environment variable or a `contact-form-config.php` file outside the web root. `app/api/contact/route.ts` is only used for local development (`npm run dev`) because static export omits API routes.

## Deployment (Afrihost)

Build, then upload the contents of `out/` to the `public_html` directory. Keep `out/.htaccess`, `contact.php` and `forms/contact.php` in place. `.htaccess` adds security headers (including CSP and HSTS), long-lived caching for hashed assets and the custom 404 page.

Build-time environment variables:

- `NEXT_PUBLIC_SITE_URL` - defaults to `https://mexelenergysustain.com`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` - optional GA4 measurement ID
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` - optional reCAPTCHA v2 site key

Server-side variables:

- `MEXEL_RECAPTCHA_SECRET` - reCAPTCHA secret, or `contact-form-config.php` outside the web root returning `['recaptcha_secret' => '...']`.
