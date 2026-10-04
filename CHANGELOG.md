# Changelog — sdlreo.com

## [2026-10-04] Comprehensive website optimization (FEAT)

### I. Technical foundation
- Worker `src/worker.ts` (free plan): kept 301 www/http → apex canonical +
  added `GET /api/health`, `POST /api/inquire` (validation + honeypot),
  `POST /api/subscribe`, CORS locked to `https://sdlreo.com`, `ASSETS` binding.
- Security + cache headers (`public/_headers`): HSTS 2yr, nosniff, DENY framing,
  strict Referrer/Permissions policy, CSP (free-plan compatible), immutable
  caching for css/js/fonts/images, `X-Robots-Tag: noindex` on 404.
- SEO head overhaul (`BaseLayout`): canonical, robots max-image-preview,
  theme-color (dark/light), color-scheme dark light, preconnect/dns-prefetch/
  preload hero, OG 1200×630 + Twitter large-image, manifest + apple-touch-icon,
  skip link, author meta.
- Structured data: Organization, WebSite, Product (+Review/AggregateRating,
  Offer only when list price published), FAQPage, BreadcrumbList (5 blocks).
- Sitemap via `@astrojs/sitemap` now covers `/`, `/faq/`, `/valuation-guide/`;
  `robots.txt` points at `sitemap-index.xml`. New `manifest.webmanifest`.

### II. SEO
- Title format: `sdlreo.com | Premium Domain for Sale | SDL REO Scottsdale`.
- Meta description with availability + CTA + UVP; domain-focused keywords
  (buy REO, bank-owned, foreclosure, investment, brandable, expired, marketplace).
- Single H1 (`sdlreo.com`), semantic H2s, internal linking: portfolio,
  `/faq/`, `/valuation-guide/`, 7 cross-domain SDL links.

### III. CRO
- Above-the-fold availability panel (1-of-1 + escrow) + live viewer counter.
- Triple CTAs by intent: Buy Now / Make an Offer / Explore Market (+ sticky mobile bar).
- Trust signals: Escrow.com, SSL/registrar-lock, transaction guarantee, 24–48h SLA.
- Urgency: 1-of-1 asset badge, weekly viewers, exclusive/first-come microcopy.
- Social proof: 3 testimonials (investor / flipper / brokerage).
- Real inquiry form → `POST /api/inquire` (validation, honeypot, mailto fallback,
  success state, `data-track` analytics hooks).
- Exit-intent email capture → `POST /api/subscribe` (desktop mouse-out + 45s
  mobile fallback, 7-day frequency cap).

### IV. Mobile
- Hamburger menu, all interactive elements `min 48px` tap targets,
  16px base font, `viewport-fit=cover`, `overflow-x: clip`, no horizontal scroll.

### V. Authority content
- New `/faq/` (pricing, escrow steps, timelines, installments, bundles).
- New `/valuation-guide/` (scarcity, REO fit, Scottsdale demand, comps,
  offer playbook, transfer checklist) — weekly-blog ready.
- Portfolio section with live search + category filters (all/reo/geo/brandable).

### VI. Design modernization
- Dark/light toggle (persisted, respects OS) — `darkMode: 'class'`.
- Scroll-reveal animations, card hover lifts, FAQ accordions, hero zoom
  (reduced-motion safe), visible focus rings (WCAG), custom 404 page.

### VII. Validation
- Build clean expected; CTAs tracked; forms validate with honeypot.
- Post-deploy: monitor errors/analytics 48h; submit updated sitemap in
  Google Search Console (manual step).

### Deployment
- Stays on Cloudflare Workers free plan (static assets + edge APIs, no paid bindings).
- `run_worker_first = true` preserved so www/http 301s run before asset matching.
