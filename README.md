# NDE: NoirDemons — the Reel

A continuous cinematic WebGL portfolio for **NDE: NoirDemons** (formerly Novexa): one scroll, ten scenes, one camera journey through a dark 3D film, ending in a black-and-white content page with products, site samples, templates, the Solve NCERT growth graph, a SaaS-vs-source comparison and plans.

- **Live film:** https://noir-demons.vercel.app/
- **Content page (dive):** https://noir-demons.vercel.app/#/dive
- **Contact:** nde.noirdemons@atomicmail.io — or DM at https://noir-demons.vercel.app/
- **Tagline:** Make the impossible useful.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5200/
npm run build      # production build into dist/
npm run preview    # serve the build locally
```

## The film

Ten chapters driven by one scroll and one camera: loader → hero → premise → impact → constellation → engine → keys vs drive → plans → vision → outro. After the outro, **Dive deeper** (or three downward scrolls at the end, or `/#/dive`) opens the content page.

The header also carries a **Skip to content** button that jumps straight to the dive page, skipping the film.

## Product catalogue

All entries live in `src/content/content.ts` (`PRODUCTS`, `PRODUCT_PITCH`) and appear in the film constellation, the dive grids, the agent page, the SEO copy and `llms.txt`. Numbering restarts inside each group.

### Top public products

| No. | Product | Category | Site |
| --- | --- | --- | --- |
| 01 | Solve NCERT *(Proprietary)* | Learning Systems | https://solvencert-novexa.vercel.app/ |
| 02 | Novexa | Idea Platforms | https://novexa-idea-validator.lovable.app/ |
| 03 | BlitzData *(Proprietary)* | Data & Analytics | https://blitzdata-novexa.lovable.app/ |
| 04 | EconoMind AI | Economic Intelligence | https://econo-mind-ai-novexa.lovable.app/ |

Only **Solve NCERT** and **BlitzData** are marked proprietary. All other products and samples are available for sale or rent.

### 3D service samples

| No. | Sample | Category | Site |
| --- | --- | --- | --- |
| 01 | The Legendary Arc Reactor | Interactive 3D Experiences | https://the-lgenedary-arc-reactor-nde.vercel.app/ |
| 02 | Woodcrest Co. | Commerce & Craft | https://woodcrest-co.vercel.app/ |
| 03 | Oakhaven Home | Interiors & Living | https://oakhaven-homes-co-nde.vercel.app/ |
| 04 | Aether Studio | Web Experiences | https://aether-studio-nde.vercel.app/ |
| 05 | KOKO Coconut Co. | Food & Beverage | https://koko-coconut-co-nde.vercel.app/ |
| 06 | Aven Serum | Beauty & Skin | https://aven-serum-nde.vercel.app/ |
| 07 | Asterion Builders | Real Estate & Construction | https://asterion-builders-nde.vercel.app/ |

### 2D site services

| No. | Site | Category | Link |
| --- | --- | --- | --- |
| 01 | Kissa Retreat | Wellness & Retreats | https://kissa-retreat-nde.vercel.app/ |
| 02 | GlossDrive Co. | Automotive Care | https://gloss-drive-co-nde.vercel.app/ |

The 3D group carries a disclaimer: all sample names are fictional, NDE owns the development and copyright of the samples, and any resemblance to real brands is coincidental.

## The Site Catalogue (templates)

Eight filmed site walkthroughs under `public/templates`, catalogued on the dive page. Each card has a **Reference this** button that opens the enquiry email with that build's name and absolute video URL pre-filled in the body.

| No. | Template | Category |
| --- | --- | --- |
| 01 | Residence 81804 | 3D Real Estate |
| 02 | Undine Bakehouse | Artisan Bakery |
| 03 | Open Water | Yacht Charter |
| 04 | REV Productions | 3D Film & Motion |
| 05 | True Climate | Home Comfort |
| 06 | Crema Club | Gelato & Dessert |
| 07 | Hotspots Realty | Property Discovery |
| 08 | Crossroads | Energy & Industrial |

Clips: `public/templates/template-01.mp4` … `template-08.mp4`, posters in `public/templates/posters/`. Live site URLs are not attached to these yet; add a `url` to a `TEMPLATES` entry when a build goes live.

## Solve NCERT growth

Re-coded Google Search Console chart (`src/components/SolveGraph.tsx`) with daily clicks (blue, left axis) and impressions (purple, right axis), hover tooltip on desktop and single-tap tooltip on touch.

- 31 Aug – 30 Nov 2026
- 911 total clicks · 13.7K total impressions
- 6.6% average CTR · 9.5 average position

Story: no advertisements, no social media, no promotions. In less than 3 months, with zero promotion, SolveNCERT grew the way genuinely useful things grow: shared once with a single struggling student who liked it, and soon every Class 9 student in his school started liking it.

## Plans

Two models, both watermark-free, negotiated by scope:

- **Own the source code (one-time):** Starter ₹10,000 · Business ₹20,000 · Pro ₹30,000 · Custom on request. Full code handover, deployed to your infrastructure, with post-launch support on higher tiers.
- **Run it as a service (SaaS, monthly):** Starter ±₹2,000 · Business ±₹6,000 · Pro ±₹10,000 · Custom on request. Hosting, updates, fixes and new features handled by NDE.

The comparative study on the dive page covers 13 decision points between the two, plus the plans section.

## Tech stack

- React 19 + TypeScript + Vite
- Three.js / @react-three/fiber / drei / postprocessing
- GSAP + ScrollTrigger, Lenis smooth scroll
- Zustand store
- Tailwind CSS v4 (utility layer) with hand-written CSS for the film HUD and dive page

## Project structure

```
src/
  components/        Header, HUD, overlays, DivePage, AgentPage, SolveGraph, CompareStudy, policies…
  content/           content.ts — products, pitches, templates, plans, nav, contact mail helpers
  lib/               policies, scroll, sound, policy copy
  store/             useReel.ts (zustand)
  styles/            film HUD, dive page, mobile, plans, overlays
  world/             scenes S01–S09, common 3D pieces, chapters, Rig, PostFX
public/
  shots/             product screenshots
  templates/         site walkthrough clips + posters
  models/            GLB assets
  images/            brand assets
  llms.txt           agent-facing site summary
```

## Editing content

`src/content/content.ts` is the single source of truth:

- `PRODUCTS` / `PRODUCT_PITCH` — every product and sample, its URL, colour, screenshot and `proprietary` flag.
- `TEMPLATES` — the Site Catalogue entries, video, poster and reference mail.
- `PLAN_GROUPS`, `DECISION_ROWS` — pricing and the source-vs-SaaS comparison.
- `NAV`, `FOOTER_LINKS`, `EMAIL`, `CONTACT_MAILTO`.

Adding an entry there updates the film orbit, dive grids, agent list and SEO copy together.

## Agent & SEO surface

- `AgentPage` renders a plain semantic version of the site for crawlers and AI agents.
- `public/llms.txt` summarises products, templates, plans and policies.
- `index.html` carries meta tags, Open Graph data and JSON-LD.
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`.

## Policies

Ten policy pages are served from the same app: Privacy, Terms, Refunds, SaaS Agreement, Digital Products, IP, Acceptable Use, Disclaimer, Cookies, Contact.

## Deployment

Vercel (`vercel.json`): Vite build, `dist` output, SPA rewrite of all routes to `index.html`.

## QA

```bash
npx tsc --noEmit
npm run build
node tools/qa/final-shots.cjs      # Playwright acceptance screenshots
node tools/qa/mobile-audit.cjs     # six-viewport audit
node tools/qa/capture-products.cjs # refresh product screenshots
```

Docs and metrics are in `docs/`.

---

NDE: NoirDemons, formerly Novexa. Products / Systems / Experiences / Collaborations.
