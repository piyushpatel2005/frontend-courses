---
title: Rotating a box
slug: transforms
order: 4
language: css
runtime: srcdoc
lesson_type: coding
summary: Rotate the painted box without rearranging surrounding layout.
seo_title: Rotating a box | Introduction to CSS
seo_description: Rotate the painted box without rearranging surrounding layout.
seo_keywords:
- CSS
- rotating a box
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

Give one note a slight tilt while leaving the neighboring card in place. This is a fresh two-card example; it does not continue the color-system card.

`transform: rotate(-3deg)` turns `.tilted` by three degrees counterclockwise. `deg` means degrees; a positive value turns clockwise. The browser still reserves the card's original, unrotated space in the Flexbox row. Its painted edges can extend outside that space, so leave a gap around transformed items.

`transform-origin: left center` chooses the pivot: the left edge, halfway down. Without it, rotation uses the center of the card.

![An illustrative note rotates around its left-center pivot while its layout space stays unchanged.](transform-pivot.svg)

## Your Tasks

1. Set `.tilted` to `transform: rotate(-3deg);`.

Use **Run** to inspect your change, then **Submit** to check it.
