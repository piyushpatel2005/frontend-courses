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
- Add `justify-content` to `.tool-row` to distribute its remaining main-axis space.
---

The dashed `.tool-row` is wider than its three cards. The room left after the cards and any gaps take their space is **free space**. `justify-content` decides where to put that remaining room along the main axis.

Here `display: flex` uses the default `row` direction. `justify-content: space-between` puts free space between the cards. The first and last cards sit against the inside edges of the row's padding, not against its outer border. Unlike a fixed gap, this extra space grows when the row gets wider. With `flex-direction: column`, the same property would distribute vertical free space instead.

## Your Tasks

1. Set `.tool-row` to `justify-content: space-between;`.

Run at a width where all three cards fit. The starter gathers them at the start of the dashed row. After your change, the outer cards should sit at opposite inner edges and the middle card should have equal extra room on either side. Submit checks the row's justification setting.
