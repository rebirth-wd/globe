# Reference: component rules (from the reference stylesheet, summarised)

Reference breakpoints map to ours at every QA width: 600px → `sm` (768), 900px → `md` (992),
1200px → `lg` (1280), 1800px → `2xl` (1920, beyond the QA widths). Sizes below are px.
"desktop" = ≥ md (992) unless noted.

## Grid

- `grid-container`: 12-column CSS grid at desktop (6 below), column gap 16, side padding 16.
  Spans used: 6 of 12 = half (816 at 1680), 4 of 12 = third (539), 3 of 12 = quarter (400).

## Button

- inline-flex, centred; display font 800, uppercase, tracking -0.02em, line-height 1, radius 0.
- default: 18px, padding 8, magenta bg, white text. Hover: bg black, text white. Transition colour
  and background .3s.
- large: padding 16, 20px (22px ≥ md), line-height 1.2.
- variants: magenta (default), violet, black, white (hover → magenta/white), orange-red
  (black text; hover → magenta/white), beige (black text; hover → magenta/white).
- full-width option; "load more" style uses padding 15 30.

## Header (fixed, 56px tall, z above content)

- Default: beige bg, black text. Over the hero (until hero bottom - 56px): transparent bg,
  beige text. Background transition .3s.
- Links inherit colour, hover magenta, colour transition .3s.
- Left: wordmark 16px tall, then (≥ md) primary nav: links 16px weight 700 line-height 1.375,
  gap 16, padding-left 36, full header height; a 2px × 22px rule in currentColor sits 18px left of
  the first link. Current page link: 4px magenta bar along the bottom.
- Right (≥ md): CTA button, social icons (20px tall, gap 20) with a 2px × 22px rule 20px to their
  right, then a trailing icon. Below md: CTA + a 22px menu toggle (two 2px bars ±4px that rotate
  ±45° when open).
- Mobile menu (below md): full-screen black overlay that fades in (opacity, pointer-events);
  nav list at the bottom, display font 800, 40px (80px ≥ md), row gap 8; current link magenta;
  header becomes transparent with beige text while open; page scrolling locked.
- body gets a "scrolling down" state from scroll direction (used to hide sub-navigation).

## Hero (home)

- min-height 100dvh, sits behind the header (margin-top -56). Photo fills, `object-fit: cover`,
  on a black backing at opacity .8. Content: beige, padding 56 16 30 (bottom 52 ≥ md), title pushed
  to the bottom (margin-top auto). h1 max-width 20ch. A 24px/900 (20px below md) kicker line with
  8px gap (16 below md); button margin-top 8 (16 below md).

## Quote band ("reviews")

- violet bg, magenta text, padding 48 16. Carousel of quotes; page dots static below:
  margin-top 64, gap 8, left-aligned, 18px circles, beige; selected magenta; bg transition .3s.
- Carousel: autoplay 6s, pause on hover, wraps, page dots, no arrows.

## Section header

- centred, margin 40 top/bottom (80 ≥ md). h2 display 800, 40px (80 ≥ md), tracking 0, lh 1.

## Card (post)

- column flex; image wrapper 1:1, grey bg, overflow hidden; image cover; hover scales image 1.01
  over .5s ease.
- content: white bg, padding 16, column flex, items start.
- title: body font weight 900, 20px (24 ≥ md), lh 1.2, tracking -0.02em, orange-red, mb 16.
- excerpt: 12px (16 ≥ md), lh 1.375, mb 16.
- arrow link pushed to the bottom (margin-top auto), aligned end; its ::before stretches over the
  whole card so the card is one link.
- grid: 1 per row; 2 ≥ sm; 3 ≥ md; 4 ≥ lg (home listing is 4 from md).
- listing: row gap 15 (80 ≥ md), margin 40 (80 top / 120 bottom ≥ md); the main listing on the
  journal page has no margin.

## Graphic band (opportunities header)

- violet bg, orange-red text, padding-top 30, bottom 110 (250 ≥ md). h2 45px → 105 (≥ md) →
  144 (≥ lg), lh 1, tracking -0.02em.
- decorative trail graphic over the band (`::after`, mix-blend-mode difference, centred,
  190% wide → 95% ≥ md). We replace it with original looping artwork.

## Feature row (job card)

- 2px black top border, padding-top 20, bottom 44 (80 ≥ md). ≥ md: 12-col subgrid, text in cols 1–6,
  second column 7–11 (7–10 ≥ lg). Title orange-red, mb 12; link mt 34.
- the listing: padding-top 40 (80 ≥ md), bottom 0 (40 ≥ md).

## Footer

- violet bg, beige text.
- top: padding 80/80, 1px beige bottom border; big wordmark across cols 2–11 (3–10 ≥ lg);
  contact columns: margin-top 40, row-gap 30, each centred column; heading orange-red body font
  800 20px (24 ≥ md) lh 1.2; link magenta 800 margin-top 8: 16px lh 1.45 (18 ≥ md), and from sm
  20px lh 1.2 (24 ≥ md); underline on hover. ≥ lg each column spans 4, first starts col 3.
- bottom: padding 80 / 120, 16px (18 ≥ md) lh 1.45; centred column (cols 4–9, 5–8 ≥ lg):
  h2 uppercase display 800 20px (22 ≥ md) lh 1.2; p margin 8 0 32; inputs beige, centred text,
  min-height 56, mb 16, padding 16; submit mt 32.
- strip: black bg, white text, padding 30/30; centred row (column below md), 16px/700 (18 ≥ md),
  gap 8 (20 below md).
- details: beige bg, black text, padding 40/40, 12px (16 ≥ md) lh 1.375, links underlined (none on
  hover); nav links centred, gap 16 24; logos row margin-top 40; legal line margin-top 40, max 75ch.

## About: intro, gallery, oversized, banner, colour cards

- intro text block margin 48 (110 ≥ md), text in cols 4–9 of 12 (816 wide at 1680).
- gallery: carousel, draggable, centred cells, wraps, ticker (moves 0.5px per frame continuously);
  images 675×450 (480×320 below md), small gap.
- oversized: title uppercase display 800, 40 → 10vw (≥ sm) → 12vw capped 180 (≥ md), lh 1,
  tracking -0.02em, margin-top 20; then word + paragraph pairs in cols 4–9 (816 at 1680):
  word 45 → 105 (≥ md), lh 1, colours cycle magenta, orange-red, violet, magenta; paragraph mt 30.
- banner: full-bleed photo, no overlay.
- colour cards: margin 48 (110 ≥ md); heading centred magenta 45 → 105 (≥ md), mb 24 (64 ≥ md);
  cards violet bg, beige text, centred column, padding 40 16, 1 per row → 3 per row (≥ lg),
  row gap 16; title orange-red; paragraph weight 700.

## Events (networks list)

- h2 56/61.6 (30/33 below md), mb 48 (24 below md), padding 0 16.
- rows: image square in col 1 (of 4 at 1280/1680, wider at 768), content from the middle column:
  h3 orange-red 40/44 (24/26.4 below md), p mt 16, button mt 40. Row spacing ≈ 98 at 1680.
