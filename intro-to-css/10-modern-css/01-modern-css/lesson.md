---
title: Reusable custom properties
slug: modern-css
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Name a color once and reuse it through the var function.
seo_title: Reusable custom properties | Introduction to CSS
seo_description: Name a color once and reuse it through the var function.
seo_keywords:
- CSS
- reusable custom properties
hints:
- Define `--accent` on `:root`; the supplied border reads it with `var(--accent)`.
---

The supplied note repeats an accent color on its border and button. A CSS custom property lets you name that color once and reuse it.

`:root` selects the document's root element. A custom property starts with two hyphens: `--accent: #e76f51`. Other rules read it with `var(--accent)`. The supplied `--ink` and `--paper` names work the same way. Custom-property names are case-sensitive. You can provide a missing-value fallback with `var(--accent, #183153)`. A fallback does not repair every invalid value: if `--accent` exists but contains a value that is not a color, that color declaration can still fail. These properties inherit into the page's children, so the border and button can share them.


The button interaction is supplied; your one change is the shared value. You will learn how to time its color change in the next lesson.

## Your Tasks

1. In `:root`, set `--accent: #e76f51;`.

Use **Run** to inspect your change, then **Submit** to check it.
