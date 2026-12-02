# Reference: home page (measured at 1680x1000, html font-size 10px)

Global: --site-gutter 16px, --col-gutter 16px, 6 columns, --header-height 56px.
Timings: fast .1s, reg .3s, slow .5s. Body 18px/26.1px (1.45) weight 400. Headings weight 800.
Button: 18px/1 800 uppercase ls -0.02em, padding 8px, magenta bg, white text, radius 0. Hover: colour/bg transition .3s.
Button--lg: 22px, padding 16px. Button--purple: violet bg.

## header (fixed, 56px, transparent over hero, text #f4ede9 while over hero; ends "bottom-=56 top" of hero)

- wordmark svg x16 y20 139x16
- nav links 16px/22px 700, full height 56, first at x191 (16px gaps between links); a 1px divider before nav
- right: Donate button (x1447 y11 90x34), Instagram 20x20 at x1553, Facebook 9x20 at x1593, divider, basket 22x19 at x1642
- body.scrolling-down class toggled by scroll direction (header hides on scroll down)

## hero (y0, h=100vh=1000)

- full-bleed photo, black bg under picture, no overlay
- h1 x16 y416 w1134 (≈ 4 of 6 cols + ...), 80px/80px 800, colour #f4ede9, 4 lines
- h4 40px/44px 800 ls -0.8px, directly below h1 (y816)
- button--lg button--purple x16 y894 (bottom padding 52px → bottom of button at 948 = 1000-52)

## reviews (y1000, h424, violet, padding 48px 16px)

- Flickity carousel, autoplay 6000ms, pageDots, wrap; slide = blockquote 56px/61.6px 800 ls -1.12px magenta, w1390
- cite on own line, 56px orange
- dots 18x18 round, gap 8px, selected magenta, others beige, at y358 within section

## home-news (y1504 = reviews end + 80 gap, h848)

- h2 80px/80px 800 black, x16
- 4 cards 400 wide, 16 gap, start y160 (80 below h2)
- card: picture 400x400 grey bg (#d9d9d9); content white bg, padding 16, h288
- card title 24px/28.8px 900 ls -0.48 ORANGE; excerpt 16px/22px 400; "Learn more" arrow svg 24x21 bottom-right (x+347,y+237 of content)
- hover: image scale 1.01, transition .5s ease

## opportunities (y2473 = 2352+121, h792)

- page-header--graphic: violet band h424 with ::after trail.png graphic (looping blob outlines), h2 144px/144px 800 ls -2.88 orange at y30
- job card: y+504 below band top, padding 80 top; h2.f-h4 40px/44px orange w816; excerpt 18px w539 at x848; Read button below

## footer (violet, h1414)

- footer__top: big wordmark svg 1093x126 centred at y80; two columns CONTACT/PRESS 24px 800 orange headings + 24px magenta links, centred
- footer__bottom: newsletter (539 wide, centred): h2 22px uppercase 800, p 18px, inputs 58px tall beige bg pad 16, checkbox label, submit button
- footer__donate: black band h94, p 18px 700 white + Donate button
- footer__details: beige band, footer nav 16px links, partner logos h35, legal 16px

## Motion (from main.js; GSAP 3.13 + ScrollTrigger + SplitText + ScrollTo)

- .js-load-in: set opacity 0; ScrollTrigger.batch start "top 95%", onEnter gsap.to(batch,{duration:.85, opacity:1, stagger:.05, ease:"power4"})
- .rich-text.js-load-in: animate its direct children instead
- .js-char-animate: SplitText chars; chars from {opacity:0, y:"25%"} to {opacity:1,y:0,duration:.5,ease:"power3.out",stagger:.02}, trigger "top bottom"
- header: ScrollTrigger on body onUpdate direction → body.scrolling-down; hero ScrollTrigger end "bottom-=56 top" → header-transparent
- Carousel (Flickity): autoplay 6000, cellAlign left, contain, wrapAround optional, draggable optional, ticker mode x -= .5px per frame
- scroll-to links: gsap scrollTo offsetY 55, duration .75
- video.js-lazy fade opacity .3s ease
- load-more cards fade, opacity .3s linear, 50ms stagger
