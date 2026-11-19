---
title: Main-axis free space
slug: main-axis
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Distribute a flex row’s remaining space with justify-content.
seo_title: Main-axis free space | Introduction to CSS
seo_description: Distribute a flex row’s remaining space with justify-content.
seo_keywords:
- CSS
- main-axis free space
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

The dashed `.tool-row` is wider than its three cards. The room left after the cards and any gaps take their space is **free space**. `justify-content` decides where to put that remaining room along the main axis.

Here `display: flex` uses the default `row` direction. `justify-content: space-between` puts free space between the cards. The first and last cards sit against the inside edges of the row's padding, not against its outer border.

## Your Tasks

1. Set `.tool-row` to `justify-content: space-between;`.

Use **Run** to inspect your change, then **Submit** to check it.
