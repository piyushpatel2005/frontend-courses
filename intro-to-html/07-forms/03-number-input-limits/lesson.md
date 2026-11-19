---
title: "Number input limits"
slug: "number-input-limits"
order: 3
language: "html"
summary: "Choose a number input and constrain its range and step."
seo_title: "Number input limits | Introduction to HTML"
seo_description: "Choose a number input and constrain its range and step."
seo_keywords: ["HTML", "number input limits", "HTML practice"]
lesson_type: "coding"
runtime: "srcdoc"
---

A number field can express limits as well as a type. Use `min`, `max`, and `step` for its allowed range and increments.

```html
<label for="copies">Copies</label>
<input type="number" id="copies" name="copies" min="1" max="8" step="1">
```

The browser may let you type an out-of-range number but report it as invalid. An empty optional field is still valid. Native validation helps users; a real receiving service must validate answers too.

## Exercise

Edit the existing input in `index.html`.

1. Change its `type` from `text` to `number`.
2. Set `min="1"`, `max="10"`, and `step="1"` to allow whole-number quantities from 1 through 10.

Run and try a quantity. Submit checks the attributes and tests a valid value, out-of-range values, and a fractional value. Nothing is ordered or saved.
