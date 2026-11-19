---
title: Practice a Mobile-First Forecast Grid
slug: layout-harbor-forecast
order: 2
language: css
summary: Set a narrow-screen grid and a 42rem two-column media query.
seo_title: Practice a Mobile-First Forecast Grid | Introduction to CSS
seo_description: Set a narrow-screen grid and a 42rem two-column media query.
seo_keywords:
- CSS
- practice a mobile-first forecast grid
lesson_type: coding
runtime: srcdoc
hints:
- Use `grid-template-columns` in both rules; the `@media` rule overrides the base only when its condition matches.
---

The illustrative forecast cards start in a grid, but they need an explicit one-column base and a wider layout. The HTML and the card styling are already supplied; edit only `style.css`.

In the preceding garden forecast, a media query changed the grid's columns when the viewport grew. Here use a 42rem breakpoint instead. The preview iframe is the viewport being tested, not the width of the whole course window. At the common initial font size of 16px, 42rem is 672px. Compare 400px and 800px previews; the wider rule also applies at exactly 672px.

## Your Tasks

1. Set `.forecast` to one `1fr` grid column by default, so the cards stack on a narrow screen.
2. Inside `@media (min-width: 42rem)`, set `.forecast` to `repeat(2, 1fr)` columns, so the cards share a row on a wide screen.

Submit after checking the narrow and wide views. The next lesson explores sizing that changes continuously rather than at one breakpoint.
