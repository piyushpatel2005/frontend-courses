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
- Use `outline` inside `.email:focus`. End the declaration with `;`.
---

`:focus` matches the element receiving keyboard input. Clicking an input or reaching it with Tab gives it focus. Hovering does not.

```css
input:focus { outline: 2px solid navy; }
```

An outline uses width, line style, and color like a border, but does not reserve layout space. `outline-offset` leaves a gap between outline and border. The supplied offset is `2px`.

Run, click a blank part of the preview, and press Tab to reach the email input. You can also click its label to focus the field. After your change, a cyan ring should appear. Tab to the button: the input ring should disappear. The supplied `:focus-visible` button rule lets the browser show a ring when keyboard navigation needs one. Never remove a focus indication without providing a visible replacement.

Submit checks the authored `.email:focus` rule and the outline it produces through the CSS cascade. Its hidden preview cannot reliably take keyboard focus, so Submit does not simulate a key press or prove a native focus event occurred. Use the Tab check in Run for that behavior.

## Your Tasks

1. In `style.css`, set `outline: 3px solid #67e8f9;` in the `.email:focus` rule.

Use **Run** to inspect your change, then **Submit** to check it.
