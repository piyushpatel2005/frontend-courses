---
title: Text color and background color
slug: style-coral-exhibit
order: 2
language: css
runtime: srcdoc
lesson_type: coding
summary: Set separate text and background colors on a specimen card.
seo_title: Text color and background color | Introduction to CSS
seo_description: Set separate text and background colors on a specimen card.
seo_keywords:
- CSS
- text color and background color
hints:
- '`background-color` paints behind content. Use `color` to change the letters.'
---

The first rule changed text. A background is separate: `background-color` paints behind an element, while `color` paints its letters. A background on `body` also fills the page canvas in this example.

```css
p {
  color: navy;
  background-color: ivory;
}
```

Here the paragraph has dark text on a light background. A value beginning with `#`, such as `#1b4d8c`, is a hexadecimal color code. Copy the supplied codes exactly for this exercise. Color formats get their own lesson later.

The HTML already contains a heading and paragraph. The two empty rules in `style.css` are your edit sites. After the first change, the page should be pale while the heading keeps its default color. After the second, only the heading should be blue. Leave the paragraph text unchanged.

## Your Tasks

1. In the supplied `body` rule, set `background-color: #f6f8fb;`.
2. In the supplied `h1` rule, set `color: #1b4d8c;`.

Use **Run** to inspect your change, then **Submit** to check it.
