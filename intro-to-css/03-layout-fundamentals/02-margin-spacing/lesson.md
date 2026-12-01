---
title: Margins outside the box
slug: margin-spacing
order: 2
language: css
runtime: srcdoc
lesson_type: coding
summary: Set vertical and horizontal margin values to separate neighboring boxes.
seo_title: Margins outside the box | Introduction to CSS
seo_description: Set vertical and horizontal margin values to separate neighboring
  boxes.
seo_keywords:
- CSS
- margins outside the box
hints:
- Use `margin` inside `.card`. End the declaration with `;`.
---

Padding separates content from its own border. **Margin** adds space outside the border. With two values, the `margin` shorthand reads vertical, then horizontal:

```css
.card { margin: 16px 0; }
```

This means `16px` above and below, and zero on the left and right. Four values read clockwise: top, right, bottom, left. One value applies to every side. Margins are transparent. A card's background does not paint into them, so the new outer space should show the page behind the card rather than extend its surface.

Adjacent vertical margins in normal block layout can collapse instead of adding together. Do not assume that two `16px` margins always produce a `32px` gap. The neighboring paragraphs have browser-default vertical margins. Those may collapse with the card's margins, so the visible gap is not necessarily their sum. Keep the supplied border and padding unchanged. Your task checks all four requested margins rather than an assumed sum.

## Your Tasks

1. In `style.css`, set `margin: 24px 0;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
