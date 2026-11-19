---
title: "Datalist suggestions"
slug: "datalist-suggestions"
order: 13
language: "html"
lesson_type: "coding"
summary: "Connect an input to suggestions without restricting its answer."
seo_title: "Datalist suggestions | Introduction to HTML"
seo_description: "Connect a text input to a datalist and distinguish suggestions from a fixed select menu."
seo_keywords: ["HTML datalist", "input list", "suggested values"]
runtime: "srcdoc"
---

A select restricts an answer to its options. A text input connected to a `<datalist>` offers suggestions while still allowing other text.

```html
<label for="shelf">Shelf</label>
<input id="shelf" name="shelf" list="shelves">
<datalist id="shelves">
  <option value="Fiction"></option>
  <option value="Travel"></option>
</datalist>
```

The input's `list` attribute matches the datalist's unique `id`. Its `name` is still the submission key; the datalist supplies suggestions, not an answer of its own. Suggestion popups vary by browser and may not work equally well with assistive technology. Do not rely on suggestions for essential instructions or validation.

## Exercise

The labeled text input is supplied in `index.html`.

1. Add a `<datalist id="subjects">` containing exactly three options with values `History`, `Science`, and `Art`.
2. Give the existing input `list="subjects"` to connect it to those suggestions.

Run and try typing a subject. A subject outside the list remains allowed. Submit checks the options and connection, not the browser's popup appearance.
