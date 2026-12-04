---
title: "Checkbox choices"
slug: "checkbox-choices"
order: 5
language: "html"
summary: "Create independent labeled checkbox choices with distinct values."
seo_title: "Checkbox choices | Introduction to HTML"
seo_description: "Create independent labeled checkbox choices with distinct values."
seo_keywords: ["HTML", "checkbox choices", "HTML practice"]
lesson_type: "coding"
runtime: "srcdoc"
---

A checkbox represents an independent yes/no choice. Several checkboxes can remain selected at once.

```html
<label><input type="checkbox" name="extras" value="bookmark"> Bookmark</label>
<label><input type="checkbox" name="extras" value="gift-wrap"> Gift wrap</label>
```

Putting the input inside its label connects them without a `for` attribute. The shared `name` groups submitted answers; each distinct `value` identifies a selected option. Unchecked checkboxes are normally omitted from submitted form data.

`checked` is a boolean attribute: its presence sets the initial selection. `checked="false"` still selects the checkbox initially. Remove the attribute to start unchecked. The visitor can change the selection afterward.

## Exercise

Add the missing choices inside the supplied form in `index.html`.

1. Add a checkbox inside a visible wrapping label, with `name="supplies"` and `value="paper"`.
2. Add another labeled checkbox with `name="supplies"` and `value="pens"`.

Run and select both choices. They should stay selected together. Submit checks each labeled option; this practice does not place an order.
