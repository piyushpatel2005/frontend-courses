---
title: Flexbox navigation groups
slug: flexbox-navigation
order: 13
language: css
runtime: srcdoc
lesson_type: coding
summary: Apply main-axis spacing to a title and a nested link group.
seo_title: Flexbox navigation groups | Introduction to CSS
seo_description: Apply main-axis spacing to a title and a nested link group.
seo_keywords:
- CSS
- flexbox navigation groups
hints:
- Put `justify-content` on `.nav-row`, which owns the title and the whole link group.
---

This header combines the Flexbox properties you have just used. Inspect `index.html`: `.nav-row` has two direct children, a `<strong>` title and a `.nav-actions` group. The two links are inside that group. Applying Flexbox to the outer header does not make deeper descendants its flex items. Flexbox arranges the title and the group, not all three pieces separately.

In `style.css`, `display: flex` makes those two children share a row. `justify-content: space-between` moves spare room between the groups. `align-items: center` lines up their vertical centers even though the padded links are taller than the title.

The supplied `gap: 1rem` keeps some space between the groups when little free room remains. The links use `inline-block` so they can sit beside one another with visible padding. They are not separate items in the outer flex row.

## Your Tasks

1. Set `.nav-row` to `justify-content: space-between;`.

Run to compare the two groups before and after your change. The title should remain at the start while the complete link group moves to the other inner edge. The links stay together inside that group. Submit checks the outer row's justification.
