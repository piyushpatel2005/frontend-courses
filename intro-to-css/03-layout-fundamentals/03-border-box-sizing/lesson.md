---
title: Border-box sizing
slug: border-box-sizing
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Include padding and border inside a declared width.
seo_title: Border-box sizing | Introduction to CSS
seo_description: Include padding and border inside a declared width.
seo_keywords:
- CSS
- border-box sizing
hints:
- Use `box-sizing` inside `.card`; end the declaration with `;`.
---

A box has content, padding, and border. By default, `width` normally sizes the content box, so padding and border add to the visible outer width. With `box-sizing: border-box`, the declared width includes all three layers. Margin stays outside either measurement.

```css
.card {
  width: 240px;
  padding: 20px;
  border: 2px solid navy;
  box-sizing: border-box;
}
```

This card stays `240px` wide, leaving `196px` for its content. The universal selector `*` matches every element; a common setup uses it to apply `border-box` across a page. Your task targets only the supplied card. Compare its outer width before and after the change.

## Your Tasks

1. In `style.css`, set `box-sizing: border-box;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
