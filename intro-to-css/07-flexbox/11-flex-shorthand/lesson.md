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
- The three `flex` values are growth factor, shrink factor, and basis, in that order.
---

You have now used growth, shrinkage, and a starting size separately. The `flex` shorthand writes `flex-grow`, `flex-shrink`, and `flex-basis` in that order:

```css
.card { flex: 0 1 8rem; }
```

This means no growth, allowed shrinkage, and an `8rem` basis. Writing all three values avoids the less obvious defaults of shorter forms. Your task requests equal growth and shrink factors with a `9rem` basis.

In a wrapping container, each line shares its own free space. A single card on the last line can grow across that line. Padding still matters: your supplied cards use border-box sizing so padding fits inside the basis.

## Your Tasks

1. In `style.css`, set `flex: 1 1 9rem;` in the `.card` rule.

Run at a wide and a narrow preview width. All three cards share one line when their starting sizes and gaps fit. Narrower space creates another line, and a card alone on that line can expand across it. Submit checks all three settings on every card, including a basis that follows the root font size.
