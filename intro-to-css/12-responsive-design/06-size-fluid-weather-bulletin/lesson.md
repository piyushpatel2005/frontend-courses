---
title: Combine fluid width, automatic columns, and bounded padding
slug: size-fluid-weather-bulletin
order: 6
language: css
lesson_type: coding
runtime: srcdoc
summary: Build a fluid forecast with min(), auto-fit minmax(), and clamp().
seo_title: Combine fluid width, automatic columns, and bounded padding | Introduction to CSS
seo_description: Build a fluid forecast with min(), auto-fit minmax(), and clamp().
seo_keywords:
- CSS
- combine fluid width, automatic columns, and bounded padding
hints:
- "Use `min()` on the shell, auto-fit/minmax on `.bulletin`, and `clamp()` on every card\u2019s padding."
---

The morning and afternoon forecast cards already have a basic grid and colors, but still need fluid sizing. Combine the three independently practiced sizing techniques. Work in `style.css`. The supplied markup needs no edits.

`min()` picks the smaller width, `minmax()` gives a grid column a minimum and a flexible maximum, and `clamp()` keeps padding between two bounds. Add the rules in this order and preview after each one.

## Your Tasks

1. Set `.page-shell` width to `min(92%, 48rem)` so the page has breathing room but stops growing beyond 48rem.
2. Set `.bulletin` `grid-template-columns` to `repeat(auto-fit, minmax(14rem, 1fr))` so cards can stack or share a row as space permits.
3. Set `.card` padding to `clamp(1rem, 3vw, 2rem)` so it grows within those bounds.

This starts a fresh bulletin rather than continuing the preceding 42rem media-query answer. Its CSS intentionally has no breakpoint: available container space determines the columns. The 14rem minimum still needs enough room for one column. Check ordinary phone widths rather than assuming it can shrink indefinitely.


Run and Submit after each task. First the shell becomes centered and capped. Next the cards can stack or share a row based on their container. Finally their inner spacing changes within the clamp bounds. Compare about 400px and 800px viewports, remembering that this fresh page has no media-query breakpoint.
