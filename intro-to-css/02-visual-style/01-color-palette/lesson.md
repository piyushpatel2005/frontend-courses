---
title: CSS color formats
slug: color-palette
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Express a text color with RGB channels and compare it with a hexadecimal
  color.
seo_title: CSS color formats | Introduction to CSS
seo_description: Express a text color with RGB channels and compare it with a hexadecimal
  color.
seo_keywords:
- CSS
- css color formats
hints:
- Use `color` inside `p`. End the declaration with `;`.
---

You have used names such as `purple` and codes beginning with `#`. A six-digit **hexadecimal color** has three pairs: red, green, and blue. Each pair ranges from `00` to `ff`. The `rgb()` function expresses the same channels as numbers from `0` to `255`.

```css
.note { color: rgb(0 0 128); }
```

This is the same navy as `#000080`. The function name and parentheses are part of the value. `rgb(0 0 0)` is black because every channel is zero. `rgb(255 255 255)` is white because every channel is at its maximum. You can also write comma-separated channels, such as `rgb(0, 0, 128)`.

The page has a white background. Give its paragraph a dark text color. Equal-looking valid color formats are accepted: the check compares the browser's resulting color, not your spelling. Keep words or other cues alongside colors rather than making color alone carry meaning.

## Your Tasks

1. In `style.css`, set `color: rgb(23 37 84);` in the `p` rule.

Use **Run** to inspect your change, then **Submit** to check it.
