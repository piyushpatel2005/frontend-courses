---
title: Box shadows
slug: box-shadow
order: 12
language: css
runtime: srcdoc
lesson_type: coding
summary: Paint a soft shadow using offsets, blur, and a translucent color.
seo_title: Box shadows | Introduction to CSS
seo_description: Paint a soft shadow using offsets, blur, and a translucent color.
seo_keywords:
- CSS
- box shadows
hints:
- Use `box-shadow` inside `.card`. End the declaration with `;`.
---

A shadow suggests depth without adding space to the layout. `box-shadow` accepts horizontal offset, vertical offset, blur radius, and color:

```css
.card { box-shadow: 0 4px 8px rgb(0 0 0 / 20%); }
```

Here the shadow moves neither left nor right, falls `4px` downward, and blurs by `8px`. The slash introduces an alpha value: `20%` means partly transparent. An optional length after blur is the spread radius. It is omitted here. `none` removes the shadow.

Your task uses `rem` lengths instead of pixels. With a `16px` root, it has no horizontal shift, an `8px` downward shift, and a `16px` blur radius. The border and corner radius are supplied. Shadows may overlap neighboring content because they do not reserve layout space.

## Your Tasks

1. In `style.css`, set `box-shadow: 0 0.5rem 1rem rgb(120 53 15 / 20%);` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
