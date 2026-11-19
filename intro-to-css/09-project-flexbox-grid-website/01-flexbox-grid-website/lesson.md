---
title: Combine Flexbox and Grid
slug: flexbox-grid-website
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Use independent layout containers for a header row and a card grid.
seo_title: Combine Flexbox and Grid | Introduction to CSS
seo_description: Use independent layout containers for a header row and a card grid.
seo_keywords:
- CSS
- combine flexbox and grid
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

The supplied schedule has a title and placeholder button above three program cards. This is a new page, not the completed workshop grid from the previous module. It reuses your Flexbox and Grid skills; it does not inherit that page's media query.

In `style.css`, `.schedule-head` is the flex container. `display: flex` puts its two children in a row. `justify-content: space-between` pushes them to opposite ends, and `align-items: center` aligns them vertically. The button is a visual placeholder; it does not play audio.

The separate `.show-grid` container uses `display: grid`. `grid-template-columns: repeat(3, 1fr)` creates three equal tracks, and `gap: 1rem` separates them. Use Flexbox for the header row and Grid for the show columns; they do not need to share a container.

## Your Tasks

1. Set `.schedule-head` to `display: flex;`.

Use **Run** to inspect your change, then **Submit** to check it.
