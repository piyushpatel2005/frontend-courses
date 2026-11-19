---
title: Keyboard focus outlines
slug: focus-state
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Show which input receives keyboard typing with a visible focus outline.
seo_title: Keyboard focus outlines | Introduction to CSS
seo_description: Show which input receives keyboard typing with a visible focus outline.
seo_keywords:
- CSS
- keyboard focus outlines
hints:
- Use `outline` inside `.email:focus`; end the declaration with `;`.
---

`:focus` matches the element receiving keyboard input. Clicking an input or reaching it with Tab gives it focus; hovering does not.

```css
input:focus { outline: 2px solid navy; }
```

An outline uses width, line style, and color like a border, but does not reserve layout space. `outline-offset` leaves a gap between outline and border. The supplied offset is `2px`.

Run, click a blank part of the preview, and press Tab to reach the email input. After your change, a cyan ring should appear. Tab to the button: the input ring should disappear. The supplied `:focus-visible` button rule lets the browser show a ring when keyboard navigation needs one. Never remove a focus indication without providing a visible replacement.

## Your Tasks

1. In `style.css`, set `outline: 3px solid #67e8f9;` in the `.email:focus` rule.

Use **Run** to inspect your change, then **Submit** to check it.
