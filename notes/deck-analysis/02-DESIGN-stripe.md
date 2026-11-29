---
version: alpha
name: Stripe-design-analysis-slides
description: An inspired interpretation of Stripe's design language, adapted exclusively for 16:9 presentation slides. A financial-infrastructure brand built on a deep navy ink, an electric indigo primary, and an atmospheric gradient mesh reserved for cover, section-divider, and closing slides. Every content slide shares one fixed chrome — chapter label, title, subtitle, header rule, and footer locked to identical coordinates on a 1920×1080 canvas — and a body zone that is filled from its top edge to its floor with real content instead of being left half-empty. Type is Sohne (Inter / Pretendard fallback) at thin 300 weights with negative tracking, and every number uses tabular figures.

colors:
  primary: "#533afd"
  primary-deep: "#4434d4"
  primary-press: "#2e2b8c"
  primary-soft: "#665efd"
  primary-bg-subdued-hover: "#b9b9f9"
  brand-dark-900: "#1c1e54"
  ink: "#0d253d"
  ink-secondary: "#273951"
  ink-mute: "#64748d"
  ink-mute-2: "#61718a"
  on-primary: "#ffffff"
  canvas: "#ffffff"
  canvas-soft: "#f6f9fc"
  canvas-cream: "#f5e9d4"
  hairline: "#e3e8ee"
  hairline-input: "#a8c3de"
  ruby: "#ea2261"
  magenta: "#f96bee"
  lemon: "#9b6829"
  shadow-blue: "#003770"

typography:
  display-cover:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 96px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -2.4px
    fontFeature: ss01
  display-section:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 80px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -1.6px
    fontFeature: ss01
  slide-chapter:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.4px
    fontFeature: tnum
  slide-title:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: -1.12px
    fontFeature: ss01
  slide-subtitle:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: -0.28px
    fontFeature: ss01
  heading-lg:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: -0.36px
    fontFeature: ss01
  heading-md:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 300
    lineHeight: 1.25
    letterSpacing: -0.3px
    fontFeature: ss01
  heading-sm:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
    fontFeature: ss01
  body-lg:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 300
    lineHeight: 1.45
    letterSpacing: 0
    fontFeature: ss01
  body-md:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 300
    lineHeight: 1.45
    letterSpacing: 0
    fontFeature: ss01
  body-tabular:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: -0.44px
    fontFeature: tnum
  stat-xl:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 72px
    fontWeight: 300
    lineHeight: 1.0
    letterSpacing: -1.8px
    fontFeature: tnum
  stat-lg:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 48px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.96px
    fontFeature: tnum
  label-md:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: 0
    fontFeature: ss01
  caption:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.36px
    fontFeature: tnum
  micro-cap:
    fontFamily: "sohne-var, Inter, Pretendard, 'SF Pro Display', system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.64px
    fontFeature: ss01

rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  pill: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  xxxl: 48px
  huge: 64px
  slide-margin-x: 96px
  slide-margin-top: 64px
  slide-margin-bottom: 48px
  grid-column: 122px
  grid-gutter: 24px

components:
  slide-canvas:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 64px 96px 48px
  slide-chapter-label:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-mute}"
    typography: "{typography.slide-chapter}"
    padding: 0px
  slide-title:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.slide-title}"
    padding: 0px
  slide-subtitle:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.slide-subtitle}"
    padding: 0px
  slide-header-rule:
    backgroundColor: "{colors.hairline}"
    padding: 0px
  slide-footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-mute}"
    typography: "{typography.caption}"
    padding: 0px
  takeaway-bar:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 0px 32px
  takeaway-bar-dark:
    backgroundColor: "{colors.brand-dark-900}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 0px 32px
  card-feature-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  card-feature-soft:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  card-cream-band:
    backgroundColor: "{colors.canvas-cream}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  card-option:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  card-option-featured:
    backgroundColor: "{colors.brand-dark-900}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  stat-tile:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.stat-xl}"
    rounded: "{rounded.lg}"
    padding: 24px 32px
  table-tabular:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-tabular}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
  table-header-cell:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
  card-dashboard-mockup:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-tabular}"
    rounded: "{rounded.xl}"
    padding: 24px
  pill-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    padding: 10px 20px
  pill-tag-soft:
    backgroundColor: "{colors.primary-bg-subdued-hover}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.micro-cap}"
    rounded: "{rounded.pill}"
    padding: 6px 12px
  cover-slide:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-cover}"
    padding: 64px 96px 48px
  section-divider:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-section}"
    padding: 64px 96px 48px
---

## Overview

This document is the design system for **16:9 presentation slides only**. It is an inspired interpretation of Stripe's design language (deep navy ink, a sparing electric indigo, thin Sohne type with negative tracking, tabular figures wherever numbers appear, and an atmospheric gradient mesh), translated from marketing web pages into a fixed slide frame. Never produce 4:3, portrait, A4, or scrolling web-page layouts.

Three rules take priority over everything else:

1. **One canvas.** Every slide is a 1920 × 1080 frame (16:9). Nothing scrolls, nothing reflows, nothing responds to viewport width.
2. **Fixed chrome.** The chapter label, title, subtitle, header rule, and footer occupy the exact same coordinates on every content slide. Flipping through the deck, the header never moves; only the body changes.
3. **A full body.** The body zone is filled from its top edge down to its floor. A slide whose content stops halfway, leaving a blank lower half, is a defect, not "whitespace." Density comes from real content and well-scaled layout, never from decoration.

The color system has two primary roles. **Indigo** (`{colors.primary}`, `#533afd`) is the brand's signature emphasis color, used sparingly: at most one filled indigo element per slide, plus small accents such as the chapter number. **Deep navy** (`{colors.ink}`, `#0d253d`) is the universal text color; its darker sibling `{colors.brand-dark-900}` fills featured cards, dark takeaway bars, and product mockup chrome. Ruby (`{colors.ruby}`) and magenta (`{colors.magenta}`) appear inside the gradient mesh and as chart call-outs; they are never large fills.

**Key Characteristics:**
- 16:9 only, on a 1920 × 1080 reference canvas, with one fixed master chrome shared by every content slide.
- Gradient mesh on cover, section-divider, and closing slides; content slides carry only a 6px gradient strip on the top edge.
- Single-indigo emphasis: at most one filled `{colors.primary}` element per slide.
- Sohne thin (weight 300) display and title tiers with negative tracking.
- Tabular figures (`tnum`) on every number: KPIs, tables, chart labels, chapter numbers, page numbers.
- Body filled to the floor through equal-height cards, scaled visuals, bottom-pinned metrics, and a takeaway bar.
- Pill-shaped tags and badges (`{rounded.pill}`), with cards on near-white surfaces at 16px radius.
- Cream-band cards as an occasional warm interlude between blue/white slides.

## Slide Format

- **Aspect ratio:** 16:9, always. No other format, ever.
- **Reference canvas:** 1920 × 1080 px. Every px value in this document, including type sizes and letter-spacing, refers to this canvas.
- **Conversions:**
  - PowerPoint / Keynote / Google Slides 16:9 (13.333 × 7.5 in = 960 × 540 pt): **pt = px ÷ 2**.
  - HTML rendered at 1280 × 720: multiply px by 0.667.
  - Inches: px ÷ 144.
- **One frame per slide.** In HTML, each slide is a fixed 1920 × 1080 element scaled to the viewport with `transform: scale()`. Never a fluid page, never media-query breakpoints.
- **Master first.** Whatever the medium (HTML, PPTX, a slide editor), build the fixed chrome once as a master/template and place every content slide on it. In PPTX, use a slide layout with placeholders at the coordinates below, and never drag or resize placeholders per slide.

## Fixed Slide Chrome

Every content slide uses this chrome at these exact coordinates. The chrome never adapts to the body; the body adapts to the chrome.

| Element | x | y | w | h | In pt (x, y, w, h) | Token |
|---|---|---|---|---|---|---|
| Top gradient strip | 0 | 0 | 1920 | 6 | 0, 0, 960, 3 | mesh palette |
| Chapter label | 96 | 64 | 1728 | 28 | 48, 32, 864, 14 | `slide-chapter-label` |
| Title | 96 | 104 | 1728 | 64 | 48, 52, 864, 32 | `slide-title` |
| Subtitle | 96 | 180 | 1728 | 40 | 48, 90, 864, 20 | `slide-subtitle` |
| Header rule | 96 | 248 | 1728 | 1 | 48, 124, 864, 0.5 | `slide-header-rule` |
| **Body zone** | 96 | 280 | 1728 | 696 | 48, 140, 864, 348 | — |
| Takeaway bar (optional, inside body) | 96 | 888 | 1728 | 88 | 48, 444, 864, 44 | `takeaway-bar` |
| Footer row | 96 | 1000 | 1728 | 32 | 48, 500, 864, 16 | `slide-footer` |

Margins: 96px left/right, 64px top, 48px bottom. Content width is 1728px.

### Chrome Rules
- **Chapter label: always present.** Format it as `{NN}  {Chapter name}`, e.g. `02  Market Analysis`. Put the number in `{colors.primary}` with `tnum` and the name in `{colors.ink-mute}`. Spell the chapter name identically on every slide of that chapter. The right end of the same row (right-aligned to x = 1824) may hold a company logo (≤ 28px tall) or the deck's short title in `{colors.ink-mute}`, and it must be identical on every slide.
- **Title: exactly one line.** Keep it to ≤ 52 Latin characters or ≤ 30 Hangul/CJK characters. Never wrap and never auto-shrink; if it doesn't fit, rewrite it shorter.
- **Subtitle: exactly one line, always present.** Keep it to ≤ 100 Latin characters or ≤ 56 Hangul/CJK characters. If the slide has no natural subtitle, write a one-sentence context or key-message line. Never leave the slot empty: an empty slot leaves a visible hole in the header and breaks the rhythm across slides.
- **Header rule:** a 1px `{colors.hairline}` line across the content width at y = 248, on every content slide.
- **Top gradient strip:** a 6px full-bleed strip at y = 0, `linear-gradient(90deg, #533afd 0%, #665efd 40%, #f96bee 75%, #ea2261 100%)`. This is the only appearance of the mesh palette on content slides.
- **Footer row:** on the left, the source or footnote (`{typography.caption}`, `{colors.ink-mute}`, one line); on the right, the page number (`tnum`, e.g. `07`). Every slide except the cover shows a page number.
- **No trespassing:** no body element may enter the header (y < 280) or the footer (y > 976).

### Reference Implementation (HTML/CSS)

```html
<section class="slide">                       <!-- 1920×1080 frame -->
  <div class="strip"></div>
  <div class="chapter"><b>02</b>&nbsp;&nbsp;Market Analysis</div>
  <h1 class="title">…</h1>
  <p class="subtitle">…</p>
  <hr class="rule">
  <main class="body">…</main>                  <!-- 1728×696, 12-col grid -->
  <footer class="footer"><span>Source: …</span><span>07</span></footer>
</section>
```

```css
.slide    { position:relative; width:1920px; height:1080px; overflow:hidden; background:#fff; color:#0d253d; font-feature-settings:"ss01"; }
.strip    { position:absolute; left:0;    top:0;      width:1920px; height:6px; background:linear-gradient(90deg,#533afd 0%,#665efd 40%,#f96bee 75%,#ea2261 100%); }
.chapter  { position:absolute; left:96px; top:64px;   width:1728px; height:28px; }
.title    { position:absolute; left:96px; top:104px;  width:1728px; height:64px; margin:0; white-space:nowrap; }
.subtitle { position:absolute; left:96px; top:180px;  width:1728px; height:40px; margin:0; white-space:nowrap; }
.rule     { position:absolute; left:96px; top:248px;  width:1728px; margin:0; border:0; border-top:1px solid #e3e8ee; }
.body     { position:absolute; left:96px; top:280px;  width:1728px; height:696px; display:grid; grid-template-columns:repeat(12,1fr); column-gap:24px; align-content:stretch; }
.footer   { position:absolute; left:96px; top:1000px; width:1728px; height:32px; display:flex; justify-content:space-between; align-items:center; }
```

## Body Zone & Grid

- **Body zone:** x 96–1824, y 280–976 (1728 × 696 px).
- **Grid:** 12 columns of 122px with 24px gutters. Column *n* starts at x = 96 + (n − 1) × 146.
- **Span widths:** 3 cols = 414 · 4 cols = 560 · 5 cols = 706 · 6 cols = 852 · 7 cols = 998 · 8 cols = 1144 · 9 cols = 1290 · 12 cols = 1728.
- **Spacing:** 24px between stacked blocks and between cards; 32px internal card padding; 16px between a heading and its body text.
- **Top-anchored:** body content always starts at y = 280. Never center a block vertically inside the body zone.
- **With a takeaway bar:** the bar sits on the floor (y 888–976), and the main content area becomes y 280–864 (584px).

## Body Density

The body should read as full and deliberate, like a well-composed page of a financial report, not as a few lines floating above an empty lower half. Fill it with real content and well-scaled layout without crowding it.

### Fill Targets
- **Floor reach:** the bottom edge of the lowest body element lands between **y = 904 and y = 976** (≤ 72px of empty space above the floor). With a takeaway bar, the content above the bar must reach at least y = 816.
- **Even bottoms:** all cards and columns in a row share one height and end on the same bottom edge. Ragged bottoms (one column ending at y = 600, the next at y = 900) are not allowed.
- **Full width:** content spans the full 1728px or a deliberate grid span. Never leave a narrow text column with a blank right half.
- **Coverage:** content blocks (cards, charts, tables, text blocks, including their padding) occupy at least ~70% of the body zone's area.

### How to Fill (in this order)
1. **Choose a layout that matches the amount of content.** Thin content goes into a layout with larger visual elements (see Content Layouts), not into a sparse text layout.
2. **Scale the primary visual.** Let the chart, diagram, table, or mockup grow to the available height before adding anything else.
3. **Stretch to the floor.** Make cards and columns equal-height and run them down to the body floor. Pin a closing element to each card's bottom, such as a metric in `{typography.stat-lg}`, a one-line implication, or a source tag, so the card's lower area holds content rather than air.
4. **Add a takeaway bar.** One sentence stating the "so what," anchored at y 888–976.
5. **Add supporting evidence from the source material,** such as a KPI stat row, a mini table, a small secondary chart, a short comparison, definitions and assumptions, or a data note.
6. **Step up the type.** Move body text from `body-md` (24px) to `body-lg` (28px) and headings up one step. This is the last resort, because it adds size, not information.
7. **Still thin?** Merge the slide with an adjacent thin slide rather than shipping a half-empty slide.

### Never
- Never fabricate numbers, quotes, or facts to fill space. If the source material has nothing more to offer, fill with layout (a scaled visual, stretched cards, a takeaway bar) instead.
- Never add decorative filler: stock icons, clip art, repeated logos, empty placeholder boxes, lorem ipsum, or gradient blobs in the body.
- Never restate the title or subtitle in the body to take up room.
- Never center a short block vertically to "balance" the slide.
- Never get density by cutting spacing below the minimums (24px between blocks, 32px card padding) or text below the minimum sizes.

### Overflow (too much content)
- Body content may never cross y = 976 or touch the footer.
- Resolve overflow in this order: tighten the wording, step `body-lg` down to `body-md`, then split the content into two slides or move the detail to an appendix slide. Never shrink text below the minimum sizes and never push into the header or footer.

### Minimum Sizes & Limits
- Body text and table cells: ≥ 22px (11pt). Captions, sources, and footer: ≥ 18px (9pt). Micro-cap tags: ≥ 16px (8pt).
- Bullets: ≤ 6 per column, each ≤ 2 lines, ≤ 2 indent levels.
- Measure: split body-size text wider than 8 columns (1144px) into columns. Never set a single 12-column paragraph.

## Content Layouts

Preset body layouts. Each one fills the body zone to its floor by construction. Pick by content shape: one strong number → L4, a comparison → L1 or L7, a trend → L2, many parallel items → L3 or L5, a sequence → L6.

| Layout | Grid spans | Use | How it reaches the floor |
|---|---|---|---|
| **L1 Two-column** | 6 \| 6 | Text + chart, before/after, problem/solution | Both columns equal-height; the text column ends with a stat or implication line |
| **L2 Chart + insights** | 8 \| 4 | Trend or distribution with commentary | Chart fills the full left height; the right column stacks 3–4 insight cards that split the height equally |
| **L3 Three cards** | 4 \| 4 \| 4 | Pillars, features, findings | Equal-height cards: tag → heading → 3–5 bullets → bottom-pinned metric; optional takeaway bar |
| **L4 KPI row + detail** | 3 \| 3 \| 3 \| 3, then 12 | Headline numbers plus breakdown | Stat tiles at y 280–440, then a full-width chart or table to the floor |
| **L5 Table** | 12 | Dense comparisons, financials | Rows stretch (48–72px each) to reach the floor; takeaway bar if rows run short |
| **L6 Process / timeline** | 4–6 equal steps across 12 | Phases, roadmap, flow | Numbered step row on top; a detail card under each step extends to the floor |
| **L7 Option comparison** | 4 \| 4 \| 4 or 3 \| 3 \| 3 \| 3 | Plans, scenarios, vendors | `card-option` columns with the recommended one as `card-option-featured`; equal height, verdict pinned at the bottom |
| **L8 Product composite** | 4 \| 5 \| 3 | Product or system demonstration | Code/console panel, data table, and chart card, all full height inside `card-dashboard-mockup` |
| **L9 Text-heavy** | 6 \| 6 or 4 \| 4 \| 4 | Narrative or qualitative content | Headed text columns plus a takeaway bar; never a single full-width text block |

## Slide Types

### Cover
- Full-bleed gradient mesh across the top half (y 0–540), fading into white at its lower edge. Keep the saturated stops toward the center and right so the top-left area stays pale.
- The chapter-label slot (x 96, y 64) holds the deck type and date, e.g. `Strategy Review · 2026.11`, in `{colors.ink}`.
- Cover title in `{typography.display-cover}` at x 96, y 600, max 2 lines.
- Cover subtitle in `{typography.slide-subtitle}` at x 96, y 832, max 2 lines.
- Footer row: presenter, organization, and date on the left. No page number.

### Section Divider
- Gradient mesh across the upper third (y 0–360), full-bleed.
- The chapter-label slot (x 96, y 64) shows the deck's short title, in the same position as on content slides.
- Chapter number in `{typography.stat-xl}`, `{colors.primary}`, `tnum`, at x 96, y 420.
- Section title in `{typography.display-section}` at x 96, y 508, one line.
- Section subtitle in `{typography.slide-subtitle}` at x 96, y 612, one line.
- Lower area (y 704–976): a row of 3–4 equal `card-feature-soft` cards listing the questions this chapter answers, or its slide titles, sitting on the body floor. Section dividers follow the density rule too.
- Every section divider uses these same coordinates.

### Content Slide
- Fixed chrome plus one body layout. This is the vast majority of the deck.

### Closing
- Reuses the cover layout. The title is the closing message; at most one `pill-primary` may carry the call to action or contact.

### Appendix
- Content-slide chrome with the chapter label `Appendix`. The density rules still apply, and `body-tabular` tables may run at the 22px minimum.

## Colors

> **Source pages:** home (`/`), `/payments`, `/pricing`, `dashboard.stripe.com/register/payments`.

### Brand & Accent
- **Indigo** (`{colors.primary}`, `#533afd`): The brand's signature emphasis color. Used for the one filled pill, the chapter number, the highlighted chart series, positive deltas, and the gradient anchor.
- **Indigo Deep** (`{colors.primary-deep}`, `#4434d4`): A deeper indigo used for gradient mid-stops and tag text.
- **Indigo Press** (`{colors.primary-press}`, `#2e2b8c`): A darker indigo for depth inside mockups.
- **Indigo Soft** (`{colors.primary-soft}`, `#665efd`): A lighter indigo for product-UI accents and secondary chart highlights.
- **Indigo Subdued** (`{colors.primary-bg-subdued-hover}`, `#b9b9f9`): A pale indigo fill for soft tags and comparison chart series.
- **Brand Dark 900** (`{colors.brand-dark-900}`, `#1c1e54`): The deep navy used on the featured option card, the dark takeaway bar, and mockup chrome.
- **Ruby** (`{colors.ruby}`, `#ea2261`): A gradient accent, negative deltas, and chart call-outs. Never a large fill.
- **Magenta** (`{colors.magenta}`, `#f96bee`): The brighter pink stop in gradient meshes and the top strip.
- **Lemon** (`{colors.lemon}`, `#9b6829`): The warm sherbet stop in gradient backdrops.

### Surface
- **Canvas** (`{colors.canvas}`, `#ffffff`): The default slide background.
- **Canvas Soft** (`{colors.canvas-soft}`, `#f6f9fc`): A cool off-white for soft cards, stat tiles, table headers, and the takeaway bar.
- **Canvas Cream** (`{colors.canvas-cream}`, `#f5e9d4`): A warm cream for the occasional interlude card. At most one per slide.
- **Hairline** (`{colors.hairline}`, `#e3e8ee`): The header rule, 1px card borders, and table row dividers.
- **Hairline Input** (`{colors.hairline-input}`, `#a8c3de`): A slightly cooler hairline for form fields inside product mockups.

### Text
- **Ink** (`{colors.ink}`, `#0d253d`): The default text color. Deep navy, never pure black.
- **Ink Secondary** (`{colors.ink-secondary}`, `#273951`): Subtitles and secondary text.
- **Ink Mute** (`{colors.ink-mute}`, `#64748d`): The chapter name, captions, sources, table labels, and the footer.
- **Ink Mute 2** (`{colors.ink-mute-2}`, `#61718a`): A near-equivalent of ink-mute, for axis labels.
- **On Primary** (`{colors.on-primary}`, `#ffffff`): Text on indigo and dark-navy surfaces.

### Semantic
There is no traffic-light palette. Positive deltas use `{colors.primary}`, negative deltas use `{colors.ruby}`, and neutral values use `{colors.ink-mute}`. Do not introduce green, yellow, or orange.

## Typography

### Font Family

The display and UI tier is **Sohne** (proprietary, licensed from Klim Type Foundry) at weights 300 (thin) and 400 (regular). Enable `font-feature-settings: "ss01"` globally.

Fallback order: **Inter** (Latin, the closest open-source analogue) → **Pretendard** (Hangul/CJK; its Latin glyphs derive from Inter, so mixed-language lines stay consistent) → SF Pro Display → system-ui. In PPTX, set the Latin typeface to Inter and the East Asian typeface to Pretendard, both at Light (300) for display and body tiers. Avoid Helvetica, Arial, or Malgun Gothic defaults; they are heavier than the brand needs.

### Hierarchy (1920 × 1080 canvas; pt = px ÷ 2)

| Token | Size | pt | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|---|
| `{typography.display-cover}` | 96px | 48 | 300 | 1.05 | -2.4px | Cover and closing title |
| `{typography.display-section}` | 80px | 40 | 300 | 1.05 | -1.6px | Section-divider title |
| `{typography.stat-xl}` | 72px | 36 | 300 | 1.0 | -1.8px | KPI values, chapter number (`tnum`) |
| `{typography.slide-title}` | 56px | 28 | 300 | 1.1 | -1.12px | Content-slide title (fixed slot) |
| `{typography.stat-lg}` | 48px | 24 | 300 | 1.05 | -0.96px | Card-bottom metrics (`tnum`) |
| `{typography.heading-lg}` | 36px | 18 | 300 | 1.15 | -0.36px | Card and column titles |
| `{typography.heading-md}` | 30px | 15 | 300 | 1.25 | -0.3px | Sub-headings inside the body |
| `{typography.body-lg}` | 28px | 14 | 300 | 1.45 | 0 | Body when content is light; takeaway bar |
| `{typography.slide-subtitle}` | 28px | 14 | 300 | 1.4 | -0.28px | Content-slide subtitle (fixed slot) |
| `{typography.heading-sm}` | 26px | 13 | 400 | 1.3 | 0 | Compact card labels in dense layouts |
| `{typography.body-md}` | 24px | 12 | 300 | 1.45 | 0 | Default dense body |
| `{typography.body-tabular}` | 22px | 11 | 300 | 1.4 | -0.44px | Tables and numeric cells (`tnum`) |
| `{typography.slide-chapter}` | 20px | 10 | 400 | 1.4 | 0.4px | Chapter label (fixed slot, `tnum`) |
| `{typography.label-md}` | 20px | 10 | 400 | 1.0 | 0 | Pill labels |
| `{typography.caption}` | 18px | 9 | 400 | 1.4 | -0.36px | Sources, footnotes, footer, axis labels (`tnum`) |
| `{typography.micro-cap}` | 16px | 8 | 400 | 1.15 | 0.64px | Tags and eyebrows (uppercase for Latin only) |

### Principles
- **Thin weight is the brand.** Display, title, subtitle, and body tiers render at weight 300. Only small functional text (chapter label, labels, captions, tags, `heading-sm`) uses 400.
- **Negative tracking on display.** -0.025em on cover and section titles and -0.02em on slide titles, easing to -0.01em at heading sizes and 0 at body sizes.
- **Tabular figures for every number.** KPIs, table cells, chart labels, chapter numbers, and page numbers all use `font-feature-settings: "tnum"`, and numeric table columns are right-aligned.
- **`ss01` globally.** Apply it on the slide root so every text role inherits it.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat | Default; most cards (border or soft fill only) |
| 1 | `box-shadow: rgba(0,55,112,0.08) 0 2px 4px` | Card lift on white when cards sit over the mesh |
| 2 | `box-shadow: rgba(0,55,112,0.08) 0 12px 32px, rgba(0,55,112,0.04) 0 3px 8px` | Product mockup panels |
| 3 | Gradient mesh | Cover, section divider, and closing only |

### Decorative Depth
The gradient mesh is the depth system. On slides, build it as an SVG of 5–6 large ellipses using the cream / sherbet / lavender / indigo / ruby / magenta stops, blurred with `feGaussianBlur` (stdDeviation ≈ 100–140). For PPTX, render it to a PNG and place it as a background image. Content slides never carry the mesh in the body; their only brand atmosphere is the 6px top strip.

## Shapes

### Border Radius Scale (scaled ~1.33× from web for the 1920 canvas)

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | Table chrome, tiny tags |
| `{rounded.sm}` | 8px | Inputs inside mockups, small chips |
| `{rounded.md}` | 12px | Compact cards, callouts |
| `{rounded.lg}` | 16px | Feature cards, option cards, stat tiles, takeaway bar |
| `{rounded.xl}` | 24px | Product mockup chrome |
| `{rounded.pill}` | 9999px | Pills and tags; never rectangular |

### Photography Geometry
The brand favors **product UI mockups** over photography. Dashboard composites sit inside `{rounded.xl}` containers with a Level 2 shadow. Real photography appears only in customer-logo strips and the rare case-study card, inset at 4:3 with no shadow, and it must still align to the grid and reach the body floor.

## Components

### Slide Chrome
**`slide-chapter-label`**: `{typography.slide-chapter}`. The number is in `{colors.primary}` and the name in `{colors.ink-mute}`. Fixed at x 96, y 64.

**`slide-title`**: `{typography.slide-title}`, `{colors.ink}`, one line. Fixed at x 96, y 104.

**`slide-subtitle`**: `{typography.slide-subtitle}`, `{colors.ink-secondary}`, one line, always present. Fixed at x 96, y 180.

**`slide-header-rule`**: a 1px `{colors.hairline}` line, x 96–1824, at y 248.

**`slide-footer`**: `{typography.caption}`, `{colors.ink-mute}`. The source is on the left and the page number on the right. Fixed at y 1000.

### Body Blocks
**`takeaway-bar`**: `{colors.canvas-soft}` fill, `{rounded.lg}`, 88px tall, fixed at y 888–976, padding 0 32px, content vertically centered. It holds a `pill-tag-soft` label (e.g. "Key takeaway") followed by one sentence in `{typography.body-lg}`. One line only.
- `takeaway-bar-dark`: `{colors.brand-dark-900}` fill with `{colors.on-primary}` text. Use it at most once per chapter, for the chapter's most important conclusion.

**`card-feature-light`**: `{colors.canvas}`, 1px `{colors.hairline}` border, padding 32px, `{rounded.lg}`.

**`card-feature-soft`**: `{colors.canvas-soft}`, no border, padding 32px, `{rounded.lg}`. The default for rows of 3–4 cards.

**`card-cream-band`**: `{colors.canvas-cream}`, padding 32px, `{rounded.lg}`. A warm interlude; at most one per slide.

**`card-option`**: `{colors.canvas}`, 1px `{colors.hairline}` border, padding 32px, `{rounded.lg}`. Name in `{typography.heading-lg}`, key figure in `{typography.stat-lg}`, body in `{typography.body-md}`, and a verdict or metric pinned to the bottom.

**`card-option-featured`**: `{colors.brand-dark-900}` with `{colors.on-primary}` text and the same structure as `card-option`. Marks the recommended option, with at most one per slide and an optional `pill-primary` badge ("Recommended").

**`stat-tile`**: `{colors.canvas-soft}`, padding 24px 32px, `{rounded.lg}`. A `micro-cap` label in `{colors.ink-mute}`, then the value in `{typography.stat-xl}` with `tnum`, then a `caption` delta (positive in `{colors.primary}`, negative in `{colors.ruby}`). Tiles in a row share one height.

**`table-tabular`**: Header cells use `table-header-cell` (`{typography.caption}`, `{colors.ink-secondary}` on `{colors.canvas-soft}`). Body cells use `{typography.body-tabular}`, with 1px `{colors.hairline}` row dividers and no vertical lines. Numbers are right-aligned with `tnum`. Row height is 48–72px; stretch the rows to reach the body floor before adding anything else.

**`card-dashboard-mockup`**: `{colors.canvas}`, `{typography.body-tabular}`, padding 24px, `{rounded.xl}`, Level 2 shadow. Often holds nested mini-mockups: a code preview, a dashboard table, and a chart card.

### Pills & Tags
**`pill-primary`**: `{colors.primary}` fill, `{colors.on-primary}` text, `{typography.label-md}`, padding 10px 20px, `{rounded.pill}`. The single filled indigo element on a slide.

**`pill-tag-soft`**: `{colors.primary-bg-subdued-hover}` fill, `{colors.primary-deep}` text, `{typography.micro-cap}`, padding 6px 12px, `{rounded.pill}`. Category tags and takeaway labels.

### Charts & Data
- **Series colors:** highlighted series in `{colors.primary}`; comparison series in `{colors.primary-bg-subdued-hover}`, then `{colors.ink-mute}`; baselines and totals in `{colors.brand-dark-900}`; `{colors.ruby}` only for negative values or a single call-out.
- Gridlines in `{colors.hairline}`. Axis labels in `{typography.caption}`, `{colors.ink-mute-2}`, with `tnum`.
- Prefer direct labels over legends. Charts expand to fill their panel's full height.

### Signature Components
**Gradient Mesh Backdrop**: pastel cream → sherbet → lavender → indigo → ruby stops, blurred across the top of cover, section-divider, and closing slides. Built as SVG or a rendered image, not a flat CSS gradient.

**Top Gradient Strip**: the 6px full-bleed mesh echo at y = 0 on every content slide.

**Composited Dashboard Mockup**: a multi-panel faux product UI (IDE panel, dashboard table, chart card) inside `{rounded.xl}` containers with Level 2 shadows. Use it for slides about a product or system.

**Tabular-Figure Money Type**: every number showing money, a count, or a percentage uses `tnum`. It is the quiet signal of financial precision.

## Do's and Don'ts

### Do
- Output 16:9 only, on the 1920 × 1080 reference canvas (or 13.333 × 7.5 in).
- Place the chapter label, title, subtitle, header rule, and footer at the identical coordinates on every content slide, built once as a master.
- Fill the body to the floor: equal-height cards, scaled visuals, bottom-pinned metrics, and a takeaway bar where needed.
- Use real content from the source material for every block.
- Keep `{colors.primary}` to one filled element per slide, plus small accents.
- Render display and title tiers at weight 300 with negative letter-spacing.
- Use `tnum` on every number, and apply `ss01` globally.
- Where the deck is about a product, show the product (a composited mockup) rather than describing it.

### Don't
- Don't use 4:3, portrait, A4, or a scrolling page format.
- Don't move, resize, restyle, or omit the chapter label, title, subtitle, or footer on any content slide.
- Don't let a title or subtitle wrap to a second line, and don't auto-shrink them; rewrite them shorter.
- Don't leave the lower body empty, center the body vertically, or let card bottoms be ragged.
- Don't fill space with fabricated data, decorative icons, placeholder boxes, or repetition of the title.
- Don't put body content into the header (y < 280) or footer (y > 976) zones.
- Don't go below the minimum sizes (22px body, 18px caption, 16px tag).
- Don't put the gradient mesh behind body content on content slides.
- Don't bump display weight above 300, and don't use indigo as a body-text color.
- Don't add accent colors outside the documented palette, and don't add traffic-light green or yellow.
- Don't replace pills with rounded rectangles for tags and badges.

## Slide QA Checklist

Before delivering, check every slide:

1. The canvas is 16:9 (1920 × 1080 px or 13.333 × 7.5 in).
2. The chapter label, title, subtitle, header rule, and footer sit at the exact coordinates in the Fixed Slide Chrome table. Overlaying any two content slides shows a pixel-identical header.
3. The title is one line, the subtitle is one line, and both are present. The chapter name is spelled identically across its chapter.
4. The lowest body element ends between y = 904 and y = 976, card bottoms are even, and the body is top-anchored.
5. Nothing crosses into the header or footer, and no text is below the minimum sizes.
6. Every number uses `tnum`, and there is at most one filled indigo element per slide.
7. The mesh appears only on cover, section-divider, and closing slides; content slides carry only the top strip.
8. Every cover and every section divider uses its own fixed coordinates consistently.

## Iteration Guide

1. Focus on ONE component or slide type at a time.
2. Reference component names and tokens directly (`{colors.primary}`, `{typography.slide-title}`, `{rounded.pill}`).
3. Run `npx @google/design.md lint DESIGN.md` after edits.
4. Add new variants as separate entries; never change the fixed-chrome coordinates per slide.
5. Default body to `{typography.body-md}` (24px); use `{typography.body-tabular}` for any money or numeric cell.
6. Apply `ss01` globally on the slide root; apply `tnum` per element on numeric content.
7. The fixed chrome and the fill-to-floor rule are non-negotiable on content slides.
