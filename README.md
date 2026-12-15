# Bhuvan Goyal — Personal Portfolio

**Building at the intersection of software and intelligence.**

A responsive, single-page personal portfolio for Bhuvan Goyal, focused on software engineering, full-stack development, artificial intelligence and professional growth. It brings together my experience, education, engineering capabilities and learning journey in one interactive website for recruiters, engineers and professional connections.

Rather than displaying individual projects or repositories, the portfolio emphasizes technical understanding, practical exposure and engineering mindset. Visitors can explore my public work through my GitHub profile.

## Website sections

| Section | What it covers |
| --- | --- |
| Hero | Personal introduction, professional headline, portrait, animated graphics and quick links |
| Professional highlights | Selected industry experience, scholarship recognition and problem-solving milestones |
| About & education | Background, academic journey and interests in software engineering and AI |
| Professional experience | Interactive timeline covering industry, mentoring and freelance experience |
| Engineering capabilities | Illustrated capability grid spanning frontend, backend, data, AI, problem solving and development workflows |
| Systems thinking | Interactive conceptual full-stack architecture with selectable application layers |
| Technology toolbox | Compact icon-led technology tiles, filtered by engineering domain and experience level |
| Engineering mindset | An editorial look at the principles behind building and learning software |
| Recognition & developer presence | Achievements and a direct link to my GitHub profile |
| LinkedIn presence | Profile overview, professional network milestone and content themes |
| Growth & beyond engineering | Current learning interests, teaching and mentoring |
| Contact & footer | LinkedIn, GitHub, email links, portfolio sharing and quick navigation |

## Features

- One continuous scrolling experience with responsive layouts for desktop, tablet and mobile.
- Adaptive floating navigation with active section indicators, expandable mobile menu and scroll progress.
- Keyboard-accessible command palette: press Ctrl/Cmd + K to find sections and technical capabilities.
- Cream-first and forest-dark themes with persistent theme preference.
- Locally bundled Font Awesome Free SVG icons (CC BY 4.0), including social brand icons.
- Animated editorial hero, original SVG illustrations, scroll reveals, parallax and interactive hover effects.
- Expandable experience timeline, interactive architecture illustration and technology filters.
- Direct email and Instagram links, plus native sharing where supported with a copy-link fallback.
- Keyboard navigation, visible focus states and reduced-motion support.
- Static Astro output, self-hosted fonts, optimized portrait asset, custom 404 page and configurable SEO, sitemap and social metadata.

No database, GitHub API credentials, contribution calendar, project embeds, analytics or contact-form backend are required.

## Technology stack

| Technology | Purpose |
| --- | --- |
| Astro 6 | Static-first page generation and reusable components |
| TypeScript | Typed content and configuration |
| Tailwind CSS 4 / CSS | Responsive layouts, design tokens and custom styling |
| Native JavaScript | Navigation, theme switching and interactive UI |
| Astro Content Collections | Structured experience and achievement content |
| Fontsource | Self-hosted Space Grotesk, Inter, Playfair Display and JetBrains Mono |
| npm / Vercel | Dependency management and static deployment |

The visual identity uses forest green (`#386641`), leaf green (`#6A994E`), lime (`#A7C957`), cream (`#F2E8CF`) and brick red (`#BC4749`).

## Getting started

Prerequisites: Node.js 22.12 or later and npm.

```bash
git clone https://github.com/Bhuvangoyal466/Bhuvan-Portfolio.git
cd Bhuvan-Portfolio
npm ci
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the locked dependencies |
| `npm run dev` | Start the local development server |
| `npm run check` | Run Astro and TypeScript diagnostics |
| `npm run build` | Validate release inputs and generate static output in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
Bhuvan-Portfolio/
├── public/
│   ├── images/             # Portrait, illustrations and social image
│   ├── scripts/            # Browser interactions and theme initialization
│   └── favicon.svg
├── scripts/
│   └── release-check.mjs   # Production release input validation
├── src/
│   ├── components/        # Reusable sections and interface components
│   ├── content/           # Experience and achievement JSON
│   ├── data/              # Profile, technology and learning data
│   ├── layouts/           # Shared layout and SEO metadata
│   ├── pages/             # Homepage, 404 and robots endpoint
│   ├── styles/            # Global styles, themes and animations
│   └── content.config.ts  # Content collection schemas
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── vercel.json
└── README.md
```

## Maintaining the website

| To update | Edit |
| --- | --- |
| Personal introduction, links, email, education and navigation | `src/data/profile.ts` |
| Engineering capabilities, technologies and learning interests | `src/data/expertise.ts` |
| Work history | `src/content/experience.json` |
| Achievements and LinkedIn milestone | `src/content/achievements.json` |
| LinkedIn overview, topics and milestone date | `src/data/profile.ts` |
| Sections or layout | `src/pages/index.astro` and `src/components/` |
| Colors, spacing, typography and animations | `src/styles/global.css` |
| Interactive behavior | `public/scripts/site.js` and `public/scripts/theme-init.js` |
| Portrait, graphics and social preview | `public/images/` |
| Metadata and indexing | `src/layouts/BaseLayout.astro`, `src/pages/robots.txt.ts`, `astro.config.mjs` |

Update content in its source file rather than duplicating it across the UI. Keep assets and configuration required by the build in version control, and commit the lockfile when dependencies change.

## Deployment

The site is configured for static deployment on Vercel. Import this GitHub repository, select the Astro framework preset and use the existing `vercel.json` configuration. The build command is `npm run build` and the output directory is `dist`.

The default canonical origin is `https://know-bhuvan.vercel.app/`. Vercel production builds are indexable by default for this owner-approved public portfolio. Branch previews and local builds remain noindex; they still allow crawling so social preview metadata can be read. Override `SITE_URL` only when migrating to a new real HTTPS domain. Set `RELEASE_APPROVED=false` or `PUBLIC_CONTENT_CONFIRMED=false` to disable production search indexing. For an explicitly approved non-Vercel production build, set both flags to true.

Social sharing metadata is server-rendered in `src/layouts/BaseLayout.astro`; title, description, canonical origin and image settings live in `src/data/site.ts`. The versioned `public/images/social-homepage-v4.png` is a 1752 × 920 lossless PNG of the owner's supplied homepage screenshot, with its original pixels preserved and small cream margins added. When replacing it, use a new filename and update the metadata so social platforms fetch the new image. Keep the production site and image publicly accessible (no login or deployment protection on the production domain). Refresh LinkedIn's cached metadata with [Post Inspector](https://www.linkedin.com/post-inspector/).

Before publishing, run `npm run check` and `npm run build`, preview the generated site and manually verify navigation, theme switching, interactive components, mobile layouts, accessibility and external links. Existing experience and expertise URLs redirect to homepage anchors through Vercel.

## Connect

- [GitHub](https://github.com/Bhuvangoyal466)
- [LinkedIn](https://www.linkedin.com/in/know-bhuvan/)
- [Instagram](https://www.instagram.com/_bhuvan_goyal_28_/)

Built and maintained by Bhuvan Goyal.

Font Awesome Free 6.7.2 icons by Fonticons, Inc. — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). SVG path data from [Font Awesome](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2/svgs), rendered in the site’s current color.

## Visual assets

Original palette-matched SVG illustrations in `public/images/` support the experience timeline, Solan–Hyderabad story, developer presence and contact section. These are conceptual artworks, not screenshots of real projects. The ServiceNow wordmark is referenced from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ServiceNow_logo.svg), with a local illustration fallback if the external image fails. ServiceNow marks belong to ServiceNow; no endorsement is implied. Confirm logo usage permissions before public release. The CodingBuds entry uses an original coding mentorship illustration (`journey-mentoring.svg`), not a company logo. The freelance entry uses an original generic responsive web development illustration (`journey-freelance.svg`).

Experience responsibilities use native expandable details with a measured-height animation for opening and closing, a chevron-only rotation, and reduced-motion support.

The LinkedIn section uses the existing approved, self-reported combined follower/connection milestone, with a dated label. It does not scrape LinkedIn, embed a live feed, or require credentials. Update the milestone and date together when a newer figure is confirmed.
