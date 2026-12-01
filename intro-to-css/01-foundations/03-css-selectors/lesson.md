---
title: Class selectors
slug: css-selectors
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Target one group of elements with a reusable CSS class selector.
seo_title: Class selectors | Introduction to CSS
seo_description: Target one group of elements with a reusable CSS class selector.
seo_keywords:
- CSS
- class selectors
hints:
- Start the rule with `.note`, then add braces and the declaration.
---

An element selector such as `p` matches every paragraph. Use a **class selector** when only some paragraphs need the same appearance.

```html
<p class="note">Keep this label.</p>
<p>Ordinary text.</p>
```

```css
.note { color: navy; }
```

The dot belongs to the CSS selector, not the HTML class name. `.note` matches any element whose class list contains `note`. Several elements can share a class. In `class="note urgent"`, the same element matches both `.note` and `.urgent`. The space separates class names in HTML, not in the CSS selector `.note`.

Your supplied page has two paragraphs with `class="note"` and one without it. Write the whole class rule at the TODO. Both notes should gain a pale-yellow background. The ordinary paragraph should keep its original background.

## Your Tasks

1. Add a `.note` rule in `style.css` that sets `background-color: #fff4cc;`.

Use **Run** to inspect your change, then **Submit** to check it.
