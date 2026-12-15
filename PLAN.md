# Implementation plan — v0.2.0 current scope

The owner requested a complete visual redesign and one scrollable page. Keep Astro static-first, strict TypeScript, typed profile and content collections, approved typography, native browser interactions and existing release guard. All professional copy and approved disclosures stay unchanged. No external GitHub data needed.

| Workstream | Implementation |
|---|---|
| Theme | Exact five-color owner palette; cream-first default, forest-dark alternative; all colors visible; contrast-aware derivatives |
| Route consolidation | Remove dedicated experience/expertise source routes; combine their substantive content in index.astro; anchors and command destinations; utility 404; legacy redirects on Vercel |
| Visuals | Restyled portrait hero, six custom domain SVGs, mountain and learning SVGs, branded social image/favicon |
| Navigation | Rounded adaptive header, hover pills, scrollspy, mobile menu, command palette, progress indicator; no separate page reload needed for sections |
| Content density | Eliminate repeated summaries, retain timeline, education, full architecture, mindset, recognition and learning; compact nine-entry toolbox with filters and show-all |
| Motion | CSS entrances and reveals, hover transforms, moving lime disc, cursor/parallax, active-section updates; reduced-motion handling; replace old multi-page transition with smooth section scroll |
| QA | Unit tests, diagnostic responsive/interaction/anchor destination checks, actual Astro typecheck/build, production browser navigation, accessibility, Lighthouse, SEO and deployment |

Production dependency install remains blocked by EAI_AGAIN registry DNS. Browser network navigation is also restricted in this environment; document-injection diagnostics are not production QA. Exact release evidence lives in CHECKLIST.md and evidence/.

## Historical implementation plan (before redesign)
The previous plan follows for traceability. Current single-page scope and palette above override conflicting previous requirements.

# PLAN — Implementation blueprint for approval
Version 13 | 2026-12-15 | Consolidated implementation approved on 2026-12-15.

## Objective and constraints
Build a premium professional personal identity for Bhuvan Goyal, aimed at recruiters, engineers and collaborators. Follow DESIGN_SYSTEM.md and CONTENT.md; no individual personal project, repo link, repo name, screenshots, demos, code embeds, case studies or confidential employer systems. No resume, print profile, analytics or contact form. Static-first, no paid infrastructure or database. All 12 preference choices approved, detailed specs and copy awaiting approval.

## Stack and architecture
- Astro static output + strict TypeScript, npm with committed lockfile. Target documented Astro 6-compatible setup (Node >=22.12 for v6; choose supported LTS meeting actual current package engines). Verify exact stable versions and peer dependencies with npm registry at initialization; do not claim latest or pin unverified versions. Use official Tailwind CSS 4 Vite plugin if compatible, CSS variables for tokens, plain Astro components and small TypeScript modules. Use Lucide icons via compatible Astro package or local SVG. Self-host font subsets, optimized Astro Image. Use Zod content schemas through Astro content collections; typed data modules for profile, socials, skills and learning. React/GSAP/Motion not baseline dependencies; add only with demonstrated requirement and approval if changing scope.
- Native CSS View Transitions for supported browsers, progressively enhanced cross-page fade; standard links otherwise. If compatibility/acceptance warrants Astro ClientRouter, handle lifecycle cleanup/reinit and reduced motion. No SPA rewrite. CSS transforms/opacity, IntersectionObserver, pointer/rAF and passive scroll listeners; avoid global listeners leaking across routes.
- GitHub profile link only (v0.1.1 scope change); no contribution data or token required. Vercel static hosting. No analytics or database. GitHub repo audit remains private and pending.
- Official research references: https://v6.docs.astro.build/en/install-and-setup/ ; https://docs.astro.build/en/guides/view-transitions/ ; https://docs.astro.build/en/guides/styling/ ; https://docs.astro.build/en/guides/content-collections/ ; https://docs.github.com/en/graphql/reference/users . Validate versions, package licenses and APIs before implementation. No actual dependency installs in planning phase.

## Sitemap and wireframes
| Route | Content | Navigation |
|---|---|---|
| / | Hero, highlights, About/Education, experience summary, capabilities, toolbox/mindset teaser, recognition, GitHub, learning, Beyond engineering, contact, footer | Section anchors, dedicated page links |
| /experience | Expanded verified experience chronology, professional contributions, mentoring and education context | Home/experience/expertise/contact |
| /expertise | Engineering capabilities, conceptual full-stack interaction, contextual filtered toolbox, editorial mindset, learning distinction | Home/experience/expertise/contact |
| 404.html | Friendly custom error, home and expertise actions | No broken paths; host must return 404 status |

Desktop conceptual layout (not final pixels):
```
[Full-name wordmark]     [About | Experience | Expertise | Contact] [Search][Theme]
[Scroll progress line]
[Identity + large tagline + copy + actions     | portrait + abstract SVG]
[Professional highlights: three restrained editorial columns]
[About heading          | biography + education]
[Experience timeline    | contextual detail / link to /experience]
[Asymmetric capability bento spanning responsive columns]
[Toolbox / engineering mindset teasers → /expertise]
[Recognition list       | GitHub profile link]
[Learning widget        | Beyond engineering narrative]
[Contact & share] [Footer]
```
Mobile: sticky wordmark/menu/theme/search → tagline and actions → portrait/graphic → highlights stacked or wrap → about → timeline → single-column bento → toolbox → recognition → GitHub profile link → learning → beyond engineering → contact/footer. Dedicated pages use compact editorial intro, content sections and next-route actions. No unnecessary pages.

## Component inventory and implementation order
| Phase | Components / tasks | Completion gate |
|---|---|---|
| 0 | Confirm final design, content and plan; resolve exact versions; collect assets | Written authorization, documented unresolved launch items |
| 1 | Astro config, tsconfig, npm scripts, data/content schemas, CSS tokens, BaseLayout, SEO, shared Button/Icon/SectionHeading | Clean install, type check and build; tokens and content centralized |
| 2 | Header, MobileMenu, ThemeToggle, ScrollProgress, Footer, 404, Wordmark | Keyboard/mobile nav, theme persistence, no-JS links and 404 |
| 3 | Hero, Portrait, AbstractGraphic, Highlights, About/Education | Approved copy, photo placeholder only local, responsive layout and static metrics |
| 4 | ExperienceTimeline, ExperienceEntry, /experience, BeyondEngineering | Verified facts; keyboard disclosure; no internal project details |
| 5 | CapabilityBento, CapabilityIllustration, ConceptualArchitecture, ToolboxFilter, EngineeringMindset, /expertise | Accessible layers/filter, skill distinctions, no real project architecture |
| 6 | Recognition, GitHubProfile, LearningWidget, Contact, Share, CopyEmail, CommandPalette | Profile link only, all approved actions functional or blocked with reason; no excluded features |
| 7 | Motion polish, accessibility, responsive layout, SEO/OG/favicon, security, performance | All 9 motion tasks tested; no counters; audit evidence recorded |
| 8 | Vercel preview, smoke tests, documentation, release sign-off | Production build and verified launch gates; deploy only when authorized |

At every component/feature completion, update CHECKLIST.md implementation state and CHANGELOG.md; add evidence when verified. A successful build alone does not verify interactions. Track 23 core groups and 8 optional sub-features separately (overlap, not additive).

## Data models and content structure
Profile {name, headline, tagline, about, location?, portrait?, socials, email?, siteUrl?}; Experience {id, organization, role, start, end?, location?, summary, details[], publish}; Achievement {id,title,description,date?,evidence?,publish}; Capability {id,title,summary, technologies[], illustration}; Technology {id,name,category,context, status: practical|conceptual|learning}; Learning {id,topic,description}. Validate dates, URL protocols, unique IDs, enum values. Keep unapproved material outside build inputs; use publish flag for safe drafts only, never bundle private notes or evidence. Do not send unpublished fields to hydrated components. Centralize URLs and content; no duplicated claims.

## Optional feature technical design
- Command palette: native dialog or accessible equivalent with visible trigger; Ctrl/Cmd+K intercept only when appropriate, keyboard selection, Escape, focus trap/restoration, empty state, internal anchors and approved external links. No network search. Normal nav works without JS.
- GitHub: retain only the general public profile URL; no contribution visualization, API calls, cached snapshots or credentials.
- Email: only verified public address; navigator.clipboard in secure context with selectable text fallback; announce result, no fake success. Share: native navigator.share if supported; otherwise clipboard or selectable canonical URL; cancel not error.
- Learning: typed static data, editable without layout change. Timeline: native details/summary or equivalent, all content accessible. Wordmark: one-shot CSS reveal; reduced motion immediate. Beyond engineering: approved factual narrative, no invented hobbies.

## SEO, security, performance and accessibility
Set Astro site from configured production URL; unique title/descriptions, canonical, sitemap via official integration, robots for production, noindex preview/404, OG/Twitter card, Person/WebSite JSON-LD, 1200×630 sharing image and favicon. Verify final URLs; no dummy domains indexed. Escape content; only safe URL protocols, external links rel=noopener if new tab, no raw untrusted HTML, no secrets or private contact in build. Use optimized images with dimensions, responsive srcset, lazy loading except hero LCP, subset fonts, minimal JS and no third-party tracking. Keyboard navigation, skip link, semantic headings, contrast, accessible labels, mobile touch targets and reduced motion. Aim Lighthouse 95+ each category, LCP ≤2.5s, CLS ≤0.1, INP ≤200ms representative field data; targets not guarantees. Measure Lighthouse lab metrics and note INP unavailable until field data; don't substitute TBT as measured INP.

## Folder structure (proposed)
```
portfolio/
  public/{favicon.svg,robots.txt,og/}
  src/{assets,components/{layout,sections,ui,expertise},content/{experience,achievements},data,layouts,lib,pages,styles}/
  src/pages/{index.astro,experience.astro,expertise.astro,404.astro}
  src/content.config.ts
  tests/{unit,e2e}/
  astro.config.mjs  tsconfig.json  package.json  package-lock.json
  .env.example  .gitignore  README.md
  DESIGN_SYSTEM.md  CONTENT.md  PLAN.md  CHECKLIST.md  CHANGELOG.md  RESEARCH.md
```

## Testing and deployment
Proposed scripts: npm run dev/check/build/preview/test/test:e2e; configure them during scaffold. Unit tests for filtering, data validation, approved asset and profile URLs; browser tests for route navigation, theme, menus, palette keyboard, disclosure, share/copy fallback, filters, reduced motion, no-JS behavior and 404. Test viewport sizes in CHECKLIST.md and both themes; inspect actual built artifacts for prohibited links or confidential data. Use automated accessibility scan plus manual keyboard/contrast checks. Record exact commands, results, environment and issues. Vercel static build command npm run build, dist output, Node LTS matching engine; no adapter unless justified. Configure SITE_URL; no GitHub token or contribution data required. Preview first, verify metadata/robots and links, then obtain launch authorization. README will contain setup, content update, design tokens, deployment and troubleshooting; no actual build/deploy occurred in planning.

## Approval boundary
Approve this blueprint and consolidated design to authorize coding; approve CONTENT.md for public copy separately or with the same response. Unverified assets/claims may be withheld in local development; never publish placeholders. No resume asset required. Final public launch blocked on portrait or approved omission, LinkedIn/email, claim verification and domain, publication permissions and QA. All 23 core and 8 optional sub-features pending implementation and verification.


**Implementation checkpoint 2026-12-15:** Consolidated blueprint approved; details and remaining blockers tracked in CHECKLIST.md. This document retains the original planning context. No public launch approved.

**v0.1.1 scope update:** Portrait, LinkedIn and public email supplied and integrated. Seven remaining optional features; contribution visualization and data pipeline excluded. See CHECKLIST.md for current status.


## Current implementation checkpoint v0.1.2
Owner approved the consolidated blueprint and confirmed public content selections, portrait, email and LinkedIn. Corrected experience dates and applied selected achievements/skills/learning. The contribution calendar is excluded; seven optional features are implemented. The 23 core groups remain tracked in CHECKLIST.md (17 implemented, 4 partial, 2 pending/blocked). Historical planning gates above are superseded by these confirmations. Production QA, independent link validation, domain and launch approval remain pending.
