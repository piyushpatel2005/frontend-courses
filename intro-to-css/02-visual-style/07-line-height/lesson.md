---
title: Unitless line height
slug: line-height
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Give each line of a paragraph room without changing letter size.
seo_title: Unitless line height | Introduction to CSS
seo_description: Give each line of a paragraph room without changing letter size.
seo_keywords:
- CSS
- unitless line height
hints:
- Use `line-height` inside `p`. End the declaration with `;`.
---

Changing `font-size` changes letters. `line-height` changes the height of their line boxes. A unitless value multiplies the element's own font size: at `20px`, `line-height: 1.5` gives a `30px` line box.

```css
p { line-height: 1.5; }
```

A unitless line height is inherited as a multiplier, so children with different font sizes can scale their line boxes naturally. Very tight lines make a paragraph difficult to scan. Compare the supplied paragraph before and after your change. Its font size should stay the same. With the supplied `20px` font, the requested `1.7` gives a `34px` line box. If the paragraph font size changes, a unitless multiplier should scale its line boxes with it.

## Your Tasks

1. In `style.css`, set `line-height: 1.7;` in the `p` rule.

Use **Run** to inspect your change, then **Submit** to check it.
