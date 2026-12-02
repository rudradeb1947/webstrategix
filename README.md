# WebStrategix

## V3 — real portfolio and motion layer

V3 replaces the fictional concept projects with shipped work (TrainifyHub, SpinDine, Sudhra) and adds a motion layer in `src/app/experience.css`, loaded after `premium.css`.

- **Portfolio**: `src/features/projects/data.ts` now holds real projects. New optional fields on `Project`: `sector`, `tagline`, `domain`, `accent` (brand colour for glows), `highlights`, and `stack` (grouped technologies). Screenshots live in `public/images/projects/*.webp`. Filter buttons only appear for categories that contain work.
- **Home hero** (`src/components/home-hero.tsx`, `src/app/hero.css`): a full-viewport hero that sits beneath the floating nav. Behind it are a drifting gold aurora, a masked grid, film grain and a cursor spotlight. The headline rises in word by word and the gold words shimmer. The right side is a 3D deck of the real project screenshots that tilts with the pointer, with floating capability chips. The stats come from the content repositories (number of projects, number of services). The entrance animation is pure CSS so it plays before hydration, and the global reduced-motion rule turns it off.
- **Projects page** (`src/components/work-hero.tsx`, `src/app/work.css`): uses the same atmosphere as the home hero (shared through `src/components/hero-kit.tsx`). A live preview panel cycles through the projects every 4.2 s with a progress line, pauses on hover or focus, and switches when you hover a row in the index. The stats are calculated from the project data. The filter is a segmented control with a sliding pill and per-category counts. Cards (`project-card.tsx` + `tilt.tsx`) tilt toward the pointer with a soft glare, and show their number and top technologies.
- **Home showcase** (`src/components/work-showcase.tsx`): project cards in browser frames. On desktop viewports at least 1024×760 they pin and stack, with earlier cards receding as the next arrives. Scale and shade are scroll-linked Motion values passed as CSS variables, so React doesn't re-render while scrolling. Smaller screens get a plain stacked layout.
- **Case studies** (`src/app/projects/[slug]/page.tsx`): an accent-tinted hero, a live-site link, a framed cover, "What we built" highlight cards and a grouped stack grid.
- **Smooth scrolling** (`src/components/smooth-scroll.tsx`): Lenis inertial wheel scrolling on the native document, so sticky positioning, `useScroll`, find-in-page and scroll restoration still work. Touch scrolling stays native. Lenis is disabled under `prefers-reduced-motion`, and open `<dialog>`s scroll natively.
- **Reveals** (`Reveal` and `AnimatedHeading` in `src/components/motion.tsx`): IntersectionObserver toggles `data-revealed`. CSS handles the blur-and-rise and the masked-heading transitions. The hidden state only applies under `html.js`, which an inline head script sets, so pages without JavaScript stay readable. Page heroes animate with pure CSS on first paint and never wait for hydration.
- **Details**: the header hides while scrolling down and returns on scroll up (and whenever focus is inside it). The nav and closing CTAs are magnetic for mouse pointers only. Primary buttons get a light sweep on hover. The capabilities band is an infinite marquee that pauses on hover. Reduced motion turns all of this off.

## V2 visual system

The existing Next.js architecture and all routes are retained. V2 introduces muted champagne gold (`#D6A83F`), expressive sans/serif typography, ivory editorial sections, a floating navigation frame, asymmetric portfolio compositions, and custom service illustrations. The supplied logo and project media remain unchanged.

Interactive additions are small client components:

- `src/components/hero-art.tsx`: custom SVG network with subtle spring-driven pointer depth. Touch and reduced-motion preferences disable pointer effects; no window listeners or animation-frame loops are required.
- `src/components/service-explorer.tsx` and `service-visualization.tsx`: six code-native capability diagrams, with focus and hover previews on desktop and visible individual graphics on mobile.
- `src/components/animated-counter.tsx`: one-time viewport-triggered counting, accessible final values, number/decimal/compact/currency formatting, custom suffixes, and stopped animation controls on cleanup. Counts come from `src/content/metrics.ts`; they describe published content, never company achievements.
- `src/components/process.tsx`: keyboard-operable process tabs and a process-page journey. An IntersectionObserver updates the active stage; Motion tracks the visual line without a React update on every scroll event. All stage descriptions and deliverables are present in static HTML.
- `src/components/capability-network.tsx`: the About-page strategy/creativity/technology diagram and explanatory controls.
- `src/components/growth-chart.tsx`: a typed SVG chart with exact point values, keyboard selection, a data table, and reduced motion. The homepage data in `src/content/chart-data.ts` is explicitly labelled **illustrative concept data**, never a performance claim or forecast.
- `src/components/project-impact.tsx`: renders only approved, verified metrics or verified chart series. Existing projects have no quantitative result data, so they retain their qualitative outcomes without fabricated figures. Numeric metric fields are optional and preserve the existing string-value contract.
- `src/lib/motion.ts` and `src/components/motion.tsx`: centralized easing/duration tokens, heading/section reveals, animated dividers, route transitions, and an article-scoped reading-progress line.

The V2 presentation layer is `src/app/premium.css`; the original base stylesheet remains in place. No new packages, backend, external fonts, scroll-hijacking libraries, or global application state were added. The Open Graph bitmap and favicon follow the refined gold palette. Core Web Vitals remain targets; no field-performance results are asserted.

A complete frontend for WebStrategix, built with Next.js App Router, React, TypeScript, Tailwind CSS v4, Motion, React Hook Form, and Zod. The production build statically generates the public pages into `out/`; Django, a database, and a contact provider are deliberately not connected.

## Deployment (Hostinger)

Hostinger's Git deployment copies a branch as-is; it cannot run `npm run build`. The workflow in `.github/workflows/deploy.yml` therefore builds on every push to `main`, with `NEXT_PUBLIC_SITE_URL=https://webstrategix.in`, runs the type check and `npm run verify`, and force-pushes only the finished `out/` folder to the `deploy` branch.

- In hPanel → Advanced → GIT, the repository must use the **`deploy`** branch, with `public_html` as the install path. That folder must be empty for the first deployment.
- Auto-deployment pulls `deploy` whenever the workflow updates it. Don't commit to `deploy` by hand.
- `public/.htaccess` is copied into the export. It forces HTTPS, redirects `/page` to `/page/`, serves `404.html`, and sets cache lifetimes. The hashed `/_next/static` assets are cached for a year; HTML and route payloads always revalidate.
- Optional: set a repository variable `CONTACT_EMAIL` (Settings → Secrets and variables → Actions → Variables) to publish a contact email.

## Run locally

Requires Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production build and local static preview:

```sh
npm run typecheck
npm run lint
npm run build
npm run verify
npm run preview
```

The preview serves `out/` on port 3000 by default (or another port if occupied). `next start` does not serve static exports; use `npm run preview`. Configure a static host to resolve `/path/` to `/path/index.html` and return `404.html` with HTTP status 404 for unknown URLs. Do not use a blanket SPA rewrite.

The build also runs `scripts/finalize-export.mjs`. It preserves the original output and adds dot-separated aliases for segment payloads that Next exports into nested directories on Windows. These aliases let ordinary static hosts serve the exact prefetch URLs requested by the client router. `npm run verify` checks their presence.

## Routes

- `/`, `/about`, `/services`, `/projects`, `/process`, `/insights`, `/contact`, `/privacy`, `/terms`
- `/services/digital-marketing`
- `/services/branding-creative-design`
- `/services/website-design-development`
- `/services/custom-software-solutions`
- `/services/seo-organic-growth`
- `/services/social-media-content`
- `/projects/trainifyhub`, `/projects/spindine`, `/projects/sudhra`
- `/insights/strategy-before-design`, `/insights/brand-consistency`, `/insights/build-for-what-comes-next`
- `/sitemap.xml`, `/robots.txt`, and a generated 404 page

## Configuration before publication

Copy `.env.example` to `.env.local`, supply the real `NEXT_PUBLIC_SITE_URL` and verified `NEXT_PUBLIC_CONTACT_EMAIL`, then rebuild. The default `https://webstrategix.example` is an explicit placeholder used for canonical URLs, structured data, and the sitemap. Do not publish with that placeholder.

Edit `src/config/site.ts` for verified phone, location, and social accounts. Blank values are intentionally omitted. The official supplied logo is copied unchanged into `public/branding/webstrategix-logo.jpg`. The hero monogram is a decorative illustration; the official logo remains the branding reference in navigation.

Review and approve the privacy and terms drafts with the business owner before launch. Hosting log practices and any future analytics or enquiry provider must be reflected in the privacy notice. This implementation does not add trackers or store enquiries.

## Content editing

- Projects: `src/features/projects/data.ts`, validated by the `Project` TypeScript interface in `types.ts`. Put media in `public/images/projects/`. Add a unique slug and categories; listing, filtering, case studies, gallery, related work, sitemap, and navigation are generated from the record. Set `sample: false` only for approved real work. Only verified metrics and approved testimonials render. No year or client identity is fabricated.
- Services: `src/features/services/repository.ts`. The same content feeds the homepage, dropdown, service landing, and unique detail pages.
- Articles: `src/features/insights/repository.ts`. Add typed sections with stable IDs for the table of contents. Search, category filtering, load-more, detail routes, and structured data use these records. Existing articles are original editorial content, not claims about client results.
- Team and testimonials: `src/content/company.ts`. Empty datasets do not show invented people or endorsements. Only approved testimonial records render.
- Artwork: original code-native SVG concept assets live in `public/images/`. `node scripts/create-artwork.mjs` regenerates these sample illustrations. These are fictional demonstrations, clearly labelled throughout. Replace them with approved original portfolio media when available.

Adding content requires a rebuild because this release is statically generated. Keep slugs unique and supply descriptive image alt text. Optional project media supports images and directly hosted video files with native playback controls. Use full/half/third layout hints for image composition.

## Future Django integration

Presentation reads typed repository functions, not database-specific responses. Replace the implementation of project, service, article, and settings repositories with server-side API fetching while preserving their contracts. A network implementation may require making repository callers async and switching from static export to a supported SSR host or rebuilding after content changes. Do not expose private credentials through public environment variables.

Suggested future endpoints:

```text
GET  /api/v1/projects/
GET  /api/v1/projects/{slug}/
GET  /api/v1/services/
GET  /api/v1/articles/
GET  /api/v1/site-settings/
POST /api/v1/contact/
```

`src/features/contact/service.ts` defines `Enquiry`, its Zod schema, `ContactService`, and the current `prepare` method. Replace or extend this boundary for a real secure POST implementation, including server validation, consent policy, spam controls, rate limits, and CSRF handling where appropriate. Introduce a separately typed sent result only after confirmed server delivery; never relabel email-draft preparation as message delivery.

`src/config/site.ts` contains future API origin configuration only. No HTTP client, authentication, backend, or administration panel has been added prematurely.

## Contact behaviour

The form validates the required name, email, project description, and acknowledgement, plus optional field lengths. Submission prepares text locally. With a configured email address, a separate action opens a prefilled email draft in the visitor's email application. With no configured address, the visitor can copy or download the enquiry and is told explicitly that nothing was sent. Draft content remains in React memory; the site does not persist it. Clipboard failures have an explicit fallback.

## Accessibility and motion

Semantic landmarks, skip link, visible focus indicators, real links, native dialog focus trapping, Escape support, focus return, arrow-key gallery navigation, labelled controls, reduced-motion handling, and native scrolling are included. The native cursor is preserved. Navigation uses Next.js default new-route scroll behaviour and browser back/forward restoration.

Fonts are packaged locally through Fontsource. Artwork has stable dimensions and below-fold images use lazy loading. Route chunks are generated by Next.js. Performance targets require measurement on the chosen host and real devices; no Core Web Vitals results are claimed.

## Verification limits

`npm run verify` checks exported HTML, metadata, all static internal links/assets, sitemap coverage, concept disclosures, and honest contact copy. It is not a substitute for testing menu, filters, form validation, keyboard interactions, and layouts in a browser. Before public launch, check 360px, 390px, 768px, 1024px, 1440px, and 1920px, including reduced motion and keyboard-only navigation.
