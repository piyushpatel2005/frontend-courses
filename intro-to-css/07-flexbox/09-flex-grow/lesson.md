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
- Give every card a growth factor of `1` in the `.card` rule.
---

After starting sizes are considered, a flex line may have spare room. `flex-grow` is a nonnegative factor that controls each item's share of that room.

```css
.card { flex-grow: 1; }
```

A factor of `0` means no growth. Equal positive factors give equal shares of free space, not necessarily equal final widths if their starting sizes differ. For example, two items starting at 100px and 200px with growth factors of 1 would each gain 50px from 100px of free space. Their final sizes would be 150px and 250px. Here all cards have the same supplied basis, so their final sizes stay equal.

The row has a fixed 600px demonstration width so spare room exists even in a narrow preview. It can extend beyond the preview, so this isolated example is not a responsive page. Add growth to the items and compare the right edge before and after.

## Your Tasks

1. In `style.css`, set `flex-grow: 1;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
