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
- Use `box-sizing` inside `.card`. End the declaration with `;`.
---

A box has content, padding, and border. By default, `width` normally sizes the content box, so padding and border add to the visible outer width. With `box-sizing: border-box`, the declared width includes all three layers. Margin stays outside either measurement. Switching box sizing does not remove padding or make margin part of the box's declared width.

```css
.card {
  width: 240px;
  padding: 20px;
  border: 2px solid navy;
  box-sizing: border-box;
}
```

Before your edit, this card uses `content-box`. Its `240px` content width, two `20px` padding sides, and two `2px` border sides add up to a `284px` outer width. With `border-box`, that same declared width becomes the `240px` outer width. The content area is then `196px` wide.

The universal selector `*` matches every element. The earlier seed-packet page used it to supply `border-box` throughout the page. Here, apply the property to `.card` yourself. You should see the outer box narrow while its padding and border stay the same.

## Your Tasks

1. In `style.css`, set `box-sizing: border-box;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
