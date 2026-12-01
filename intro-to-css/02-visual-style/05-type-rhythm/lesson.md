---
title: Font families and fallbacks
slug: type-rhythm
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Choose a font family with a generic fallback for unavailable fonts.
seo_title: Font families and fallbacks | Introduction to CSS
seo_description: Choose a font family with a generic fallback for unavailable fonts.
seo_keywords:
- CSS
- font families and fallbacks
hints:
- Use `font-family` inside `body`. End the declaration with `;`.
---

Color changes letters without changing their shapes. `font-family` chooses the typeface. The browser tries the comma-separated list from left to right:

```css
body { font-family: Arial, sans-serif; }
```

`Arial` is a named font. The `sans-serif` keyword is a generic category the browser can always resolve. Serif fonts have finishing strokes, while sans-serif fonts generally do not. Font availability differs between devices, so the same family list can render differently. Quote names containing spaces, such as `"Times New Roman"`.

Text descendants normally inherit the body's family unless they have a declaration of their own. Set one family list for the whole supplied note. No font download is required. Look for serif letterforms after your edit. Georgia appears when it is available, otherwise the browser uses its available serif fallback.

## Your Tasks

1. In `style.css`, set `font-family: Georgia, serif;` in the `body` rule.

Use **Run** to inspect your change, then **Submit** to check it.
