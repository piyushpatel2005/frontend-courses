---
title: Make the Tool Checkout Table Scroll
slug: make-tool-checkout-table-scroll
order: 2
language: css
summary: Keep checkout columns readable with a minimum table width and scrolling wrapper.
seo_title: Make the Tool Checkout Table Scroll | Introduction to CSS
seo_description: Keep checkout columns readable with a minimum table width and scrolling
  wrapper.
seo_keywords:
- CSS
- make the tool checkout table scroll
lesson_type: coding
runtime: srcdoc
hints:
- Put `overflow-x` on `.table-wrap` and `min-width` on `table`, not the other way around.
---

The supplied checkout table already has headings, data, and cell styles. Like the preceding inventory, it needs a minimum width for readable columns and a wrapper that handles the extra width on a phone. Edit only `style.css`.

## Your Tasks

1. Set `.table-wrap` to `overflow-x: auto` so its contents can scroll horizontally when needed.
2. Set `table` to `min-width: 32rem` so its columns keep enough room for the checkout information.

The supplied wrapper already has a keyboard tab stop, a region name, and a focus outline. Run Preview at about 360px wide, press Tab to focus that region, then use Right Arrow to reach the Desk column. The table may scroll; the whole page should not.

Widen the preview to see the whole table without scrolling, then Submit. The data stays in a real table instead of losing columns. The final project applies responsive sizing to a profile sheet.
