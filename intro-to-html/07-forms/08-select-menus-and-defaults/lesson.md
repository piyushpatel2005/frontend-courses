---
title: "Select menus and defaults"
slug: "select-menus-and-defaults"
order: 8
language: "html"
summary: "Build fixed select choices and choose their initial selection."
seo_title: "Select menus and defaults | Introduction to HTML"
seo_description: "Build fixed select choices and choose their initial selection."
seo_keywords: ["HTML", "select menus and defaults", "HTML practice"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

When an answer must come from a fixed set, use a `<select>` with `<option>` children. Each option has visible text and a `value` for submission.

```html
<label for="size">Notebook size</label>
<select id="size" name="size">
  <option value="small">Small</option>
  <option value="large">Large</option>
</select>
```

A single-choice select normally starts at its first option. Add `selected` to a different option to choose another default. Like `checked`, `selected` is a boolean attribute: writing `selected="false"` does not turn it off. Do not add `multiple` when the visitor should choose only one answer.

## Exercise

Edit `index.html`; the select and its label are supplied.

1. Add exactly three options, in order: `General` with value `general`, `Booking` with value `booking`, and `Feedback` with value `feedback`.
2. Add `selected` to only the Feedback option to make it the initial choice.

Run and open the menu. You can change the choice, but cannot type a new option. Submit checks the choices and authored default.
