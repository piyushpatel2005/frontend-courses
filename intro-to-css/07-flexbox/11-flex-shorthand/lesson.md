---
title: The flex shorthand
slug: flex-shorthand
order: 11
language: css
runtime: srcdoc
lesson_type: coding
summary: Combine familiar grow, shrink, and basis settings in one declaration.
seo_title: The flex shorthand | Introduction to CSS
seo_description: Combine familiar grow, shrink, and basis settings in one declaration.
seo_keywords:
- CSS
- the flex shorthand
hints:
- Use `flex` inside `.card`; end the declaration with `;`.
---

You have now used growth, shrinkage, and a starting size separately. The `flex` shorthand writes them in that order:

```css
.card { flex: 0 1 8rem; }
```

This means no growth, allowed shrinkage, and an `8rem` basis. Writing all three values avoids the less obvious defaults of shorter forms. Your task requests equal growth and shrink factors with a `9rem` basis.

In a wrapping container, each line shares its own free space. A single card on the last line can grow across that line. Padding still matters: your supplied cards use border-box sizing so padding fits inside the basis.

## Your Tasks

1. In `style.css`, set `flex: 1 1 9rem;` in the `.card` rule.

Use **Run** to inspect your change, then **Submit** to check it.
