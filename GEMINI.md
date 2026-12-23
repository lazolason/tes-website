# Project Context: Mexel Energy Sustain Website

## Overview

Next.js 15 (App Router) marketing website for Mexel Energy Sustain (TES), built with TypeScript and Tailwind CSS. The site is a static export (`output: 'export'`) deployed to Afrihost. Content is static in `.tsx` files; there is no active CMS.

## Technology

- Next.js 15, React 19, TypeScript (strict), Tailwind CSS
- Node.js 20 or newer
- Static export to `out/`; preview with `npm run preview:export:serve` (http://127.0.0.1:3301)
- Image pipeline: `npm run optimize-images` plus custom loader `lib/imageLoader.ts`

## Key Directories

- `app/` - App Router pages, layouts, sitemap, robots and the dev-only contact API route.
- `components/` - Shared components, including `company-profile/`.
- `lib/` - `seo.ts` (metadata helper), `imageLoader.ts`, `analytics.ts`, `navigation.ts`, `data.ts`.
- `public/` - Static assets copied as-is (`.htaccess`, `contact.php`, `forms/contact.php`, images, icons).
- `scripts/` - Image optimisation, asset inventory, preview server and smoke tests.
- `.github/workflows/` - pa11y/axe and Lighthouse CI.

## Commands

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview:export:serve` / `npm start`
- `npm run lint`
- `npm run typecheck`
- `npm run test:smoke`
- `npm run optimize-images`

## Conventions

- Every page uses `buildMetadata` from `lib/seo.ts` for canonical, Open Graph and Twitter metadata. Never add a canonical URL to the root layout.
- Do not add a root `<main>` in `app/layout.tsx`; each page provides its own `<main>`.
- Production contact form is PHP (`public/forms/contact.php`); verify reCAPTCHA server-side whenever a secret is configured and rate-limit on `REMOTE_ADDR`.
- This is the MES/TES cooling-water lane only. Do not add boiler or steam-side offers here.
- CI runs accessibility and Lighthouse checks on pull requests via `.github/workflows/`.
