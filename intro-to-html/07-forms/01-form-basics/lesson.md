---
title: "Forms and connected labels"
slug: "form-basics"
order: 1
language: "html"
summary: "Create a named text input and connect its visible label."
seo_title: "Forms and connected labels | Introduction to HTML"
seo_description: "Create a named text input and connect its visible label."
seo_keywords: ["HTML", "forms and connected labels", "HTML practice"]
lesson_type: "coding"
runtime: "srcdoc"
---

Forms let visitors enter answers. A `<form>` groups controls. An `<input>` is a void element: it has attributes but no closing tag. Start with a text field and its label.

```html
<form>
  <label for="book">Book title</label>
  <input type="text" id="book" name="book">
</form>
```

The label's `for` must match the input's unique `id`. Clicking the label then focuses that input. The separate `name` is the key used for its answer when submitted. A label is not a placeholder: it stays visible when someone types.

The supplied form is only a local practice page. It has no receiving service. Use sample text, not personal information.

## Exercise

Edit `index.html` inside the supplied form.

1. Add a text input with `id="visitor-name"` and `name="visitor-name"` after the existing label.
2. Add `for="visitor-name"` to that label to connect it to the input.

Run and click the label to check focus. Use the course's Submit button to check your markup.
