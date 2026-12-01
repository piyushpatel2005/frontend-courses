---
title: Practice main-axis spacing with justify-content
slug: space-trail-tools
order: 4
language: css
summary: '`justify-content` distributes items along the main axis.'
seo_title: Practice main-axis spacing with justify-content | Introduction to CSS
seo_description: '`justify-content` distributes items along the main axis.'
seo_keywords:
- CSS
- practice main-axis spacing with justify-content
lesson_type: coding
hints:
- Use `justify-content` to distribute spare room along the main axis.
- Run Preview before Submit to inspect the visible result.
runtime: srcdoc
---

The preceding row distributed spare room between three cards. This row contains a Compass, Torch, and Whistle. Give the tools room to separate without adding margins to each card.

The row already uses `display: flex`, as in the preceding lesson. Its default direction is `row`, so justification acts horizontally here. Its dashed border and inner padding are ready. The supplied `overflow-wrap: anywhere` lets tool names wrap when the preview is narrow. Edit `.tool-row` in `style.css`. You do not need to change the HTML.

## Your Tasks

1. Set `.tool-row` to `justify-content: space-between`.

Run the starter to see the cards gather at the start. After your change, the outer cards should reach the row's inner edges, with the remaining room shared between them. Make the preview wider and notice that the spaces between the tools grow. Submit checks the distribution at two available widths, not just at the size currently on screen.
