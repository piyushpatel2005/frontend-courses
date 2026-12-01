---
title: Practice a scrollable table wrapper
slug: make-tool-checkout-table-scroll
order: 2
language: css
summary: Keep checkout columns readable with a minimum table width and scrolling wrapper.
seo_title: Practice a scrollable table wrapper | Introduction to CSS
seo_description: Keep checkout columns readable with a minimum table width and scrolling
  wrapper.
seo_keywords:
- CSS
- practice a scrollable table wrapper
lesson_type: coding
runtime: srcdoc
hints:
- "Put `overflow-x` on `.table-wrap` and `min-width` on `table`, not the other way around."
---

The supplied checkout table already has headings, data, and cell styles. Like the preceding inventory, it needs a minimum width for readable columns and a wrapper that handles the extra width on a phone. Edit only `style.css`.

## Your Tasks

1. Set `.table-wrap` to `overflow-x: auto` so its contents can scroll horizontally when needed.
2. Set `table` to `min-width: 32rem` so its columns keep enough room for the checkout information.

The supplied wrapper already has a keyboard tab stop, a region name, and a focus outline. Run Preview at about 360px wide, press Tab to focus that region, then use Right Arrow to reach the Desk column. The table can scroll inside its region while the whole page stays within the preview.

Widen the preview to see the whole table without scrolling, then Submit. The data stays in a real table instead of losing columns. The final project applies responsive sizing to a profile sheet.


Run and Submit after each change. After both tasks, use a narrow preview and keyboard arrows to reach Desk without losing Tool or Due. At a wide preview all three columns should fit without scrolling. Keep the real table headings, region name and visible focus outline.
