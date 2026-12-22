# Oasis Agency

## What this is

A digital agency serving churches and ministries. The owner works a full-time day job and has deep product/design/engineering chops and a faith background. The agency is being built nights/weekends as a path to generational wealth — something that can scale beyond a W-2 ceiling and eventually be inherited by the owner's children.

Reference the generational wealth project at `/Users/mesa/Claude/generational-wealth/CLAUDE.md` for full financial and life context.

## Agency concept

**Name:** Oasis (working name — likely final)
**Niche:** Churches and ministries of all sizes
**Positioning:** The agency that can actually build things. Faith-aligned, bold creative, real engineering depth. Not template managers.

The gap in the market: most church agencies (like the incumbent, Rose and Gold) can't solve technical problems. They're designers who wrap around third-party tools and hit walls. Oasis competes by being the "technical fixer" — someone who can build custom features, integrate platforms, and execute communications strategy, not just hand off a Squarespace site.

## Services

Oasis sells four things, to any sector, each shown on the site with a starting-at price (three decided Nov 28, 2026; Search visibility added Nov 29, 2026). Churches, ministries, and non-profits are called out as loved, not as a limit.

1. **Websites** — Custom-built, not a template. Two tiers (Dec 2026): a small-business custom site (hand-coded, up to 5 pages, single decision-maker, about 3 weeks) starting at $3,500, and an organization and multi-program site (WordPress custom block theme, information architecture and content migration, site-wide search, WCAG 2.1 AA verification, third-party integrations, multi-stakeholder review, live staff training, about 10 to 16 weeks) starting at $12,000, typical full rebuilds $15,000 to $25,000. Both plus $350/mo for managed hosting and Care (raised Dec 2026), month-to-month with 30 days' written notice. Each offer has its own page (`/websites/`, `/seo-ai-search/`, `/video-campaigns/`, `/digital-presence-strategy/`), copy in `apps/agency-site/content/offers.ts`. Monthly emails are a separate add-on, not shown on the homepage.
2. **Digital presence strategy** — The one-time plan: we audit how the business shows up online, map what is holding it back, and write a 90-day roadmap in priority order that the client can run themselves or hand to anyone (their team, their web person, or us). Starting at $1,500, one-time. Not monthly work.
3. **Video campaigns** — Short promo/campaign videos edited from licensed b-roll and music, with recorded voiceover and custom graphics (e.g. logo end cards), plus the client's own footage when it meets our quality standard. No on-location filming, no recurring social posting. Starting at $1,500, one-time, per campaign. Proof: Foster the City (b-roll, edit, music, voiceover, end-card logos), made for Cornerstone Church's Foster the City launch; its loop runs on the homepage Video card.
4. **SEO & AI search** (renamed from Search visibility Nov 30, 2026; form submissions carry "SEO & AI search" since Dec 2026) — The ongoing monthly work we do for the client. "Show up in Google and in AI answers." Local search care for one location on any site (Wix, Squarespace, WordPress or ours): Google Business Profile, a steady review habit, listings and key-page cleanup so Google, Bing and AI tools can find and trust the business, plus a short weekly report (every week, quiet weeks included) covering the fixes made, problems found and how they were fixed, and trends. No ranking guarantees. From $750/mo plus a $1,000 onboarding fee, 3-month minimum. Research and scope: `seo-ai-search-research.md` (outside the repo).

AI agent workers and social media retainers are not sold. The `/work` page is removed for now (Nov 30, 2026: not enough case studies yet); restore it from git when there is more proof. Foster the City stays as video proof on the homepage card. Brand and logo design is not an offer. No pricing grid or tier menu on the site, apart from the two Websites tiers (Dec 2026).

Church-specific capabilities (Planning Center / Church Center integration, sermon search, email and text campaigns) live inside Websites and Strategy rather than as separate product lines.

## First prospect: Cornerstone Church

Brother-in-law (senior pastor) is open to it but can't decide alone — needs a church council pitch. To win:
- Have something real to show them (demo or proposal)
- Demonstrate their specific pain points are solved: sermon search, two-website experience, email/text
- Assure existing systems won't break during transition

Do not assume this is a locked client. Treat it like a warm prospect that needs a proper pitch.

## Service model

Decided Nov 28, 2026 (fourth offer Nov 29): four standalone offers with starting-at prices (see Services), not tiers.
- Recurring revenue: website care ($350/mo, month-to-month) and SEO & AI search ($750/mo + $1,000 onboarding, 3-month minimum).
- Project revenue: website launch ($3,500+ small business, $12,000+ organization), digital presence strategy ($1,500, one-time), and video campaigns ($1,500+ per campaign).
- Add-on: monthly emails for website clients, quoted separately.
- Scope and final price are confirmed with each client before work begins.

When adjusting prices, anchor to what comparable clients actually pay today (e.g. what a mid-size church pays Rose and Gold per month, and what they get for it).

## Tech decisions

- **Client work:** Custom/headless Next.js for complex builds; Planning Center API for integrations; flexible per client
- **Agency website:** Next.js (custom code) — the site itself is a portfolio piece. Design system and block kit documented in `apps/agency-site/DESIGN.md`; every block renders on `/system`.
- **Staffing:** Solo nights/weekends. No contractors until demand exceeds capacity.

## Agency website goals

- Launch as credibility play — somewhere to send warm leads
- Progressively add: SEO, discovery call booking, service pages with case studies
- Tone: Bold modern design chops + warmth + faith-aligned. Shows that churches would get a premium, visually sophisticated product from someone who understands them.

## How Claude should help in this project

1. **CLAUDE.md and project structure** — Keep this file current as decisions are made. Flag when something here becomes stale.
2. **Service model** — Help refine the four offers and their prices. Anchor to real client budgets, not guesses.
3. **Technical solutions** — Build out the "robust solutions" for each service. Actual code, not descriptions.
4. **Website** — Build the agency's Next.js site. This is a portfolio piece and should look exceptional.
5. **Pitch materials** — Help design the Cornerstone Church pitch when it's time.
6. **Business planning** — Connect decisions back to the generational wealth goal. Don't let this drift into hobby territory.

## Communication preferences

- Direct. No coddling.
- Think in product/systems terms.
- Make recommendations, not option lists.
- Faith matters here — don't treat it as a soft variable.
- Flag when a decision feels emotionally driven vs. strategically sound.
