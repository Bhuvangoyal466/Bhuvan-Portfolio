# Changelog
## 2026-12-14 — Discovery
- Reviewed master brief and documented non-project-showcase direction.
- Researched initial design references and Astro architecture.
- Created feature acceptance tracker and proposed five visual directions.
- Awaiting visual selection; no production code or tests executed.

## 2026-12-14 — Design consultation, step 2
- User approved A + C + D + E: Premium Minimalist, Futuristic Professional, Editorial Personal Brand and Interactive Bento.
- Created draft DESIGN_SYSTEM.md and six palette candidates; no palette or theme approved.
- Production implementation and testing remain pending.

## 2026-12-14 — Color direction
- User chose a varied, contrasting multi-palette website instead of one global color scheme.
- Proposed scoped section colors and typography candidates.
- No production implementation or testing performed.

## 2026-12-14 — Typography and color correction
- Approved typography option 1 + 5 (Space Grotesk, Inter, selective Playfair Display, JetBrains Mono).
- Reversed earlier multi-palette approval: one cohesive professional color system, no rainbow cards or competing section colors.
- Exact unified palette and theme remain pending. No production implementation or testing performed.

## 2026-12-14 — Palette and theme approval
- Approved Graphite + Steel Blue and dark-first with light mode support.
- Recorded exact dark tokens and proposed light-mode tokens.
- Prepared six hero layout candidates; no layout or portrait approved yet.
- Four of twelve design decisions approved. No production implementation or tests executed.

## 2026-12-14 — Hero approval
- Approved Option F, Editorial × Futuristic Hybrid, with both professional portrait and abstract visual effects.
- Prepared six navigation candidates; no navigation selected yet.
- Five of twelve design decisions approved. Portrait asset and final copy pending. No production implementation or tests executed.

## 2026-12-14 — Navigation approval
- Approved Option F: adaptive hybrid navigation.
- Prepared three page structure candidates and a proposed homepage sequence.
- Six of twelve design decisions approved; structure not yet approved. No production implementation or tests executed.

## 2026-12-14 — Page structure approval
- Approved Option C: hybrid premium portfolio; complete homepage with dedicated experience and expertise pages where substantive, and custom 404.
- Proposed four motion intensities and interaction-level preferences; motion is not yet approved.
- Seven of twelve design decisions approved. All 23 implementation and verification features remain pending. No production code or tests executed.

## 2026-12-14 — Motion approval
- Approved B + C (Balanced + Creative); recorded all nine selected animation features and explicit exclusion of animated achievement counters.
- Added motion implementation and verification sub-checklist; proposed four UI component styling directions, not yet approved.
- Eight of twelve design decisions approved. All 23 production features remain pending; no code or tests executed.

## 2026-12-14 — Component styling approval
- Approved Option D: Refined Hybrid, with open editorial sections, restrained bento cards and consistent steel-blue accents.
- Proposed six technical expertise presentation approaches; selection pending.
- Nine of twelve design decisions approved. All 23 production features remain pending; no code or tests executed.

## 2026-12-14 — Expertise visualization approval
- Approved Option F: homepage capability bento, dedicated conceptual architecture and filterable toolbox, editorial engineering mindset.
- Added expertise acceptance criteria and implementation sub-checklist.
- Proposed personal branding choices; no branding choice finalized.
- Ten of twelve design decisions approved. All 23 production features remain pending; no code or tests executed.

## 2026-12-15 — Personal branding approval
- Approved exact professional headline and tagline; Option C full-name wordmark; tagline-first presentation; Balanced tone.
- Replaced branding candidates in the design system; added optional feature candidates and selection checklist.
- Eleven of twelve design decisions approved. Final design/content/implementation approval pending; all 23 core features remain unimplemented and untested.

## 2026-12-15 — Final optional scope and consolidated planning v13
- Approved eight optional features; excluded resume preview/download, print-friendly profile, analytics and contact form.
- Consolidated all 12 choices and proposed detailed implementation tokens; added CONTENT.md and PLAN.md, updated acceptance criteria and evidence log.
- No code, test or deployment; consolidated sign-off pending. Resume no longer a required asset.

## v0.1.0 — 2026-12-15 — first implementation checkpoint
- Approved: consolidated design system, implementation plan and checklist; provisional content approved subject to facts/assets.
- Initialized Astro 6-targeted source, strict TS config, Tailwind plugin, font packages and content schemas. npm DNS blocked dependency installation; no lockfile created.
- Implemented shared layout, color/typography tokens, header, wordmark, mobile navigation, theme preference, footer and custom 404.
- Implemented editorial hero, abstract visual, professional highlights and about/education. Real portrait and LinkedIn omitted until supplied.
- Implemented experience timeline, experience route, and Beyond Engineering; no internal employer details or future employment disclosure.
- Implemented six capability cards, dedicated conceptual architecture, filterable contextual toolbox and engineering mindset.
- Implemented recognition, learning, GitHub data validation and fallback; snapshot remains null pending approved real data.
- Implemented command palette, share and conditional email copy; no resume, print route, analytics or contact form.
- Added all nine motion source features, reduced-motion handling, responsive layouts, favicon, social image, SEO metadata and release input check.
- Testing: npm install failed (EAI_AGAIN); Astro check/build failed because Astro executable not installed. Offline diagnostic renderer produced four HTML pages from shared templates, without Astro integrations or font packages. Chromium normal URL navigation blocked by environment; tests changed to document injection with stubbed storage/navigation boundaries. Initial command Escape bug fixed; final 14/14 diagnostic browser groups passed. Node 13/13 passed, 14 text-token contrast pairs passed. No-token GitHub refresh and release-gate rejection checked. Actual production build, font loading, live GitHub, email action, browser route transitions, full accessibility/Lighthouse and deployment pending.

## v0.1.1 — 2026-12-15 — portrait, public contact and reduced scope
- Removed GitHub contribution visualization and all associated fetch, snapshot, validator, token setup and obsolete tests. Retained profile-level GitHub link.
- Added owner-supplied portrait (800×1000 WebP crop, no retouching), LinkedIn URL and approved public email. Added LinkedIn to footer; existing hero/contact/command actions now render.
- Updated all planning and tracker documents; seven remaining optional features implemented, five excluded.
- Node 6/6 passed; injected-document Chromium diagnostics 15/15 passed, including 24 responsive cases, portrait decoding, links and mocked clipboard success/denial. Production build and actual E2E still not verified; no deployment.
- Public claims, employment disclosure and domain remain pending.

## v0.1.2 — 2026-12-15 — owner-confirmed content
- CodingBuds July–December 2026; freelance web developer August–December 2025. Added approved ServiceNow team and upcoming winter internship; no PPO or confidential tooling.
- Added university CGPA, school scores, approved recognition and complete practical exposure list; removed unselected Arcade milestones. Updated five learning topics and retained Beyond Engineering.
- Added reusable Education component to both relevant routes; portrait and contact remain unchanged.
- Node tests 8/8, diagnostic Chromium checks 16/16 including 24 responsive cases. Corrected initial case-sensitive date test for CSS uppercase; rerun passed. Astro production validation still blocked/unverified; no deployment.

## v0.2.0 — 2026-12-15 — full visual redesign and single page
- Superseded graphite/steel blue and multi-page layout with the owner-supplied palette (#386641, #6A994E, #A7C957, #F2E8CF, #BC4749). Cream-first with optional forest-dark mode.
- Merged experience and expertise pages into index.astro with all meaningful content and interactive components; kept utility 404. Updated anchors and configured legacy redirects.
- Redesigned portrait hero, highlights, navigation, cards, timeline, architecture, toolbox, recognition, learning and contact. Created eight original SVG illustrations and updated social preview/favicon.
- Added toolbox progressive disclosure; retained filters, command palette, email copy, share, theme toggle, and all confirmed public content.
- Preserved reduced motion, scroll progress, hover, hero motion and parallax; smooth section scroll supersedes multi-page transition.
- Updated test suites for new scope. Initial reveal assertion used a fixed wait shorter than completion; changed to wait for actual computed opacity. Production registry DNS and browser network navigation remain blocked.
- Final rerun: 9/9 Node tests, 17/17 injected browser diagnostic groups, 12 responsive route/viewport cases and nine selected contrast pairs pass. Real-origin diagnostic navigation was blocked by browser policy. Astro production tests remain pending.
