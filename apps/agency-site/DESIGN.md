# Oasis Design System

The rulebook for the Oasis site. Every token lives in `app/globals.css`. Every block renders on `/system` (not linked from the nav) so you can review the kit in one scroll.

## Tokens

### Color

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F6F1EA` | Background |
| `ink` | `#0E141B` | Text, dark surfaces |
| `accent` | `#DB8A12` (Saffron) | The one accent. CTA fill, eyebrow dots, selection, accent text and focus on dark. See the recipe below |
| `accent-hover` | `#CF7F0E` | CTA fill on hover (a step darker) |
| `accent-deep` | `#C67400` | The same saffron, deeper, for non-text on paper or card that must hold 3:1: focus ring, progress, active tag, link underlines, field focus |
| `soft-clay` | `#C4A484` | Warm secondary, ticker dividers. Decorative only: 2.1:1 on paper, never body text |
| `clay-text` | `#805B37` | Clay for text (notes, form errors): 5.4:1 on paper |
| `ink-muted` / `ink-subtle` | ink 70% / 64% (`#545659` / `#626466` on paper) | Secondary and tertiary text on paper: 6.5:1 / 5.3:1 on paper, 6.7:1 / 5.5:1 on card |
| `on-dark` / `on-dark-muted` / `on-dark-subtle` | paper 100% / 70% / 58% | Text on ink or video: 16:1 / 8.4:1 / 6.1:1 on ink. Over video, text sits on a scrim; checked by pixel sampling |
| `line` / `line-dark` | ink 12% / white 22% | Hairlines on paper / on ink or video |
| `card` | white 55% | Card surface on paper |
| `field` | white 60% | Form field fill on paper (`ContactForm` light) |
| `popover` | `#FFFFFF` | Select menu popup on paper (`SelectMenu` light) |

#### Dark mode

The site follows the OS or browser preference (`prefers-color-scheme`). There is no toggle and no script: `<meta name="color-scheme" content="light dark">` (the `viewport` export in `app/layout.tsx`) and `color-scheme: light dark` on `:root` opt out of Safari's Adaptive Dark Mode, so the browser shows our palette instead of inverting the light one. Light mode is untouched: every light value above stays where it is, and the dark values live in one `@media (prefers-color-scheme: dark)` block in `globals.css`.

How it works: tokens describe roles, so in dark mode the paper-role tokens flip (paper becomes the dark base, ink becomes warm light text) and components need no `dark:` classes. Surfaces that are dark in both schemes (`.bg-ink`, `.pin:bg-ink`, `.surface-video`: the hero, ink bands, ink panels, the pinned services card, the dark select popup) restore the light token set, so they render exactly as in light mode and keep brand ink `#0E141B`. `.bg-accent` keeps the ink label. Surfaces step in one temperature, all mixed from ink and paper: the ink band is recessed, the base sits one step up, cards and popups one step above that.

| Token (dark) | Value | Use and contrast |
| --- | --- | --- |
| `paper` | `#1C2127` | Base: page and every paper section. Ink with 6% paper. 1.14:1 against the ink band (OKLCH L 0.245 vs 0.189), a clear step |
| `ink` (bands) | `#0E141B` | Unchanged inside `.bg-ink` and the hero: Statement, Price and terms, proof panels, services card |
| `popover` | `#272B31` | Elevated solid: the light select popup. Base with 5% paper |
| `card` / `field` | paper 4.5% / 5% | Elevated translucent: cards, form fields (about `#262B31` on base) |
| `ink` (text) | `#F6F1EA` | Text: 14.4:1 on base, 12.7:1 on card and popover |
| `ink-muted` / `ink-subtle` | paper 70% / 64% | 7.8:1 / 6.7:1 on base, 7.0:1 / 6.1:1 on card and field |
| `accent-deep` | `#DB8A12` | The accent itself: focus ring, progress, active tag, underlines, field focus. 5.9:1 on base, 5.2:1 on card |
| `clay-text` | `#D8AE88` | Clay text lifted in OKLCH lightness only (0.50 to 0.78, hue 64, chroma 0.071): 8.0:1 on base, 7.0:1 on card |
| `line` | paper 12% | Hairlines on base and cards. Lists keep rules between items only |
| `glass-paper` | base 78% + blur | The scrolled header and inner-page header: warm light text and wordmark |
| `--lift-line` / `--shadow-lift` | paper 24% / deep ink 60% shadow | Lift hover border and shadow |

Unchanged in dark: `accent` and `accent-hover` (CTA pills keep the ink label, 6.75:1), `on-dark` tokens, `line-dark`, `glass`, `soft-clay` (6.9:1 on base), the selection (accent with ink text) and the skip link. The footer glow drops to about half strength so it stays a faint wash. Next's default 404 styles are pulled onto the base and text tokens. Native controls (select option lists, autofill, scrollbars) follow the declared scheme.

Rule: a new color is a token with a light value in `@theme` and, if it sits on paper, a dark value in the dark block. If it sits on a surface that is dark in both schemes, add it to the restore list too.

#### Accent recipe (Saffron)

One accent points at the next step. Paper, ink and clay stay the neutrals. Spring (`#8FCDB0`) and oasis-green (`#1A5C4A`) are retired: imagery uses ink and paper tints with accent marks, so the site has one accent.

- **CTA pills** (paper and ink alike): accent fill, ink label, ink arrow circle with a paper arrow. Hover `accent-hover`. Never paper or white type on the fill. On paper the fill is 2.44:1; the ink label (6.75:1) identifies the button, so the edge doesn't need 3:1.
- **Eyebrows** (12px, need 4.5:1): on paper, ink words with an accent dot (decorative); on ink, accent words and dot (`Eyebrow tone="paper"`). Over video (the hero) it is paper words with an accent dot.
- **Progress** (`ServicesScroll`, on paper): `accent-deep` fill and handle on the ink 12% track; the active tag gets an `accent-deep` border, ink text.
- **Links**: on paper, ink text with an `accent-deep` underline (`Button variant="ghost"`); on solid ink, accent text, underlined (`ghostOnDark`). On glass or video, paper text with an accent underline.
- **Focus**: one global `:focus-visible` rule, 2px outline with a 2px offset showing the surface. It reads `--focus-ring`: `accent-deep` by default and on `bg-paper` / `glass-paper`; the accent on `bg-ink` (6.75:1). Over video (`surface-video`: the hero and the header while it sits on it) the backdrop runs from ink to mid grey, where saffron alone drops to about 2.6:1, so the 2px offset gap is filled with paper (a box-shadow): saffron ring outside, paper band inside, the same look as on paper, and the paper band holds 3.9:1 or more over the whole hero. Components don't set their own rings. Form fields show focus with their border instead: `accent-deep` on paper, accent on dark.
- **Selection**: accent background, ink text (6.75:1). **Footer glow**: a faint accent wash. **Favicon**: accent mark on an ink square.
- **Illustrations** (decorative, `aria-hidden`): accent throughout. Strategy dot grid, Search map pins and the "AI answer" label sit on ink; the Strategy roadmap rules and number dots (ink numerals, 6.75:1) sit on its paper card.
- **Never**: the accent as a large surface (hero, sections, cards stay paper / ink / imagery), or as text on paper or card (neither variant reaches 4.5:1 there).

| Pairing | Ratio | Use |
| --- | --- | --- |
| Ink on accent `#DB8A12` | 6.75:1 | CTA labels, selection |
| Ink on hover `#CF7F0E` | 5.90:1 | CTA labels on hover |
| Accent on ink | 6.75:1 | AA text on dark; focus on dark |
| Accent on paper | 2.44:1 | Decorative only (pill fill, eyebrow dots, rules) |
| Accent on card | 2.61:1 | Decorative only |
| Deep `#C67400` on paper | 3.17:1 | Focus, progress, active tag, underlines, field focus |
| Deep `#C67400` on card | 3.39:1 | Same, on card |
| Deep `#C67400` on ink | 5.20:1 | Fallback ring if a dark surface isn't marked |
| Paper on accent | 2.44:1 | Never |

Utilities: `glass` (white 12% + 12px blur), `glass-paper` (paper 72% + blur, the scrolled header), `glass-ink` (ink 40% + blur), `hairline`, `hairline-dark`, `lift` (hover lift + shadow).

Rule: never use raw hex or arbitrary opacities in components. If you need a new color, add a token.

### Typography

Inter Tight for everything. Hermione (a local serif, `app/fonts/hermione.woff2`) for the footer wordmark and metric numbers only.

| Utility | Size / line-height / tracking / weight | Use |
| --- | --- | --- |
| `text-display-xl` | clamp(3rem, 7.5vw, 7.5rem) / 0.95 / -0.03em / 600 | Hero, page titles, CTA band |
| `text-display-l` | clamp(2.5rem, 5vw, 5rem) / 1 / -0.025em / 600 | Section headlines, statements |
| `text-display-m` | clamp(2rem, 3.5vw, 3.25rem) / 1.05 / -0.02em / 600 | Card titles, brand row |
| `text-heading` | clamp(1.375rem, 1.8vw, 1.75rem) / 1.2 / -0.01em / 600 | Sub-headlines, quotes, form titles |
| `text-body-l` | 1.25rem / 1.5 | Lead paragraphs |
| `text-body` | 1.0625rem / 1.6 | Default |
| `text-body-s` | 0.9375rem / 1.5 | Captions, meta, form help |
| `text-eyebrow` | 0.75rem / 1 / 0.12em uppercase / 500 | Labels, badges, ticker |
| `text-metric` | Hermione 400, clamp(3rem, 5vw, 5.5rem) / 1 / -0.01em tabular | Numbers |
| `text-wordmark` | Hermione 400, size set by `FitText` to fill the container | Footer wordmark only |

Rules: one display-xl per page. Headlines get `SplitText`, never a plain fade. Body copy maxes at about 60 characters per line (`max-w-xl` or `max-w-2xl`).

### Shape

`rounded-sm` 12px inputs. `rounded-md` 16px cards. `rounded-lg` 20px media and large cards. `rounded-pill` buttons and badges. No other radii.

### Elevation

Flat and line-based.

0. Hairline border only. Default for cards on paper.
1. Glass. Badges and panels sitting on video or imagery.
2. Lift. `lift` utility: 2px up (`translate`, so it composes with `Reveal`), the lift shadow and a firmer hairline, 200ms `ease-crisp`, on hover-capable fine pointers and on keyboard focus inside the card. Interactive cards only. The `/websites/` proof panel (`.proof-frame`) lifts the same way, driven by its link, since the panel itself isn't a link. No translate under reduced motion or Pause motion.
3. Overlay. The mobile menu. Full paper.

No drop shadows anywhere else.

### Motion

Durations: `--dur-fast` 200ms (color changes), `--dur-base` 550ms (reveals, hovers, header), `--dur-slow` 900ms (hero headline, count-ups), ticker 28s.

Easings: `ease-out-expo` cubic-bezier(0.16, 1, 0.3, 1) for reveals and layout moves. `ease-swap` cubic-bezier(0.25, 1, 0.33, 1) for the nav text swap. `ease-arrow` cubic-bezier(0.12, 0.75, 0.4, 1) for the arrow button. `--ease-crisp` cubic-bezier(0.22, 1, 0.36, 1) for page transitions, the nav highlight and card lift. Rail uses a spring (stiffness 120, damping 30).

Stagger: 60ms per word, 80ms per card or list item.

Rules:
- Reveals run once. Nothing re-animates on scroll back.
- Text reveals from a clipped bottom edge (`SplitText rise`). Each word's mask clips only the bottom (`clip-path: inset(-0.25em -0.2em 0 -0.2em)`), never the sides: negative tracking ends a word's box inside its last glyph's ink, so `overflow: hidden` would shave the right edge of letters like k, r and s. Blocks fade up 24px (`Reveal`). Images settle from 125% (`MediaReveal`).
- Primary nav: one pill slides (160ms, clip-path only) to the hovered or keyboard-focused link and rests on the current page (`aria-current`); ink 6% on paper, ink 30% over the hero video. The arrow button exchanges arrows along a 45° diagonal and ends centered. `HoverSwapLink` (text swap) stays in the kit but is no longer in the header.
- Page transitions: a 200ms crossfade. `@view-transition` covers full page loads; `ViewTransitions` (in the root layout) runs `document.startViewTransition` around client-side `next/link` routes. Shared names are set at click time only: the clicked offer card's title (`data-vt-name`, from `vtOfferName`) morphs into the offer page `h1`. Never put a static `view-transition-name` in CSS. Off under reduced motion and Pause motion.
- Scroll-linked motion is limited to `StatementReveal`, `ServicesRail`, and the image-in-frame parallax (`.parallax-frame` / `.parallax-img`, CSS `view()` timeline, 10 to 20px with a scale buffer) on the `/websites/` proof screenshots and the `/about/` photo. No parallax anywhere else.
- `prefers-reduced-motion`: reveals render final state, ticker stops, hero shows the poster, rail becomes a plain scroller.
- Reveals (`Reveal`, `SplitText`, `FitText`, `MediaReveal`) carry `data-reveal`. The static HTML ships their hidden start state inline, so `globals.css` forces them to their final state with `!important` under reduced motion, Pause motion, and no JS (`html:not([data-motion])`; the head script always sets it). Add `data-reveal` to any new reveal.

Constants live in `lib/motion.ts`.

## Primitives (`components/ui/`)

| Component | Props | Notes |
| --- | --- | --- |
| `Button` | `variant: primary \| onDark \| ghost \| ghostOnDark`, `size: md \| lg`, `arrow`, `href \| onClick`, `type`, `disabled` | `arrow` adds the ink circle with the swap animation. `primary` and `onDark` are both the accent pill (ink label). `ghost` is an ink link with an accent underline; `ghostOnDark` an accent link for ink surfaces. |
| `SplitText` | `as`, `effect: rise \| fade \| blur \| scrollFill`, `delay`, `stagger` | Children must be a plain string. `scrollFill` ties word opacity to scroll. |
| `Reveal` | `delay`, `as: div \| li` | Replaces the old `FadeIn`. |
| `MediaReveal` | wraps an `img` or `video` | Scale settle plus `rounded-lg` and clipping. |
| `Eyebrow` | `tone: ink \| paper` | Accent dot plus label: ink words on paper (`ink`), accent words on dark (`paper`). |
| `Badge` | `tone: dark \| light` | Glass pill on dark, ink-tinted on paper. |
| `Section` | `tone: paper \| ink`, `lines`, `width: wide \| text`, `id` | Standard padding and container. |
| `HoverSwapLink` | `href`, `active` | Nav link with the text swap. |
| `ScrollCue` | `href`, `label` | Looping arrow in a hairline circle. |
| `Wordmark` | `className` | Inline SVG, `currentColor`. |
| `BrowserFrame` | `src`, `alt`, `parallax`, `className` | Minimal browser chrome around a site screenshot, 16:10, top-cropped. `parallax` drifts the screenshot inside the frame on scroll, top edge pinned. It needs `.parallax-frame` on the panel around it: the figure clips (`overflow: hidden` makes it a scroll container), so a timeline inside it would never move. |
| `ArrowIcon` | `className` | 24px up-right arrow. |
| `SelectMenu` | `id`, `labelId`, `options`, `value`, `onChange`, `placeholder`, `tone: dark \| light`, `className` (the field box), `invalid`, `describedBy`, `showNote` | Select-only combobox (WAI-ARIA APG): a `role="combobox"` div named by the field label, with a `role="listbox"` popup portaled to `body` (fixed, so the hero glass and `overflow-hidden` sections never clip it). Opens below, or above when there is more room there, and scrolls inside. Keys: Down, Up, Enter, Space and Alt+Down open; in the list Up/Down/Home/End/PageUp/PageDown move, Enter, Space and Alt+Up select and close, Esc closes without change, Tab closes and moves on, typing jumps by name. Focus never leaves the combobox (`aria-activedescendant`). Each option is the name plus a muted sub-line (`menuNote`); the selected option gets a check (`accent` on ink, `accent-deep` on white). Popup is solid ink on dark, white with a hairline on paper. Opening animates (`.menu-pop`, chevron flip) except under reduced motion or Pause motion. Keyboard focus uses the global ring; a mouse-opened field gets the accent border. |

## Blocks (`components/blocks/`)

| Block | Purpose | Content source |
| --- | --- | --- |
| `Header` | Fixed, transparent over the hero, frosted paper once scrolled, hides on scroll down. Wordmark left; links (About, How we work, Contact) and the motion toggle grouped right, 32px apart. No header CTA pill: the hero form is the primary CTA, and the mobile menu lists the same three links. Links come from `navLinks` in `content/site.ts`; the current page is matched with or without a trailing slash and marked `aria-current="page"`. The toggle is a 32px outlined circle, icon only (pause / play), named by `aria-label` ("Pause motion" / "Play motion") with a CSS tooltip on hover and keyboard focus; paused gets a slightly stronger outline and tint. Below `md` it sits beside the hamburger. | Links inline. |
| `Hero` | Full-height video, split-text headline, glass contact card, scroll cue, product list. On desktop the headline column is top-aligned with the form, the block is centred in the spare height (`lg:my-auto`), top padding is `lg:pt-24`, and the headline size follows width and height (`lg:text-[length:clamp(3rem,min(7.5vw,13vh),7.5rem)]`). The scroll cue points to `#why`. | `hero`, `options` (`needOptions`, the form's menu), `labels` (the list: each service's `label ?? title`) |
| `ContactForm` | Name, email, product, message. `tone: dark \| light`, `compact`, `dense` (hero only: tighter gaps and field padding, a two-row message box, and name and email side by side on wide windows up to 800px tall). The static HTML ships a native `<select name="product">`; once hydrated it is hidden and `SelectMenu` drives it, so the submitted data is the same with or without JS. `?need=<slug>` preselects (any slug in the option's `slugs`). An empty product shows "Choose what you need to continue." under the field with `aria-invalid` and `aria-describedby`. | `needOptions` |
| `Ticker` | Scrolling banner with dividers and masked edges. `tone`, `speed`, `href`. | any string list |
| `OurStory` | The `/about` page body (and `/system`, as an `h2`). Page-style top (`pt-40 lg:pt-52`), eyebrow "Our story", `SplitText` headline as the page `h1` (`as` prop, `h1` by default), `text-display-xl`, `max-w-[11em]` with `text-balance`. Below, the story paragraphs in the left 7 columns (first paragraph `text-heading` ink, the rest `text-body-l` muted, max 34rem), and the photo with the founder sign-off ("Zach Mesa, Founder", `text-body` muted over a hairline `border-line` rule) under it in the right 4 columns, top-aligned with the text. The nonprofit and ministry paragraph is one of the story paragraphs, with no divider or separate block. Below `lg` the DOM order shows: story, photo, sign-off (photo and sign-off side by side at `md`, top-aligned). Photo is a `<picture>` (AVIF, WebP, JPG at 480 and 700 wide, 4:5, `public/about/zach-*`) in `MediaReveal` with a hairline, eager, explicit size. Only this headshot; never the lake photo. No button; the page ends with `CTABand`. | `story` |
| `Outcomes` | Homepage `#why` section, after the ticker and before the services. Paper background with a bottom `border-line`. From `lg`, a two-column grid `lg:grid-cols-[minmax(0,1fr)_auto]`: the `h2` "Websites, search, and video that help customers find and choose you." in `text-display-m` on the left, and on the right a list of four rows in product card order, separated by thin rules. Each row is a link to its offer page: the product name as a small `text-eyebrow` label above the outcome in `text-heading`, which underlines in `accent-deep` on hover and keyboard focus. Rows are at least 44px tall. Below `lg` the heading stacks above the list. Edges align with the product cards. | `outcomes` |
| `ServicesScroll` | Homepage services. Small "What we do" eyebrow over the card (the section `h2` is visually hidden). One pinned card (92vw, up to 80vh) scrubbed by scroll over any number of offers (587.5vh track for four: the Websites match-cut plays alone for the first 225vh of pinned scroll, `DWELL`, then each later card gets a ~64.5vh wipe and a ~27.6vh rest): each offer wipes up from the bottom (`clip-path`, CSS vars from one rAF scroll handler), every card uses the same single left column: a heavy big word (`big`, set `width: min-content` when pinned so multi-word labels stack one word per line, such as "SEO & AI / Search", "Video / campaigns" and "Digital / presence / strategy" (the `.svc-big` size allows three lines); non-breaking spaces keep "&" off a line end; the full title is for screen readers; stacked cards show the same big word), exactly one short `line`, the `price` with its `note` (legal terms only), then "Start a project" (preselected contact form) and a ghost "See what's included" link to the offer page (`page`); `accent-deep` progress bar with tiny numbered tags placed at each card's rest point. Pins only at `pin` (min-width 768px, min-height 600px, no reduced motion, scripting on); otherwise stacked cards. All four cards share the widest column width (`--cw`) and the tallest detail block (`--dmin`, CTA row pinned to its bottom), measured on resize, so headline, line and CTAs never move between wipes. One left scrim backs the column on every card: solid to `--cw`, then a 16rem cosine ease-out in oklab with a faint 32px grain tile (data URI) that dithers 8-bit steps. Search and Strategy visuals sit in the zone right of the column; Video's `focus` boxes are kept clear of the column and the scrim's opaque half. The site header stays hidden while the block is pinned. Focusing an item's button scrolls to it. Visuals in `ServiceVisuals.tsx`: Websites is a match-cut. A laptop on a leather ottoman plays the Cornerstone hero loop in its screen; over the card's dwell (paced by `PACE`, scroll share to timeline `u`: 15vh laptop hold, 66vh push-in, 34vh breakout, 10vh hand-off, 74vh spiral landing, 26vh settled phone) the scene pushes in, scaled about an anchor computed from the card and the text column so the screen only grows into the area right of the column (the Cornerstone logo stays at least 20px past the column's text, the Cornerstone headline inside the card's padding, and the screen sits low enough that the laptop's base leaves the card); then the film alone grows to overfill the card, revealed by a feathered rectangle in the mask (smoothstep stops, always inside the film, so no edge of the film is ever seen) while the desktop UI stays on the screen and fades; then the phone-on-wood scene starts zoomed and turned upright so its screen covers the card and spirals down to rest, with the film cut to that screen's outline (a `clip-path` polygon carried into the film's own coordinates) the whole way, so the only edges are the card's and the phone's bezel, and the live site's mobile UI (`phone-ui-overlay@2x.webp`) fades up over it. From the landing on, the laptop's scale moves into the film's own transform (WebKit misplaces a perspective `matrix3d` inside a scaled ancestor). One `<video>`. On the laptop it sits under the real Cornerstone desktop UI (`cornerstone-desktop-ui-{1440,2880}.webp`, the site's hero with its video hidden; the site's top scrim is redrawn in CSS) inside a content box fitted to the fitted display corners (`pr6-laptop-screen-model.json`, overscanned 3px@2560) by a CSS-only projective transform (`perspective(100cqw) translate() matrix3d()` in scene-width units, so it scales without JS), clipped by the pixel-accurate display mask (`laptop-scene-a-screen-mask-*`, rounded corners and notch) and topped by the glass overlay (`laptop-scene-a-glass-*`: vignette, glare, redrawn notch). All of it lives inside the laptop layer the push-in scales. From the film phase on, JS drives the same box with a `matrix3d` homography (phone corners from `pr6-screen-quads.json`); the push-in scale and anchor are computed from the card size and the widest text column on resize. Stacked, reduced motion and no JS show the same CSS-only laptop with the poster under the desktop UI (3:4 laptop crop and its own matrix below `md`). Pause motion while pinned freezes on the laptop still before the cut's midpoint (`u < 0.5`) and on the settled phone after it (phone on wood, poster under the UI overlay); Play resumes from the current scroll. Assets in `public/work/websites-mockup/` (AVIF, WebP, JPG). The whole visual links to the live site. Video is the full-bleed Foster loop; `focus` boxes (frame fractions) let the pinned card zoom and pan so faces stay clear of the shared text column (`--cw`) and the scrim's opaque half, preferring a little fade overlap to cropping a face, Strategy a 90-day roadmap (paper card on an ink panel with an accent dot grid; accent rules over the "Days 1 to 30" labels and accent number dots), Search a map (paper-tint water and parks, accent pins) and result. Loops are WebM + MP4, `preload="none"`, played only while their layer is showing; reduced motion shows the poster. Every autoplaying loop (hero, service cards, `InViewVideo`) carries `data-loop` with a sibling `data-nojs-poster` image, so no-JS visitors see the poster instead of native controls. Stacked cards show the same trimmed face. Full `copy` and `scope` render on `/how-we-work` (and `copy` in `ServiceCard`), not on this card. | `services` (`big`, `short`, `label`, `visual`): the rail tags show `short` below `lg` and `label ?? title` at `lg` |
| `ServicesRail` | Pinned horizontal scroll on desktop, snap rail on mobile. | `services` | Kept on `/system`; no longer on the homepage.
| `ServiceCard` | Numbered card with image, browser-framed screenshot (`frame: "browser"`) on a paper 7% panel, or a typographic paper 7% panel plus tags. The heading shows the service's `big` word (title for screen readers). Optional `price` (starting-at line) and `note` (fine print) sit above the CTAs under a hairline. Optional `video` plays muted and looped in place of `image` (which becomes the poster) only while the card is in view; reduced motion shows the poster only. Two CTAs: "Start a project" (links to `/contact?need=<slug>`, which preselects the product) and "See what's included" (the offer page). | one `Service` |
| `StatementReveal` | Big statement whose words fill on scroll. `tone`. | `statement` |
| `Metrics` | Three badges, count-up numbers, one line each. `tone`. | `metrics` |
| `Testimonials` | Three lifted cards. Sample copy only; not on the homepage until real quotes exist. | `testimonialsSample` |
| `CTABand` | Headline plus arrow button. | `ctaBand` |
| `Footer` | Links, social, legal links, copyright above a full-bleed divider; below it a lowercase Hermione wordmark fitted to the container width over a faint accent glow. The Products list links to the four offer pages, styled like Navigate. | `footerLinks`, `productLinks`, `social`, `legalLinks` |
| `OfferPage` | One offer's full page. See "Offer pages" below. | one `Offer` from `content/offers.ts` |
| `LegalDoc` | Page header plus a narrow prose column of headed sections. Strings render as paragraphs, string arrays as lists. Used by `/privacy` and `/accessibility`. | `privacy`, `accessibility` in `content/legal.ts` |

All copy lives in `content/site.ts`; offer page copy in `content/offers.ts`; policy text lives in `content/legal.ts`. Pages assemble blocks and pass content in.

## Homepage order

Hero, Ticker, Outcomes, ServicesScroll, StatementReveal (ink), CTABand, Footer. Metrics is off the homepage (Nov 30, 2026); it stays on `/system`.

## Contact form

Posts JSON to `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree). If unset, it opens a mail link to `contactEmail` from `content/site.ts`, which reads `NEXT_PUBLIC_CONTACT_EMAIL`. Both are read at build time; the GitHub Pages workflow passes them from repository variables `FORM_ENDPOINT` and `CONTACT_EMAIL`. Success and error states are announced with `role="status"` and `role="alert"`. A one-line consent notice under the button links to `/privacy`.

The product menu comes from `needOptions` in `content/site.ts`, derived from `services`: `label` is the service `title`, `note` its `menuNote` (the short price line, kept next to `price`), and `value` is `formValue ?? title`. SEO & AI search submits `SEO & AI search` (it submitted the offer's old name until Dec 2026); its slug is `seo-ai-search`, and the old `?need=search-visibility` still preselects it through `aliases`. Short aliases also work: `website`, `seo`, `video`, `strategy`. Every offer CTA links to `/contact/?need=<canonical slug>`. `Button` renders any `?need=` link as a plain `<a>` (a full page load), so the form always reads the real URL. On `/contact`, `needInitScript` (inline, right after the form, hashed into the CSP by `gen-headers`) sets the native select before first paint, and `ContactForm`'s state initializer reads the same value at hydration, so the select, the custom menu and the submission all agree from the first frame. Under the form, `/contact` offers a mailto link to `contactEmail` as an alternative.

## Offer pages

`/websites/`, `/seo-ai-search/`, `/video-campaigns/` and `/digital-presence-strategy/` all render `OfferPage` (`components/blocks/OfferPage.tsx`) from one entry each in `content/offers.ts`. Section order and backgrounds: hero (paper: eyebrow, `SplitText` h1 and lead stacked in the left 7 columns, top-aligned beside a hairline card in the right 5 with price, terms and the CTA to `/contact/?need=<slug>`; stacked below `lg`), optional "Two ways to build" (Websites only: two tier cards, the small-business hand-coded site and the organization WordPress site, each with kicker, a self-selection line, six points in 2 columns, price and timeline under a hairline; from `md` the cards share row tracks (`grid-rows-subgrid`) so kicker, copy, points and price footer line up across both), the detail rows as h2s (What you receive, from each offer's `receive` groups: 2 or 3 compact hero cards (hairline `bg-card`, `text-heading` title over a one or two sentence `text-body` muted body; 2 cards sit side by side from `md`, 3 from `lg` and stack below; titles and bodies share row tracks via `grid-rows-subgrid` so bodies line up), then an "Also included" muted eyebrow over a compact hairline checklist (`text-body`, `py-3.5`, accent dot) in 2 columns from `md`. Websites shows two labeled groups, "Small-business site" and "Organization site, also includes" (`Eyebrow` as `h3`); SEO's checklist is its Onboarding and Each month lists side by side, each under a small label. Then Accessibility and security (Websites only), Timeline, Revisions or Cadence, What you provide, What is not included; hairline rows, heading left in 4 columns, content right in 8. Rows marked `columns` (every What is not included, and Not included in Care) split their list into 2 columns from `md`, column-major and balanced by rough wrapped height. Hairline lists carry rules between items only, never above the first or below the last; stacked on mobile, one rule separates the two halves), Price and terms (the one ink section), optional Care (Websites only), proof (Websites: Cornerstone desktop and phone screenshots, then the labeled Kestrel Hollow demonstration; Video: the Foster film in a native player with controls, English captions on by default, `preload="none"`, never autoplay; SEO and Strategy: "What this makes possible", outcomes phrased as aims, never results), then a closing CTA. Paper sections are separated by hairlines. Every page carries `scopeNote`.

Websites proof cards share one mockup, driven by each item's `desktop` and `phone` captures in `content/offers.ts`: an ink panel with the desktop screenshot in a `BrowserFrame` at 88% width and the phone screenshot overlaid bottom right. Kestrel Hollow demonstration build: `kestrelHollow` is the second proof item on `/websites/` (on). Its `label` ("WordPress demonstration") renders as an `Eyebrow` above the title, so the card always reads as a demonstration, not a client.

## SEO

`lib/meta.ts` `pageMetadata()` gives every page its title, description, absolute canonical (trailing slash), Open Graph (with `og:url` and the share image) and `summary_large_image` Twitter card. `app/sitemap.ts` and `app/robots.ts` are static (`force-static`); `/system` is excluded and disallowed. The share image `public/og.png` (1200x630) is rendered by `node scripts/og-image.mjs` with headless Chrome from an HTML card using the site fonts; re-run it if the hero headline changes.

## Hosting, domain, analytics

Static export deployed to GitHub Pages on `oasisagency.is` (`public/CNAME`). No base path. Umami Cloud analytics loads in production builds only, from `analytics` in `content/site.ts`, restricted with `data-domains` so local and preview hosts are not counted. It sets no cookies, so the privacy policy states there is no banner. If a cookie-setting tool is ever added, that policy and a consent mechanism both have to change.

## Legal pages

`/privacy`, `/accessibility` and `/terms` render `content/legal.ts` through `LegalDoc`; the footer links all three. Bump the `effective` date whenever the text changes. The accessibility statement commits to WCAG 2.1 AA; do not ship a block that breaks keyboard access, reduced motion, or contrast without updating "Known limitations".

## Assets

- Foster the City promo: `public/work/foster-the-city-launch.mp4` (H.264, 1280x720, ~25 MB, English captions in `.en.vtt`), re-encode from the 1080p master with ffmpeg CRF 23 when the cut changes. Not linked anywhere while the `/work` page is down (removed Nov 30, 2026; restore `app/work/page.tsx` from git).
- Hero: `public/atmosphere/hero-grass.mp4` (H.264, 1920x1080, no audio, ~2.5 MB) with `hero-grass.jpg` poster.
- Wordmark: `public/oasis-wordmark.svg` uses `currentColor`; the inline `Wordmark` component mirrors it.
- All asset URLs go through `withBasePath()`, which is a no-op unless `NEXT_PUBLIC_BASE_PATH` is set.

## How to change

- A color, radius, easing, or type step: edit `app/globals.css`.
- A button style: `components/ui/Button.tsx` and the `.btn-arrow` rules in `globals.css`.
- Copy: `content/site.ts`.
- Add a block: build it in `components/blocks/`, add it to `/system` with sample props, then place it on a page.

## Voice

- First person plural: "we" / "Oasis".
- Direct, technical, confident. No fluff, no superlatives.
- Never mention: $0, free tier, donated services, Gmail, template managers as our tools, "easy", "simple".
- No employers listed as clients or brands. The owner works a full-time day job, and that work is not agency work. Let the work speak.
- No years-of-experience or "since" claims on the site.
- The oasis metaphor is felt, not repeated: "refreshing" lives in the hero headline and Our story, not in every section.
- No em or en dashes in shipped copy.

## Accessibility and security checks

- Every text token clears 4.5:1 on paper, card and ink. Faint text is not allowed: no `text-ink/50`-style one-offs.
- Decorative numerals (`ServiceCard` watermark) are drawn with CSS `content: attr(data-n)` and hidden from assistive tech.
- Scroll-reveal words (`SplitText` scroll effect) start at 60% opacity so the dim state still passes contrast.
- `scripts/gen-headers.mjs` runs after `next build` and writes `out/_headers` (HSTS, nosniff, referrer policy, Permissions-Policy, frame denial, and a per-page CSP with SHA-256 hashes of Next's inline scripts; styles use 'unsafe-inline' because React renders style attributes). Cloudflare Pages applies it (preview today). GitHub Pages ignores it, so production has none of these headers until hosting moves.
- Motion toggle (WCAG 2.2.2): `MotionToggle` in the header ("Pause motion", `aria-pressed`) drives one shared state in `lib/motionPref.ts`. It lives on `<html data-motion>`, set before first paint by the inline script in `lib/motionInit.ts` (hashed into the CSP by `gen-headers`) and saved to `localStorage` (`oasis-motion`). No stored choice means paused for reduced-motion users. Every looping video, the ticker, the scroll cue, reveals and the metric count-up follow it; scroll-driven wipes are user-controlled and stay on.

