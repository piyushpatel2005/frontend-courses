---
title: Direct child selectors
slug: child-selectors
order: 2
language: css
runtime: srcdoc
lesson_type: coding
summary: Restrict a rule to one level of HTML nesting.
seo_title: Direct child selectors | Introduction to CSS
seo_description: Restrict a rule to one level of HTML nesting.
seo_keywords:
- CSS
- direct child selectors
hints:
- Use `font-size` inside `.book-card > h2`. End the declaration with `;`.
---

A space reaches descendants at any depth. The `>` combinator reaches only direct children. In `.card > h2`, the heading must have `.card` as its immediate parent.

```css
.panel > p { color: navy; }
```

A paragraph inside another wrapper does not match this selector. The right-hand element is the one styled. Replacing `>` with a space would reach deeper headings as well, so it would not express this one-level requirement. Your supplied page includes a direct heading and a nested heading so you can see the difference. The two headings start at `20px`. Change the direct heading to `26px` while the heading inside the section stays at `20px`. Keep the supplied general `h2` rule.

## Your Tasks

1. In `style.css`, set `font-size: 26px;` in the `.book-card > h2` rule.

Use **Run** to inspect your change, then **Submit** to check it.
