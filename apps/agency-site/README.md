# Oasis Creative Studios — Agency Marketing Site

Multi-sector creative studio website built per approved living brief. **Not** a church-only agency.

## About

**Positioning:** Cutting-edge tech + design studio serving multiple sectors.

**Sectors:** Churches & ministries, service businesses, real estate, commercial properties, salon/spa/wellness.

**Offers:** Websites (starting at $2,500 to launch, plus about $250/mo care and hosting), digital presence strategy (starting at $1,500, one-time; an audit and a written 90-day roadmap the client can run or hand off, not monthly work), video campaigns (starting at $1,500, one-time, per campaign; edited from licensed b-roll and music, with voiceover and custom graphics, plus client footage; no on-location filming, no recurring posting), search visibility (from $750/mo plus $1,000 onboarding, 3-month minimum; the ongoing monthly work: Google Business Profile, reviews, listings, key pages, monthly report; no ranking guarantees). Starting-at prices live on the service cards. No pricing grid or tier menu.

**Voice:** Studio voice (we/Oasis), NOT founder-as-product. Primary CTA: "Start a project"

## Site Structure

- `/` — Homepage with capability statement, four offers with starting-at prices in a pinned scroll section, Cornerstone proof, CTA
- `/work` — Portfolio indexed by offer (Websites, Search visibility, Video campaigns, Strategy), plus an archive of sermon clips (not a current offer)
- `/how-we-work` — Build, integrate, publish, own — plus the four offers with full scope, starting prices and terms
- `/contact` — "Start a project" form (studio voice, collects name/email/sector/product/message)

## Design System

**Colors:**
- Paper (background): `#F6F1EA`
- Ink (text): `#0E141B`
- Oasis Green (primary): `#1A5C4A`
- Soft Clay (secondary/accents): `#C4A484`

**Typography:**
- Display/Headlines: Fraunces (via next/font/google)
- UI/Body: Geist Sans (via geist/font/sans)

**Motion:** Subtle scroll reveal (Framer Motion, 150-300ms ease-out, respects prefers-reduced-motion)

**Design direction:** Editorial warmth + product sharpness. Mechanisms inspired by Obys, basement.studio, Studio Size, HAS.WORKS, Studio Gruhl. NO WebGL walls, purple mesh, or glassmorphism.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** next/font/google (Fraunces), geist/font/sans (Geist Sans)
  - OFL licenses for the bundled Inter Tight, Albert Sans and Cormorant Garamond files sit next to them in `app/fonts/` and ship at `/licenses/OFL-InterTight.txt`, `/licenses/OFL-AlbertSans.txt` and `/licenses/OFL-CormorantGaramond.txt` (copies in `public/licenses/`).
- **Animation:** Framer Motion
- **Deployment:** Vercel-ready

## Proof Policy (CRITICAL)

**REAL artifacts only.** NO fake UI chrome, NO invented screenshots, NO decorative browser frames with fabricated content.

### Current proof (WIRED WITH REAL IMAGES):
- **Cornerstone Church** — Websites (current) + sermon clips (archive)
  - Website: Live site screenshots (homepage, sermons, about)
  - Archive: Sermon clip stills from August 2024 content packs
  - Images: `cornerstone-site-home.jpg`, `cornerstone-site-sermons.jpg`, `cornerstone-site-about.jpg`, `cornerstone-clip-01.jpg`, `cornerstone-clip-miracles.jpg`
- **Foster the City** — Video campaigns (current proof). Made for Cornerstone Church's Foster the City launch. English captions: `public/work/foster-the-city-launch.en.vtt`
  - Launch promo stills from real B-roll production
  - Images: `foster-the-city-still.jpg`, `foster-the-city-still-02.jpg`

### Empty cells:
- Search visibility
- Digital presence strategy

**All 7 image files** are referenced via `next/image` on homepage and Work page. Images should be placed in `public/work/` directory. See `public/work/README.md` for asset sources.

## What Was Removed

This build **replaces** PR #1's church-focused approach:
- ❌ Removed: SermonSearchFrame / PlanningCenterFrame fake UI components
- ❌ Removed: "Book a conversation with Zach" CTA
- ❌ Removed: zandcmesa@gmail.com contact
- ❌ Removed: Church-only positioning
- ❌ Removed: Pitch-deck language

## Contact Form

"Start a project" form on `/contact` page:
- **Studio voice** (not personal)
- **NO personal Gmail** publicly displayed
- Collects: name, email, sector (optional), product interest (optional), message
- **Action:** Currently client-side placeholder (console.log). Form UI ready for backend integration (Formspree, mailto fallback, or custom API route).

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation

```bash
cd apps/agency-site
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

Build MUST pass (tested before commit).

### Production

```bash
npm start
```

Runs production build locally.

## Deployment

**Production:** GitHub Pages via `.github/workflows/agency-site-pages.yml`, on push to `main` only. Serves oasisagency.is.

**Security headers:** `npm run build` also runs `scripts/gen-headers.mjs`, which writes `out/_headers` (HSTS, CSP with per-page script hashes, Permissions-Policy, frame denial). Only Cloudflare Pages reads `_headers`; GitHub Pages ignores it, so production gets none of these headers while it stays on GitHub Pages.

**Branch previews:** Cloudflare Pages project `oasis-agency` (no custom domain, previews only). `.github/workflows/agency-site-preview.yml` builds every non-main push and deploys it as a preview at `https://<branch>.oasis-agency.pages.dev` (slashes become dashes). It needs repo secrets `CLOUDFLARE_API_TOKEN` (Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`; without them it skips the deploy. Manual deploy from a logged-in machine:

```sh
npm run build
npx wrangler pages deploy out --project-name oasis-agency --branch <branch>
```

Never deploy `--branch main` to this project.

## Leak Ban (Hard Fail)

Site **must NOT** contain:
- Donated/founding-partnership/$0 economics
- Day-job/side-business framing
- Agent-team internal jargon / builder names as product
- "Zach Mesa" as product or CTA
- PR/process/"portfolio lab" language
- Internal workshop/brief ownership talk

## Success Criteria

✅ Site does not read as pitch deck, church-only agency, or one-founder shop  
✅ No fake chrome or invented UI  
✅ "Start a project" form present  
✅ Foster the City shown as current video campaign proof  
✅ Cornerstone cases structured without fake screenshots  
✅ `npm run build` passes  
✅ Multi-sector positioning clear  
✅ Studio voice throughout

## Content Notes

- Cornerstone naming OK for v1
- DO NOT invent Cornerstone screenshots
- Foster the City labeled as made for Cornerstone Church's Foster the City launch
- DO NOT invent Foster plot/stats
- Empty proof cells stay empty until real work ships

## Future Assets

When Cornerstone screenshots and Foster video stills are ready:
1. Add to `public/work/`
2. Update homepage and Work page to reference real media paths
3. Remove "Media coming" placeholders

## Contact

Agency studio — form at `/contact` for project inquiries.
