# PIONEERS Run Crew — Website & CMS Monorepo

Official website and content management system for **PIONEERS Run Crew** ([pioneersrc.com](https://pioneersrc.com)).

## Architecture Overview

* **DNS & Hosting:** Cloudflare DNS & Cloudflare Pages (`output: 'static'`)
* **Frontend:** [Astro](https://astro.build) + Tailwind CSS v4 (`Bebas Neue` display + `Plus Jakarta Sans` body, Black / Deep Navy / Electric Cyan `#00D4FF` palette)
* **CMS:** [Sanity](https://www.sanity.io) (Hosted Studio at `pioneersrc.sanity.studio`)
* **External Store:** Links directly to [PYNRS × PIONEERS Run Crew](https://pynrs.com/pages/pioneers-run-crew)

## Repository Structure

```text
pioneersrc/
├── frontend/                  # Astro static frontend (deployed to Cloudflare Pages)
│   ├── src/
│   │   ├── components/        # Navbar, Hero, BannerPhoto, PhotoStrip, WeeklyRunPreview, etc.
│   │   ├── data/              # crewData.ts local static fallback
│   │   ├── layouts/           # Layout.astro
│   │   ├── lib/               # Sanity client, GROQ queries, Markdown helper
│   │   ├── pages/             # index, events, about, leadership, gallery, give, contact
│   │   └── styles/            # global.css Tailwind v4 theme
│   ├── public/                # Logos, favicon, and web-optimized community photos
│   └── astro.config.mjs
│
└── studio/                    # Sanity Studio v3 (deployed to pioneersrc.sanity.studio)
    ├── schemas/               # siteSettings, announcementBanner, crewEvent, leader, pillar, milestone, testimonial, galleryPhoto, faq
    ├── data/                  # seed.ndjson
    ├── scripts/               # seed.mjs
    ├── sanity.config.ts
    └── sanity.cli.ts
```

## Quick Start (Development)

### Frontend (`http://localhost:4322`)
```bash
cd frontend
npm install
npm run dev
```

### Sanity Studio (`http://localhost:3333`)
```bash
cd studio
npm install
npm run dev
```

## Deployment

* **Frontend (Cloudflare Pages):**
  * Root directory: `frontend`
  * Build command: `npm run build`
  * Output directory: `dist`
  * Environment variables: `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET=production`
  * Connect a Sanity Webhook to a Cloudflare Pages Deploy Hook for automatic rebuilds on content publish.
* **Studio (Sanity Hosted):**
  * `cd studio && npx sanity deploy`
