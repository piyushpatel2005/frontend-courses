---
title: "The link element"
slug: "link-element"
order: 3
language: "html"
summary: "Connect an HTML document to an external stylesheet with the link element."
seo_title: "The link element | Introduction to HTML"
seo_description: "Learn how rel and href on the HTML link element connect a page to an external stylesheet."
seo_keywords: ["HTML link element", "stylesheet link", "rel stylesheet", "href"]
hints: ["Place `<link>` inside `<head>`.", "Use `rel=\"stylesheet\"` and set `href` to `style.css`."]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

The `<link>` element connects an HTML document to an external resource. For example, to connect a stylesheet, use `link` tag in the document's `head`, set `rel="stylesheet"` to describe the relationship, and set `href` to the stylesheet's path.

```html
<link rel="stylesheet" href="style.css">
```

The `link` is a void element, so it does not need a closing tag. The browser looks for `style.css` in the same directory as the HTML file. In this example, the stylesheet changes the heading's color.

## Exercise

Add a `link` element inside `head` with `rel="stylesheet"` and `href="style.css"`.

Run the page to see the heading turn dark green, then Submit to check that the stylesheet is linked from the head.
