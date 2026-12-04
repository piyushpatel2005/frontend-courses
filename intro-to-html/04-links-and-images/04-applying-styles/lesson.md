---
title: "Apply Inline Styles"
slug: "applying-styles"
order: 4
language: "html"
summary: "Use the HTML style attribute to change the appearance of one element."
seo_title: "Apply Inline Styles | Introduction to HTML"
seo_description: "Use the HTML style attribute to change the appearance of one element."
seo_keywords: ["CSS in HTML", "inline styles", "style attribute"]
validationRules: []
hints: ["Put `style` on the opening `<h1>` tag. Inside the quotes, write a `color` declaration."]
lesson_type: "coding"
runtime: "srcdoc"
---

HTML gives a page structure. CSS, or Cascading Style Sheets, controls how it looks. A CSS declaration such as `color: blue;` has a property (`color`) and a value (`blue`). A colon separates the two, and a semicolon ends the declaration.

## Style one element

Put an inline style in the `style` attribute of an element's opening tag. This example changes a single paragraph:

```html
<p style="color: blue; font-size: 18px;">
  The library opens at noon.
</p>
```

Each style is separated by semicolon `;`. A second paragraph would not pick up these styles just because it sits next to the first one. To style both paragraphs this way, you would have to repeat the attribute.

## Exercise

1. In `index.html`, add a `style` attribute to the supplied `<h1>` and set its `color` to `darkblue`.

Press **Run**. The book exchange heading should turn dark blue while the paragraph keeps its original color. Press **Submit** to check the heading's attribute. In the next lesson, one rule will style multiple elements without repeating the attribute.
