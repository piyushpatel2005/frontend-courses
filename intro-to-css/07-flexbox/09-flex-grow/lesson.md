---
title: Sharing free space with flex-grow
slug: flex-grow
order: 9
language: css
runtime: srcdoc
lesson_type: coding
summary: Let equal flex items share the remaining room on their line.
seo_title: Sharing free space with flex-grow | Introduction to CSS
seo_description: Let equal flex items share the remaining room on their line.
seo_keywords:
- CSS
- sharing free space with flex-grow
hints:
- Use `flex-grow` inside `.card`; end the declaration with `;`.
---

After starting sizes are considered, a flex line may have spare room. `flex-grow` is a nonnegative factor that controls each item's share of that room.

```css
.card { flex-grow: 1; }
```

A factor of `0` means no growth. Equal positive factors give equal shares of free space, not necessarily equal final widths if their starting sizes differ. Here all cards have the same supplied basis, so their final sizes stay equal.

The row has a fixed demonstration width so spare room exists even in a narrow grading frame. Add growth to the items and compare the right edge before and after.

## Your Tasks

1. In `style.css`, set `flex-grow: 1;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
