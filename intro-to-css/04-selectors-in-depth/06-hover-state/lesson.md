---
title: Pointer hover styles
slug: hover-state
order: 6
language: css
runtime: srcdoc
lesson_type: coding
summary: Give a button a visible hover state without relying on it for access.
seo_title: Pointer hover styles | Introduction to CSS
seo_description: Give a button a visible hover state without relying on it for access.
seo_keywords:
- CSS
- pointer hover styles
hints:
- Use `background-color` inside `.reserve-button:hover`. End the declaration with
  `;`.
---

`:hover` matches while a pointer rests over an element. Add it directly after the selector:

```css
button:hover { background-color: navy; }
```

The button's normal rule still supplies its other properties. Hover is not keyboard focus, and some touch devices have no persistent hover. Keep the control visible and usable without hovering. The supplied button already has a keyboard focus ring. Its normal amber background should become darker orange only while the pointer is over it.

Write the hover color, Run, and move the pointer onto and off the button. Submit checks the authored hover selector and its winning color without moving a pointer. Moving onto and off the button in Run checks the actual hover interaction. No action is attached to this demonstration button.

## Your Tasks

1. In `style.css`, set `background-color: #d97706;` in the `.reserve-button:hover` rule.

Use **Run** to inspect your change, then **Submit** to check it.
