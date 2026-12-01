---
title: Local stacking order
slug: stacking-order
order: 12
language: css
runtime: srcdoc
lesson_type: coding
summary: Use z-index to choose which positioned element paints above another.
seo_title: Local stacking order | Introduction to CSS
seo_description: Use z-index to choose which positioned element paints above another.
seo_keywords:
- CSS
- local stacking order
hints:
- Use `z-index` inside `.first`. End the declaration with `;`.
---

Positioned boxes can overlap. `z-index` sets their stacking level within a stacking context. A higher local level paints above a lower one.

```css
.label {
  position: relative;
  z-index: 2;
}
```

A **stacking context** paints as a group relative to its siblings. A positioned element with a non-`auto` `z-index` creates one. Sticky elements do too. A child cannot escape its parent's group just by choosing an enormous number.

The supplied boxes overlap deliberately. Both are positioned. The second box has `z-index: 1` and initially paints over the overlapping part of the first. Give the first a higher level so its blue surface paints above the yellow surface where they overlap. Leave the supplied positioning in place. This is a local comparison, not a rule that `2` beats every element on a page. Raising a child's number would not move it outside an ancestor's stacking context.

## Your Tasks

1. In `style.css`, set `z-index: 2;` in the `.first` rule.

Use **Run** to inspect your change, then **Submit** to check it.
