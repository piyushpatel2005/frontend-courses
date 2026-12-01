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
- "Put the rotation on `.tilted`. The supplied `transform-origin` chooses its left-edge pivot."
---

Give one note a slight tilt while leaving the neighboring card in place. This is a fresh two-card example. It does not continue the color-system card. The tilt is static unless an animation or transition changes it.

`transform: rotate(-3deg)` turns `.tilted` by three degrees counterclockwise. `deg` means degrees. Positive values turn clockwise in this left-to-right page. The browser still reserves the card's original, unrotated space in the Flexbox row. Its painted edges can extend outside that space, so leave a gap around transformed items.

`transform-origin: left center` chooses the pivot: the left edge, halfway down. Without it, rotation uses the center of the card.

![An illustrative note rotates around its left-center pivot while its layout space stays unchanged.](transform-pivot.svg)

## Your Tasks

1. Set `.tilted` to `transform: rotate(-3deg);`.

Run the starter, then apply the tilt. Pinned: dawn walk should turn slightly counterclockwise while Fern survey keeps its layout position. The left-center pivot is already supplied. Submit checks the rotation, not a movement of neighboring layout boxes.
