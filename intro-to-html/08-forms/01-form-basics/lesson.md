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

Forms allow users to provide information. A `<form>` groups different form controls. The most common form control is the `input` element. An `<input>` is a void element; it has attributes but no closing tag. The `type` attribute specifies the kind of input.

Let's create a simple form with a text input and a label. The label is visible text that describes the input. It is connected to the input by matching the label's `for` attribute to the input's unique `id`.

```html
<form>
  <label for="book">Book title</label>
  <input type="text" id="book" name="book">
</form>
```

When you click the label, it focuses the associated input form field. The separate `name` attribute is the key used for its answer when submitted to the backend server. 

## Exercise

1. Add an `input` element with `type="text"` after the existing label. Include attributes `id="visitor-name"` and `name="visitor-name"` for this input.
2. Add `for="visitor-name"` to the existing `label` to connect it to the `input`.

**Run** and click the *Name* label to see it focus the input field. Click **Submit** to verify your solution.
