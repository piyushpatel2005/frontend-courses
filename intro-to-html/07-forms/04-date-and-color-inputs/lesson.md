---
title: "Date and color inputs"
slug: "date-and-color-inputs"
order: 4
language: "html"
summary: "Add labeled date and color pickers with an initial color."
seo_title: "Date and color inputs | Introduction to HTML"
seo_description: "Add labeled date and color pickers with an initial color."
seo_keywords: ["HTML", "date and color inputs", "HTML practice"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

Specialized input types let browsers offer controls suited to an answer. `date` requests a calendar date; `color` requests a color picker. Their appearance depends on the browser.

```html
<label for="appointment">Appointment date</label>
<input type="date" id="appointment" name="appointment">
<label for="cover">Cover color</label>
<input type="color" id="cover" name="cover" value="#336699">
```

The `value` attribute supplies an initial value. A simple hexadecimal color such as `#336699` identifies a color; the CSS course will explain color notation in more detail. The label connection and submission name work just as they did for text fields.

## Exercise

Edit `index.html`; both labels are supplied.

1. Add a date input with `id="delivery-date"` and `name="delivery-date"` after the Delivery date label.
2. Add a color input with `id="cover-color"`, `name="cover-color"`, and `value="#224466"` after the Cover color label.

Run to try the native controls and Submit to check the markup. This form does not save a delivery or order.
