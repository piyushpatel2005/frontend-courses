---
title: Flex containers and axes
slug: flex-direction
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Create a flex container and identify its main and cross axes.
seo_title: Flex containers and axes | Introduction to CSS
seo_description: Create a flex container and identify its main and cross axes.
seo_keywords:
- CSS
- flex containers and axes
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

Without a layout rule, the three cards would be ordinary block elements stacked one below another. `display: flex` on `.kit-row` changes how that section arranges its direct children: Map, Snacks, and First aid become **flex items**. Put the layout rule on their parent, not on each card.

Flexbox works along two directions, called axes. The **main axis** follows `flex-direction`. With `row`, these English, left-to-right cards run across the page. With `column`, they run down the page. The **cross axis** is perpendicular to the main axis, so it changes too. “Main” does not always mean horizontal.

![Row has a horizontal main axis; column has a vertical main axis. Both examples show the three trail-kit cards.](flex-axes.svg)

In `style.css`, `gap: 1rem` leaves space between the cards. A `rem` is based on the root element's font size; with the usual 16px default, this gap is 16px. Unlike padding, it does not create space inside a card.

## Your Tasks

1. Set `.kit-row` to `display: flex;`.

Use **Run** to inspect your change, then **Submit** to check it.
