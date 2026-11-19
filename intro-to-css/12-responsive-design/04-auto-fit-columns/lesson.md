---
title: Automatic grid columns
slug: auto-fit-columns
order: 4
language: css
runtime: srcdoc
lesson_type: coding
summary: Let auto-fit choose how many minmax tracks fit in a container.
seo_title: Automatic grid columns | Introduction to CSS
seo_description: Let auto-fit choose how many minmax tracks fit in a container.
seo_keywords:
- CSS
- automatic grid columns
hints:
- Use `grid-template-columns` inside `.bulletin`; end the declaration with `;`.
---

You have used a fixed repeat count and `minmax()` track bounds. Replace the count with `auto-fit` to let the container's available width determine how many tracks fit.

```css
.grid { grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); }
```

Each track needs at least `12rem`. When two tracks and their gap fit, the cards share a row. `auto-fit` collapses unused tracks so occupied ones can share spare room. It responds to the grid container, not directly to the viewport, and needs no media query.

The minimum is still real: a container narrower than one `12rem` track can overflow. Test ordinary narrow and wide previews rather than assuming automatic layout can fit any size.

## Your Tasks

1. In `style.css`, set `grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));` in the `.bulletin` rule.

Use **Run** to inspect your change, then **Submit** to check it.
