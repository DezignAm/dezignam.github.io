# Content checklist

Everything that still needs real content or a decision before launch.
Placeholders are written as `[[like this]]` in the content files and show on the
site with a dashed amber outline. Run `npm run check:content` for the live list
(61 at the time of writing).

## 1. Company facts — `src/content/site.json`

- [ ] What makes DezignAm different (one sentence, end of `about`)
- [ ] City (`location.city`)
- [ ] Social profile URLs: LinkedIn, X, Instagram, GitHub, YouTube — links only
      appear on the site once a real URL replaces the placeholder
- [ ] Stats: projects delivered, clients served, people using your software
      (real numbers only — or remove a stat you'd rather not show)
- [ ] Vision statement
- [ ] Founding story
- [ ] Careers: culture paragraph and three benefits

## 2. People — `src/content/team.json`

- [ ] Names, roles, photos (put images in `public/team/`) and LinkedIn URLs.
      Add or remove entries as needed.

## 3. Clients & partners — `src/content/clients.json`

- [ ] Replace the three placeholders with real organisations
- [ ] For each logo: set `logo` **and** `logoPermissionConfirmed: true` only after
      the organisation has agreed in writing. Without permission the name is shown
      as text.

## 4. Case study — `src/content/case-studies.json`

- [ ] Client name for the Life in the Spirit Seminar project (confirm they're
      happy to be named)
- [ ] Two measurable results (downloads, active readers, completion rate…)
- [ ] Testimonial, name and title — with written permission to publish

## 5. Products — `src/content/products.json`

- [ ] Status: currently **Coming soon**. Change to `Live` at launch
- [ ] Store links: `links.googlePlay`, `links.appStore`, `links.web`
- [ ] Official store badges (see README → Store badges)
- [ ] Optional: more screenshots in `public/products/life-in-the-spirit-seminar/`

### Library Management System

- [ ] Status is **Beta** — confirm, or change to `Live` once a deployment is in production
- [ ] Screenshots: the product page uses an illustration because the existing
      build carries a client's name and branding. Capture screenshots from a demo
      deployment with neutral branding (sample library name, demo data) and add
      them to `screenshots` in `products.json`
- [ ] Review the generic copy, features and FAQs; it names Remita (the payment
      integration that exists today) — adjust if you'd rather say "payment gateway"
- [ ] Optional: pricing or licensing information, and a public demo link (`links.web`)
- [ ] Optional: a case study, if the client agrees to be named

### Image Renamer (AGIS)

- [ ] Confirm AGIS is happy to be named publicly as the client (the page says it
      was built for AGIS and the FCTA Department of Land Administration)
- [ ] Attribution: the original proposal to AGIS was issued by VirtuSync
      International. Confirm DezignAm can present Image Renamer as its own work, or
      add a credit (e.g. "delivered with VirtuSync International")
- [ ] Status is **Live**. Confirm it is in use at AGIS
- [ ] Screenshots use an illustration (real scans contain personal data). Optional:
      add screenshots of the app window running on sample, non-personal documents
- [ ] Optional: measured results (documents processed, time saved). Don't use the
      proposal's "up to 80%" target unless it has been measured
- [ ] Optional: a case study, and AGIS in `clients.json` (logo only with written permission)

## 6. Blog — `src/content/blog/`

- [ ] The three posts are **drafts** (labelled on the site, `noindex`, left out of
      the sitemap). Review, add an author, and set `draft: false` to publish —
      or delete them.

## 7. Legal — `src/content/legal/` (all are templates)

- [ ] Registered legal name and address
- [ ] Effective dates
- [ ] Service providers actually used (hosting, email, spam protection, analytics)
- [ ] Data retention period
- [ ] Governing law / jurisdiction
- [ ] Before each app release, re-check its privacy policy still matches what the
      app does (Life in the Spirit Seminar: no ads or analytics, Flutterwave for giving)
- [ ] Have all legal pages reviewed (ideally by a legal adviser), then add
      `reviewed: true` to each file's front matter to remove the "Template, not
      yet reviewed" notice
- [x] Life in the Spirit Seminar app privacy policy (final, published 5 December 2026)
- [x] Go On app privacy policy (published 23 December 2026)

## 8. Proposed copy to review (not placeholders, but written for you)

- [ ] Tagline: "Software that solves real problems."
- [ ] Home hero sentence, section intros and call-to-action text
- [ ] Mission statement and the four values (`site.json`)
- [ ] Service descriptions, included items and deliverables (`services.json`)
- [ ] Process stages and "What you can expect" (`src/lib/nav.ts`, `src/app/process/page.tsx`)
- [ ] Contact form budget ranges in naira (`src/lib/inquiry.ts`)
- [ ] Product description, features and FAQs for Life in the Spirit Seminar

## 9. Setup before going live

- [ ] Contact form: create a Formspree (or similar) form and set the `FORM_ENDPOINT`
      repository variable — until then the form opens the visitor's email app
- [ ] Optional: custom domain `dezignam.com` (see README → Deployment)
- [ ] Optional: Plausible domain (`PLAUSIBLE_DOMAIN` repository variable)
- [ ] AdMob: replace the comment in `public/app-ads.txt` with your app-ads.txt line
      (only needed if you use AdMob)
- [ ] Send a real test inquiry after deploying
