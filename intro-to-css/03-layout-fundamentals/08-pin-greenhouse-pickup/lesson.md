---
title: "Practice relative and absolute positioning"
slug: pin-greenhouse-pickup
order: 8
language: css
lesson_type: coding
runtime: srcdoc
summary: Use relative and absolute positioning to attach a pickup pin to a seed swap
  map card.
seo_title: "Practice relative and absolute positioning | Introduction to CSS"
seo_description: Use relative and absolute positioning to attach a pickup pin to a
  seed swap map card.
seo_keywords:
- CSS
- practice relative and absolute positioning
hints:
- Position the card before positioning the pin.
- Put both offsets in the `.pickup-pin` rule.
---

The preceding lesson positioned “Today” inside a card. This greenhouse notice needs a “Saturday” pin in the same corner. Border, padding, and colors are supplied. Add the positioning declarations in `style.css`.

Give the card a reference position first. Then remove the pin from normal flow before setting its offsets. Each step has a check. Offsets do not move a static pin, so applying a top or right value before positioning it will not yet produce the final layout. The pin may briefly look misplaced while its offsets are unfinished.

## Your Tasks

1. Set `.map-card` to `position: relative;`.
2. Set `.pickup-pin` to `position: absolute;`.
3. Set `.pickup-pin` to `top: 12px;`.
4. Set `.pickup-pin` to `right: 12px;`.

## Follow the offsets

Run and Submit after each task. The first step alone should not move the card or remove its normal space. After the second, the pin no longer reserves a line above the heading. The remaining steps choose its top and right inset. The finished pin sits 12px inside the top and right inner border edges, without taking a line above the heading. Leave the supplied padding so the pin does not cover the message.
