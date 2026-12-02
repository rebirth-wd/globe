# QA report (2 December 2026)

## Checks run on the final build

| Check                             | Result                                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run check` (astro check)     | 0 errors, 0 warnings, 0 hints                                                                      |
| `npm run lint` (ESLint)           | clean                                                                                              |
| `npm run format:check` (Prettier) | clean                                                                                              |
| `npm run build`                   | complete (the Cloudflare adapter logs a cancelled `Request.cf` fetch; harmless)                    |
| `npm run smoke`                   | 5 routes pass: 200, one h1, title, description, canonical, no console errors, no overflow 320–1680 |
| `npm run qa:layout`               | pass against the baseline recorded from this build (geometry 1px, screenshots 0.3%)                |
| `npm run qa:motion`               | pass; no reveal target left hidden with reduced motion                                             |

Routes: `/`, `/social/`, `/social/<post>/` (14 posts), `/about/`, `/events/`. The smoke test and gates cover one post.

## Against the reference (section heights at 1680, `node qa/layout-gate.mjs --reference`)

Within 3px: header, home hero, social title, social load-more, about gallery, about banner.
Outside 3px, all driven by content rather than layout rules (spacing, type and card metrics match the reference):

| Section              | Ours        | Reference  | Why                                                                  |
| -------------------- | ----------- | ---------- | -------------------------------------------------------------------- |
| home quotes          | 363         | 424        | longest real quote is 2 lines; the reference's is 4                  |
| home latest          | 769         | 848        | shorter post excerpts (card text box 209 vs 288)                     |
| home what's on       | 816         | 792        | extra date line in the feature row                                   |
| social posts         | 1986        | 2168       | shorter excerpts                                                     |
| post title / content | 1095 / 2885 | 387 / 4765 | cover photo sits in the title section; fewer, smaller gallery images |
| about intro          | 1389        | 1586       | shorter statements                                                   |
| about highlights     | 578         | 928        | four short cards (reference has more, longer ones)                   |
| events listings      | 2639        | 1545       | more rows, tabs and an intro                                         |
| footer (all pages)   | 1106        | 1414       | no newsletter form or partner logos (nothing real to put there)      |

Section y positions on About and Events differ by design: those pages start partway down the reference page.
Full report: `qa/output/reference-report.txt` after running the command.

## Content for review

- **Stock photos.** Every photo except the cover is from Unsplash (credited in `docs/CREDITS.md`). They are not
  of The Globe; post galleries in particular should be replaced with the pub's own crowd photos.
- **Inferred post dates.** Facebook showed relative dates for these posts, so the dates are estimates:
  raffle winners (22 Nov), Jag the Joker jackpot (19 Nov), Moshin' the Mangroves (10 Oct), We're hiring (15 Nov).
- **Quote attributions.** The home quotes are real lines from Facebook. Three are the pub's own slogans
  (attributed to "The Globe"); one is from a local band's post (attributed to "A local band, on Facebook").
- **No opening hours** anywhere: they are not published on the Facebook page.
- **Meals** are not mentioned: not found on the Facebook page. Add once confirmed.
- **Accommodation** is mentioned (About story, FAQ) with no booking or room details, as agreed with Alex.
- **About story** paraphrases an undated directory-listing paragraph (see `docs/CONTENT-SOURCES.md`).
- **Copy beyond the facts** to check: "A big night of local bands to close out the year" (album launch), the
  footer line "Pull up a stool in the Pool Room or find a spot in the garden bar", and the About statements.
- **Site URL** is the Cloudflare Workers address (`https://globe-hotel.alexharris0079.workers.dev`) until a custom domain is set; set `SITE_URL` at build time for the real domain
  (canonical, sitemap, OG tags and robots.txt).

## Known gaps

- Plus Jakarta Sans has wide side bearings on `.`, `,` and `'` at heavy weights, so punctuation in big headings
  looks loosely spaced. It is the font's design; character reveals restore normal text (and kerning) when done.
- The reference site was not reachable from the build machine; page details come from the measurements in
  `docs/reference/` and `qa/reference/geometry.json` taken earlier.
- Screenshot baselines (`qa/baseline/`, about 39 MB) are tied to this machine's Chromium and fonts; re-record with
  `--update` if the gate runs elsewhere.
