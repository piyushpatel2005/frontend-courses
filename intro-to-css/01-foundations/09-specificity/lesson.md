---
title: Selector specificity
slug: specificity
order: 9
language: css
runtime: srcdoc
lesson_type: coding
summary: Resolve a color conflict by comparing element, class, and ID selectors.
seo_title: Selector specificity | Introduction to CSS
seo_description: Resolve a color conflict by comparing element, class, and ID selectors.
seo_keywords:
- CSS
- selector specificity
hints:
- The `#intro` selector is more specific than `.highlight` or `p`.
---

Several selectors can match the same element. The **cascade** is the browser's process for choosing a final value. In ordinary, unlayered rules from the same author stylesheet, **specificity** compares the selectors.

```css
p { color: gray; }
.highlight { color: orange; }
#intro { color: green; }
```

For a paragraph with `class="highlight"` and `id="intro"`, the ID rule wins. An ID selector outranks a class selector, which outranks an element selector. Moving the ID rule earlier does not reduce its specificity. The browser chooses each property separately. A losing color declaration does not cancel unrelated declarations in that rule.

![Specificity and tied source order.](cascade-choice.svg)

The figure also previews a tie: otherwise equal rules with the same selector are decided by source order. You will practice that next. These comparisons exclude inline styles and `!important`, which have different priority rules.

Your starter supplies gray element styling and orange class styling. The paragraph starts orange because the class selector outranks the element selector. Your ID rule should turn that same paragraph green. Add the more specific ID rule without changing those supplied declarations or the HTML.

## Your Tasks

1. In `style.css`, add `color: green;` to the `#intro` rule.

Use **Run** to inspect your change, then **Submit** to check it.
