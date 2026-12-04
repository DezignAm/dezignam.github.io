# DezignAm website

Marketing website for DezignAm — products, services, case studies, careers,
insights and contact. Built with **Next.js 16 (App Router)**, **TypeScript** and
**Tailwind CSS 4**. The whole site is exported as static files and hosted on
**GitHub Pages**; there is no server code.

## Quick start

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (all pages pre-rendered) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run check:content` | List every `[[placeholder]]` still in the content |

## Project structure

```
src/
  app/                 Routes (one folder per page)
    page.tsx           Home
    products/          Products list + [slug] detail
    services/          Services overview + [slug] detail
    work/              Case studies list + [slug] detail
    clients/ about/ process/ careers/ contact/
    blog/              Insights list + [slug] post
    legal/             privacy, terms, cookies, privacy/[app]
    not-found.tsx      404 page
    sitemap.ts robots.ts
  components/          UI building blocks (ui, blocks, header, footer, seo…)
  content/             All site content — edit these, not the components
  lib/                 Content loading, SEO helpers, navigation, form config
public/
  brand/               Logo files (from the DezignAm logo kit)
  products/            Product screenshots
  og.png               Social share image (1200×630)
  app-ads.txt          AdMob authorised sellers file
```

## Editing content

All content lives in `src/content/`. Rebuild (or restart `npm run dev`) after
editing.

**Placeholders:** wrap anything not yet known in double brackets, e.g.
`"value": "[[Number]]"`. The site shows it with a dashed amber outline, and
`npm run check:content` lists them all. Links (social profiles, store links,
client websites) whose value is a placeholder are hidden automatically.

### Company details — `site.json`
Name, tagline, description, contact details, social links, stats, mission,
vision, story, values and careers text.

### Products — `products.json`
Each product gets a card on `/products` and a page at `/products/<slug>`:

```jsonc
{
  "slug": "my-app",                         // URL: /products/my-app
  "name": "My App",
  "categories": ["Mobile app", "Productivity"],   // used by the filters
  "platforms": ["Android", "iOS", "Web"],         // used by the filters
  "status": "Live",                         // "Live" | "Beta" | "Coming soon"
  "short": "One sentence.",
  "long": ["Paragraph one.", "Paragraph two."],
  "features": [{ "title": "…", "text": "…" }],
  "links": { "googlePlay": "https://…", "appStore": null, "web": null },
  "screenshots": [{ "src": "/products/my-app/home.png", "alt": "Describe the screen" }],
  "faqs": [{ "q": "…", "a": "…" }],
  "privacyPolicySlug": "my-app",            // page: /legal/privacy/my-app — or null

  // Optional
  "applicationCategory": "BusinessApplication", // schema.org category
  "free": true,                             // adds a zero-price offer to structured data
  "audience": "Who it is for",
  "customisation": ["What each organisation can configure…"],
  "highlights": ["Further capabilities…"],
  "cover": { "src": "/products/my-app/cover.svg", "alt": "…" }, // illustration instead of a screenshot
  "cta": { "label": "Request a demo", "href": "/contact?service=…" }
}
```

Products sold to organisations (like the Library Management System) usually set
`customisation`, `cta` and a `cover` illustration, have no store links, and use
`privacyPolicySlug: null` — each organisation publishes its own privacy notice
for its deployment.

Put screenshots in `public/products/<slug>/` (PNG/JPG at full resolution —
Next.js serves resized AVIF/WebP automatically). Every product needs a privacy
policy: add `src/content/legal/apps/<privacyPolicySlug>.md` (copy the existing
one). The app privacy page is generated automatically and added to the sitemap.

### Clients & partners — `clients.json`
`relationship` is `"client"` or `"partner"`. **Logos are shown only when both
`logo` is set and `logoPermissionConfirmed` is `true`**; otherwise the name is
shown as text. Put logo files in `public/clients/`.

### Case studies — `case-studies.json`
Problem, approach steps, results, tech stack and an optional testimonial.
`productSlug` links the case study to a product page.

### Team — `team.json`
Name, role, optional `photo` (e.g. `/team/ada.jpg` in `public/team/`) and
`linkedin`.

### Open roles — `jobs.json`
Add `{ "slug", "title", "location", "type", "summary" }` objects. With an empty
list, Careers shows "No open roles — send your CV".

### Blog posts — `blog/*.md`
One Markdown file per post; the filename is the URL slug.

```markdown
---
title: Post title
description: One-sentence summary for cards and search results.
date: 2026-10-01
author: Ada Lovelace
tags: [Mobile, Performance]
draft: false
---

Post body in Markdown…
```

Posts with `draft: true` are labelled "Draft", get `noindex`, and are left out
of the sitemap.

### Services — `services.json` · Process — `src/lib/nav.ts` · Legal — `legal/*.md`

## Environment variables

See `.env.example`. Set them in `.env.local` locally. In production the deploy
workflow reads them from repository **variables** (Settings → Secrets and
variables → Actions → Variables).

| Variable | Workflow variable | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `SITE_URL` | Base URL for canonical links, sitemap and structured data (defaults to the GitHub Pages URL) |
| `NEXT_PUBLIC_BASE_PATH` | set automatically | Sub-path the site is served from: empty for the live site at <https://dezignam.github.io> and on a custom domain, `/<repo>` for a project site |
| `NEXT_PUBLIC_FORM_ENDPOINT` | `FORM_ENDPOINT` | Contact form endpoint that accepts a JSON POST, e.g. [Formspree](https://formspree.io). Without it the form opens the visitor's email app with the message filled in |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | `PLAUSIBLE_DOMAIN` | Enables cookieless Plausible analytics |

## Deployment (GitHub Pages)

The site is live at <https://dezignam.github.io>, from the
`DezignAm/dezignam.github.io` repository. Every push to `main` builds the site and publishes the `out/` folder through
`.github/workflows/deploy.yml`. Repository **Settings → Pages → Source** must be
**GitHub Actions**.

To serve it from `dezignam.com`: add the domain under **Settings → Pages →
Custom domain**, create the DNS records GitHub shows, set the `SITE_URL`
variable to `https://dezignam.com`, and re-run the workflow (the base path
becomes empty automatically).

To preview the static build locally: `npm run build && npx serve out`.

## Store badges

The product pages currently show plain "Google Play — coming soon" / "App
Store — coming soon" labels. Before launch, download the official badge
artwork and follow each brand's rules:

- Google Play: <https://play.google.com/intl/en_us/badges/>
- App Store: <https://developer.apple.com/app-store/marketing/guidelines/>

Save them as `public/badges/google-play.svg` and `public/badges/app-store.svg`
and use them in `StoreButtons` (`src/components/blocks.tsx`).

## Quality checks

- Accessibility: semantic landmarks, skip link, visible focus styles, labelled
  form fields with linked error messages, alt text, WCAG AA colour contrast.
- SEO: unique titles and descriptions, canonical URLs, Open Graph and Twitter
  cards with a generated share image, `sitemap.xml`, `robots.txt`, and JSON-LD
  (Organization, SoftwareApplication, BreadcrumbList, Article).
- Light and dark mode, following the visitor's system setting, with a toggle.

## Technical notes

- `next.config.ts` uses `output: "export"`. Static export has no image
  optimisation server, so `src/lib/image-loader.ts` serves images as-is and adds
  the base path; `robots.ts` and `sitemap.ts` are marked
  `force-static`.
- Read `node_modules/next/dist/docs/` before upgrading — Next.js 16 changed
  several APIs (e.g. `params` is a Promise; `<Image priority>` is deprecated in
  favour of `loading="eager"` / `fetchPriority`).
