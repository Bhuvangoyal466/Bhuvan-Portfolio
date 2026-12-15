# Portfolio design system — v0.2.0

## Current direction — owner-requested redesign (2026-12-15)
This release supersedes the earlier Graphite + Steel Blue, dark-first, hybrid route and single-accent decisions. The supplied palette is the source of truth. All confirmed professional content, personal branding, approved typography, privacy restrictions, optional features and project exclusions remain unchanged.

| Color | Exact HEX | Role |
|---|---|---|
| Forest green | #386641 | Primary actions, hero artwork, experience and contact bands |
| Leaf green | #6A994E | Illustration shapes, shadows, neutral-green surface tints |
| Lime green | #A7C957 | Highlights, technical visuals, architecture band, accents |
| Cream | #F2E8CF | Default page background, contrast on green, illustration panels |
| Brick red | #BC4749 | Portrait stamp, signal dots, progress bar, illustration focal points |

Use the five colors intentionally across the site, rather than a single dark surface. Cream-first is an implementation decision based on the new palette and owner dissatisfaction with the old dark design; optional forest-dark mode uses the same colors, not black/blue. Derived deep green and cream tints provide readable text/surfaces. Use dark green on lime and cream on forest for small text, reserve red and lime on forest for decorative accents or sufficiently large text. Typography: Space Grotesk, Inter, JetBrains Mono, selective Playfair Display; actual font packages require npm installation.

## Page and components
One continuous homepage: hero, highlights, about/education, experience, capability cards, conceptual systems architecture, toolbox, mindset, recognition/GitHub profile, learning/Beyond Engineering, contact and footer. Custom 404 remains utility-only. Experience/expertise page content moved into anchors, not deleted. No dedicated public content pages. Vercel legacy route redirects are configured, pending host verification.

- Rounded adaptive header, pill hover and active-section states, compact floating capsule on scroll, mobile menu, theme toggle, search/command palette and red scroll progress.
- Tagline-first hero, original supplied portrait, forest graphic frame, lime disc, moving orbit, graphic typography and brick-red stamp.
- Alternating cream, forest and lime sections; asymmetric capability cards with six original concept illustrations, mountain contour art and learning illustration; no photos pretending to depict real work.
- Toolbox initially displays nine entries with an expand/collapse action and category/status filters. All entries remain available; without JS the entire list is visible.
- Preserve keyboard navigation, focus states, native details, reduced motion, responsive layouts and no scroll hijacking. Replace former multi-page transition with smooth same-document section navigation; keep the 404 navigation fallback. Animate entrance, graphic, reveals, hover, parallax and interactive controls. Do not animate achievement counters.
- Redesign favicon and OG image with the supplied colors; existing portrait is not retouched. Keep contact details, email copy, sharing, GitHub profile only, no projects or repository links, and no resume, print, analytics or form.

## Historical approvals (superseded where inconsistent)
The following historical design record is retained for traceability; the v0.2.0 specifications above take precedence over conflicting references.

# DESIGN_SYSTEM — Consolidated approval candidate
Version 13 | 2026-12-15 | All 12 preference selections complete; consolidated design approved on 2026-12-15.

## Approved visual direction — 2026-12-14
User explicitly selected A + C + D + E.
- A Premium Minimalist: restrained composition, whitespace, high-quality hierarchy.
- C Futuristic Professional: subtle ambient light, abstract geometry, tasteful motion.
- D Editorial Personal Brand: expressive typography, asymmetric storytelling.
- E Interactive Bento: modular technical capability presentation, not project cards.

Proposed synthesis: minimalist foundation, editorial hero, restrained futuristic accents, and interactive bento for engineering knowledge. Layout and motion are approved as detailed below. No project showcases or individual repository links.

## Approved color strategy — revised 2026-12-14
This replaces the earlier multi-palette decision and all section-specific color assignments. Use one coherent professional neutral color system across the entire website. At most one restrained accent family if approved. No rainbow category cards, competing accents, random section hues, excessive neon, or decorative multicolor gradients. Bento cards share the same surface, border, icon and typography treatments. Distinguish sections through layout, spacing, neutral tonal contrast, texture and motion. Graphite + Steel Blue and dark-first theme approved. See tokens below.

## Approved typography — option 1 + 5
- Space Grotesk: primary headings, 600–700.
- Inter: body and UI, 400–500 (600 for emphasis).
- Playfair Display: selective editorial display headings, 500–600.
- JetBrains Mono: restrained technical labels, 400–500.
Weights are proposed; families approved. Self-host optimized font subsets where practical. Verify loading and contrast in QA.

## Approved palette and theme — 2026-12-14
Graphite + Steel Blue; dark-first with optional light mode. Default to dark on first visit, respect the visitor’s explicit saved choice, and use an accessible theme toggle. No competing accent families.

| Token | Dark (approved) | Light (proposed, final approval pending) |
|---|---|---|
| Background | #101216 | #F5F7FA |
| Surface | #1A1D23 | #FFFFFF |
| Border | #303640 | #D7DEE7 |
| Primary text | #F1F3F5 | #18212C |
| Secondary text | #A5ADB9 | #526171 |
| Accent | #93B4DC | #355D87 |

Validate text, control and focus contrast in both themes. Use neutral dark text on light accent buttons in dark mode and white text on dark accent buttons in light mode, subject to contrast verification.

## Approved hero — Option F, Editorial × Futuristic Hybrid
User approved both a professional photograph and abstract visual effects. Retain an asymmetric editorial layout, tagline-first hierarchy with clearly visible name and professional positioning, selective Playfair Display emphasis, and a restrained steel-blue graphic integrated around or beside the portrait. Use graphite and steel blue only; avoid competing accent colors, excessive glow, or unrelated decorative graphics. On mobile, stack content and portrait with a clear reading order. Keep profile actions accessible. No individual projects or repository links. Actual portrait supplied and integrated in v0.1.1; final supporting copy confirmation remains pending; do not invent a photograph. Resume access is excluded.

## Approved navigation — Option F, Adaptive Hybrid
Approved 2026-12-14. Spacious transparent desktop header at page top, transforming into a compact centered floating capsule on scroll. Mobile: compact sticky header with accessible expandable menu. Include personal identity, primary navigation and persistent theme control. Final link inventory depends on page structure and content. Provide visible focus, keyboard access, Escape dismissal and focus restoration for menu, valid anchors with sticky offsets, active route/section indication where appropriate, generous touch targets and reduced-motion behavior. No scroll hijacking. Exact scroll threshold and transition duration remain provisional.

## Approved page structure — Option C, Hybrid premium portfolio
Approved 2026-12-14. Comprehensive homepage with all essential professional information and dedicated `/experience` and `/expertise` routes only if sufficiently substantive, plus a custom 404 page. Homepage sequence: editorial hero, approved professional highlights, about and education, professional journey, engineering capabilities, technology toolbox, engineering mindset, recognition, profile-level GitHub presence, current learning, beyond engineering, contact and footer. Combine related blocks without omitting required content. Navigation must work for both routes and homepage anchors. No project routes, names, repository links or showcases. Exact supporting copy and publication approval remain pending; Beyond engineering is approved.

## Approved motion — B + C (Balanced + Creative)
Approved 2026-12-14. Balanced motion site-wide with selective creative signature interactions. The approved features are:

- Subtle cursor-responsive hero graphics
- Scroll-triggered section reveals
- Animated abstract hero background
- Smooth page transitions
- Premium button and card hover effects
- Interactive technical illustrations
- Cinematic hero entrance
- Scroll progress indicator
- Subtle parallax effects

Explicitly excluded: animated achievement counters. Display approved statistics as static values. No forced custom cursor, scroll hijacking, distracting infinite loops, fake loader or excessive particles.

Proposed engineering specifications (not yet finalized): 150–250 ms microinteractions, 350–550 ms one-time reveals, restrained stagger, native CSS opacity/transform and IntersectionObserver, route crossfade where appropriate. Consider Astro ClientRouter or animation libraries only after compatibility and performance review. Cinematic entrance must not block content or interaction. Hero background motion stays restrained and pauses offscreen. Cursor response only on fine-pointer devices; touch and keyboard alternatives for meaningful interactions. Reduced-motion mode disables parallax, cursor-following motion, ambient animation and nonessential transitions; content remains visible without JavaScript. Scroll progress is informational, not scroll control. Verify responsiveness, accessibility and measured performance before release.

## Approved component styling — Option D, Refined Hybrid
Approved 2026-12-14. Use open editorial sections and vertical timelines alongside purposeful asymmetric bento cards. Graphite surfaces, thin neutral borders, moderate radius (proposed 10–14px for cards), consistent Lucide line icons, solid steel-blue primary actions, outline or text secondary actions, minimal natural elevation, fine technical texture only where meaningful, restrained steel-blue hero lighting, generous responsive whitespace and editorial dividers. Avoid glass cards, strong shadows, rainbow accents and repetitive dashboard layouts. Exact spacing and radius tokens remain provisional until final design approval. Verify both themes, contrast, focus and interaction states.

## Expertise visualization — approved Option F
- A — Interactive engineering map: connected capability domains, selectable nodes with readable explanations; mobile stacked list alternative.
- B — Engineering capabilities bento: asymmetric, consistent graphite cards with contextual capability details and restrained interactive illustrations. Not project cards.
- C — Conceptual full-stack architecture: generic software layers (interface, API, application logic, data, AI, infrastructure); explicitly illustrative, never an actual project or employer system.
- D — Interactive technology ecosystem: category filters and contextual explanations, distinguishing practical experience, conceptual knowledge and ongoing learning.
- E — Editorial engineering mindset: open numbered capability narratives and practical principles; no invented quotes or proficiency ratings.
- F — Approved hybrid B + C + D + E: homepage capability bento, dedicated expertise page with conceptual architecture and filterable toolbox; include concise engineering mindset prose. Use only approved and verified claims, no repository names, individual links, confidential details or project-specific diagrams. All interactions must support keyboard/touch and reduced motion. Option F explicitly approved on 2026-12-14. Other concepts are reference alternatives, not separately approved features.

## Approved personal branding — 2026-12-15
- Professional headline: Software Engineer · Full-Stack Development & AI
- Tagline: Building at the intersection of software and intelligence.
- Logo: Option C — full-name wordmark (Bhuvan Goyal); use approved typography and steel-blue detail, not BG. as primary logo.
- Name presentation: tagline first; full name remains clearly visible and accessible. Use the tagline as prominent hero headline with the name and professional headline in the identity block.
- Content personality: Balanced — professional, approachable and authentic. Precise factual experience copy and restrained personal storytelling.
- Portrait and abstract visuals remain approved; actual portrait asset supplied and integrated. Professional headline is positioning, not a claim of current employment. Winter internship/PPO disclosure requires separate approval.
- Compact mobile wordmark and favicon adaptation are proposed, not independently approved.

## Approved optional scope — 2026-12-15
- **Command palette:** Ctrl/Cmd + K and visible trigger; search approved internal routes, anchors and public profile actions; Escape, arrow keys, Enter, focus restoration; no results state.
- **Copy email interaction:** Approved public email only; Clipboard API with selectable text fallback and accessible confirmation; hide until supplied.
- **Share portfolio:** Share canonical page URL via native share when supported; copy-link fallback; handle cancellation and failures.
- **Currently learning widget:** Editable typed learning entries, explicitly labeled ongoing; no false proficiency claims.
- **Interactive professional timeline:** Native details or accessible disclosure buttons; keyboard/touch, visible focus and meaningful approved details.
- **Animated personal wordmark:** One-time restrained full-name reveal, no looping or layout shift; reduced motion shows final state immediately.
- **Beyond engineering section:** Approved Solan journey and teaching/mentoring facts only; no invented hobbies or private details.

Explicit exclusions: GitHub contribution visualization and data fetching (v0.1.1 scope change); Resume preview and download; Print-friendly professional profile; Privacy-friendly analytics; Contact form. These override earlier master-brief suggestions for resume links and contact form. Do not include resume buttons, tracking scripts, print-profile route or form endpoints.

## Proposed implementation specifications (for consolidated approval)
- Layout: max content width 1280px; 24–64px responsive gutters (16px at small widths); 12-column desktop, 6-column tablet, 1-column mobile where appropriate. Breakpoints 640/768/1024/1280px; verify at 320px and ultrawide. Section rhythm clamp(64px, 9vw, 144px). Spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 96px.
- Typography: display clamp(2.65rem, 5.8vw, 5.5rem), heading clamp(2rem, 4vw, 3.75rem), body 16–18px, line-height 1.6; label 12–13px. Selective serif italic emphasis only. Use actual font assets with appropriate licenses and font-display swap; no font files distributed in this planning pack.
- Cards: 12px radius, 1px border; buttons 8px radius, min 44px target; pill only for adaptive navigation. Borders are decorative except where controls require stronger contrast. Focus ring 2px accent with offset; validate WCAG contrast (4.5:1 normal text, 3:1 large text and applicable UI indicators).
- Motion: proposed 180ms hover, 300ms header transformation, 480ms reveals with 60ms stagger (max 240ms), 700ms hero entrance without blocking, 200ms crossfade; use easing cubic-bezier(.2,.7,.2,1). Ambient graphic moves gently, pauses offscreen; no flashing or scroll hijack. Parallax max 12px; fine-pointer response only. Content visible by default and when JS fails. Reduced motion disables nonessential animation and parallax. Scroll indicator based on document scroll range, noninteractive.
- Navigation: desktop wide header becomes fixed/sticky compact capsule after ~96px scroll, reserve header space; mobile sticky header, menu button and accessible disclosure. Active route/section indicators, skip link, Escape close, focus restoration, scroll margin. No hidden essential links when JS unavailable.
- Light theme: proposed tokens above; dark default even with light OS preference, persisted explicit choice, safe fallback if storage disabled; apply before paint. No palette switch by section.
- Hero: desktop editorial text ~60%, portrait and custom SVG graphic ~40%; mobile copy first, portrait second, actions wrap. Use approved photo optimized with dimensions and alt; local preview may use a labeled non-photo placeholder, public launch must have approved asset or separately approved omission.
- Full-name wordmark, same name in favicon/OG identity; proposed compact favicon uses initials for legibility only, not primary logo. Social preview 1200×630 with tagline, name, steel-blue accent and graphite background.
- GitHub: general profile link only. No contribution visualization, snapshot, API fetch or token.

## Final approval gate
All 12 choices approved individually. This consolidated document and PLAN.md/CONTENT.md are approval candidates; no production implementation or tests. Proposed numerical design tokens and light tokens need consolidated approval. Required public assets and facts listed in CONTENT.md. No resumption of excluded features without explicit scope change.


**Implementation checkpoint 2026-12-15:** Consolidated blueprint approved; details and remaining blockers tracked in CHECKLIST.md. This document retains the original planning context. No public launch approved.
