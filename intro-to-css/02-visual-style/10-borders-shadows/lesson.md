---
title: Borders around a box
slug: borders-shadows
order: 10
language: css
runtime: srcdoc
lesson_type: coding
summary: Draw a consistent border with width, line style, and color.
seo_title: Borders around a box | Introduction to CSS
seo_description: Draw a consistent border with width, line style, and color.
seo_keywords:
- CSS
- borders around a box
hints:
- Use `border` inside `.card`. End the declaration with `;`.
---

A background fills a surface. A **border** marks its edge. The `border` shorthand sets three values for all four sides:

```css
.card { border: 1px solid navy; }
```

Read the values as width, line style, and color. Without a visible line style such as `solid`, setting width alone may show no border. You can target one side with `border-left` or use longhands such as `border-top-width`. This task applies the same complete border on every side. Both supplied cards should gain a thin amber outline, not just a line along one edge.

The supplied cards already have backgrounds and spacing. Their layout is setup, not part of your task. Adding a border can take up space. The box-model module will explain where that space goes.

## Your Tasks

1. In `style.css`, set `border: 2px solid #f59e0b;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
