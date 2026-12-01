---
title: Font size and CSS units
slug: font-size
order: 6
language: css
runtime: srcdoc
lesson_type: coding
summary: Set text size in rem units relative to the document root.
seo_title: Font size and CSS units | Introduction to CSS
seo_description: Set text size in rem units relative to the document root.
seo_keywords:
- CSS
- font size and css units
hints:
- Use `font-size` inside `p`. End the declaration with `;`.
---

A font family chooses letter shapes. The `font-size` property chooses their size. A CSS pixel, written `px`, is a reference unit, not necessarily one physical screen pixel. Relative units let text respond to its surroundings.

`1rem` is the root element's font size. With the supplied `html { font-size: 16px; }`, `1.5rem` is `24px`. For `font-size`, `em` is relative to the parent's font size instead. Use `rem` here to keep the calculation tied to the root rather than nested parents. Your `1.25rem` paragraph should be `20px` with the supplied root size. If that root becomes `24px`, the same paragraph should become `30px` without editing its rule.

```css
.caption { font-size: 0.875rem; }
```

The fixed root size is supplied for this comparison, not a requirement for every site. In ordinary pages, respecting the browser's default text size helps visitors who use larger fonts.

## Your Tasks

1. In `style.css`, set `font-size: 1.25rem;` in the `p` rule.

Use **Run** to inspect your change, then **Submit** to check it.
