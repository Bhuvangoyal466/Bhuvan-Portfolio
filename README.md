# Bhuvan Goyal — portfolio

**Development build v0.2.0 — 2026-12-15.** Astro static-first website source, built to the approved design and content plans. No website has been deployed. All preview pages are noindex. Read `CHECKLIST.md` and `evidence/` for exact status and test boundaries.

## Local setup (Windows PowerShell / VS Code)

Install a supported Node.js 22 LTS version (at least 22.12) and npm. Extract this ZIP, open its `bhuvan-portfolio` folder in VS Code, then run:

```powershell
npm install
npm run dev
```

Open the localhost URL displayed by Astro (normally http://localhost:4321). Use `npm install` rather than `npm ci` on first setup: no lockfile was generated because npm registry DNS was unavailable in the development environment. Dependency ranges target Astro 6, not a claim that these are the latest versions. Commit the resulting package-lock.json after verifying dependencies. Never commit `.env`.

```powershell
npm run check
npm test
npm run build
npm run preview
npx playwright install chromium
npm run test:e2e
```

The above production checks must run in a network-enabled environment. Node tests were executed here; Astro check/build and production Playwright E2E were blocked by npm install failure. The diagnostic preview and its injected-document Chromium tests are separate from Astro, use fallback fonts, and do not certify dependency compatibility, real navigation or production performance. The separate preview ZIP (diagnostic, not production) can be served from its root with `python -m http.server 8000` and opened at http://localhost:8000/ on your own computer. It is not the Astro deployment output.

## File layout

- `src/pages/`: single-page homepage, custom 404 and robots endpoint.
- `src/layouts/`: shared SEO and layout; `src/components/`: reusable Astro sections and UI.
- `src/styles/global.css`: cream-first and forest-dark theme tokens, layout, animation and responsive styling. Tailwind 4 Vite plugin is configured; custom CSS implements the bespoke design.
- `src/data/profile.ts`, `expertise.ts`: typed personal content, capabilities, technologies and current learning.
- `src/content/*.json`, `src/content.config.ts`: structured experience and achievement collections, validated at Astro build.
- `public/scripts/`: progressive enhancement, theme initialization, nav, command dialog, architecture, filters, animations and sharing.
- `scripts/`: Release input gate, offline diagnostic renderer.
- `tests/`, `evidence/`: reproducible unit/production E2E tests and observed local diagnostic evidence.

## Complete the remaining public inputs

1. Portrait supplied and integrated as `public/images/portrait.webp` (800×1000, optimized from the owner-supplied image). Current markup uses dimensions and `fetchpriority`, not Astro image processing.
2. LinkedIn and approved public email are configured in `profile.ts`. Copy email uses the Clipboard API and manual fallback. Check real external links and clipboard behavior in production QA.
3. Owner confirmed the content and milestones in `CONTENT.md`. Upcoming winter internship and approved team name are included; PPO, employer internal tooling, personal project names and repository-specific links are excluded. Independently verify external links and any desired credential evidence before release.
4. Add `.env` based on `.env.example`; leave `RELEASE_APPROVED=false` until launch. A real HTTPS `SITE_URL` is required for canonical URLs, sitemap and social metadata. Set `PUBLIC_CONTENT_CONFIRMED=true` only after confirming all content. `npm run build` invokes the release check. This is a release-process safeguard, not access control; do not host an unapproved preview publicly.

## GitHub profile

Only the general public profile link remains. No contribution visualization, token, fetch script or snapshot data is required.

## Deployment (not performed)

Once build, type checking, real browser E2E, accessibility and Lighthouse checks pass and the content is approved, create your own GitHub repo, commit the source and lockfile, then import into Vercel. `vercel.json` specifies the Astro build command and `dist` output. Configure environment variables, real domain and production approval only after sign-off. Verify deployed navigation, 404 HTTP status, canonical URLs, robots, sitemap and OG metadata. Never deploy diagnostic HTML as the Astro production site.

## Maintain the portfolio

Edit the typed data modules and collection JSON when roles, expertise and milestones change. Keep the five-color owner palette and approved typography consistent. All content lives on one scrollable page; Vercel redirects old experience and expertise routes to section anchors. Track each change and actual test result in `CHECKLIST.md` and `CHANGELOG.md`. No excluded contribution calendar, resume, print, analytics, contact form, or named project features.
