# Changelog

## [2026-12-23]

### Fixed
- SEO: per-page canonical URLs, Open Graph images, titles and descriptions via `lib/seo.ts` (removed root canonical inheritance).
- Contact form: reCAPTCHA is now enforced server-side whenever a secret is configured; rate limiting uses `REMOTE_ADDR`; removed the MES/TES boiler/steam-side option.
- Hosting: added `ErrorDocument 404 /404.html`, CSP, HSTS, long-lived caching for hashed assets and explicit 404 metadata.
- Accessibility: fixed contrast (emerald 600 override, dashboard and profile colours), nested `<main>` landmarks, missing `/industries/` H1 and home heading order; added form ARIA/live-region handling, navbar Escape/outside-click handling and focus styles; FloatingCTA is inert when hidden; slider touch panning.
- Performance: recompressed images, added responsive WebP variants with a custom image loader, and replaced the Recharts demo with an inline SVG chart (removed Recharts dependency).
- Content: the live dashboard is clearly labelled as illustrative sample data.
- Tooling: moved CI into `.github/workflows/`, committed `package-lock.json`, updated pa11y/Lighthouse configs and alignment of `@next/bundle-analyzer`.

### Changed
- Removed the company profile page, its OG image and all links/references to it.
- Contact page: removed the internal Afrihost mail-routing note and WhatsApp "Chat Directly" line; removed Eskom wording from the form placeholder and area-of-interest option; renamed the Mobile label to Tel.
- Cleaned stale docs and dead config files; archived old planning documents under `docs/archive/`.

## [Unreleased]

### Fixed
- Navigation: Resolved syntax error in Navbar that broke the Industries mega menu.
- Restored full 7-industry mega menu with icons and descriptions.
- Site navigation and accessibility (focus rings) fully restored.

### Added
- Engineering Playbook section with six new playbook pages and linear navigation.
- Playbook breadcrumbs, next/previous navigation, and protocol CTA components.
- Fundamentals page visuals with conservative captions.

### Changed
- UI: Standardized card shadow system with modern depth hierarchy (upgraded from `shadow-sm` to `shadow-md` with hover effects).
- UI: Standardized transition tokens and refined visual depth across all interactive cards.
- Knowledge Hub landing to highlight the Engineering Playbook.
- Resources page to link directly to the Engineering Playbook.
- Advanced Engineering page refocused to deep-dive reference with playbook links.

### Verification
- `npm run lint`
- `npm run build`
