# Decisions

Ambiguities in the brief, and how they were resolved. Newest at the bottom of each section.

## Structure

- **Section folders.** The brief's example folders (`services/ plans/ careers/ launch/`) are a template
  leftover. Sections live in folders named for this site's pages: `home/ social/ about/ events/`.
- **Data files.** `plans.ts` and `slides.ts` from the brief's list have no content on a pub site and
  are not created as empty files. Per-page data files (`home.ts`, `social.ts`, `about.ts`,
  `events.ts`) hold each page's copy; `faqs.ts` holds the Events page's "Good to know" answers.
- **Routes.** `/` (home), `/social/` (from the reference Journal), `/social/<post>/` (post pages with
  photo galleries), `/about/` and `/events/` (from the reference Partners & Networks page).

## Design tokens

- **One token source.** `src/styles/theme.css` merges the four style docs. Where DESIGN.md's
  approximate values disagree with values measured on the live reference, the measured value wins,
  because the QA tolerance is measured against the reference (e.g. body-sm line height 1.375 not
  1.45; body text tracking `normal`, headings -0.02em; 80px display tracking `normal`).
- **Root font size.** The reference sets `html { font-size: 10px }`. This site keeps the browser's
  16px root so rem values respect user font settings; every size is converted (px / 16).
- **Page max-width.** DESIGN.md lists 1200px, but the reference's content spans the full width with
  a 16px gutter at every size measured (1648px wide at 1680). The measured layout is used and the
  1200px token is not carried over.
- **Fonts.** DESIGN.md names Plus Jakarta Sans (display) and Inter (body) as free substitutes for
  GT Walsheim. Plus Jakarta Sans tops out at weight 800, so the reference's weight-900 card titles
  render at 800.
- **Breakpoints.** 480, 768, 992, 1280, 1440, 1920 (px). The reference switches its large type
  between 1280 and 768; this site does that at 992.

## Content

- **Copy source.** Facebook page read through the owner's signed-in Chrome on 2 Dec 2026; facts are
  listed in `docs/CONTENT-SOURCES.md`. Opening hours are not published there and are never stated.
- **Site URL.** No domain was given; `site` defaults to `https://globe-hotel.pages.dev` and can be
  set with the `SITE_URL` environment variable at build time.

## Photos

- **Unsplash access.** The cloud build machine cannot reach Unsplash, and the API key exists only in
  the repository secrets, so selection runs in `.github/workflows/unsplash.yml`: a search run saved
  previews, 36 photos were chosen by hand for palette fit, and a fetch run downloaded them and
  recorded each download with the API.
