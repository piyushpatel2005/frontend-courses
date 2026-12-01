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
- 'Add `display: flex` to the parent `.kit-row`, not to each card.'
---

You have already arranged individual boxes with display and positioning. These three cards start as ordinary block elements stacked one below another. `display: flex` on `.kit-row` changes how that section arranges its direct children: Map, Snacks, and First aid become **flex items**. Put the layout rule on their parent, not on each card.

Flexbox works along two directions, called axes. The **main axis** follows `flex-direction`. With `row`, these English, left-to-right cards run across the page. With `column`, they run down the page. The **cross axis** is perpendicular to the main axis, so it changes too. “Main” does not always mean horizontal.

![Row has a horizontal main axis. Column has a vertical main axis. Both examples show the three trail-kit cards.](flex-axes.svg)

In `style.css`, `gap: 1rem` leaves space between the cards. A `rem` is based on the root element's font size. With the usual 16px default, this gap is 16px. Unlike padding, it does not create space inside a card.

## Your Tasks

1. Set `.kit-row` to `display: flex;`.

Run the starter to see the stacked cards. After the change, Map, Snacks, and First aid should share a row with space between them. The supplied `flex-direction: row` chooses the main axis but cannot arrange the cards until their parent becomes a flex container. Submit checks that parent layout setting.
