---
title: Internal stylesheets
slug: internal-stylesheet
order: 6
language: css
runtime: srcdoc
lesson_type: coding
summary: Write a complete CSS rule inside an HTML style element.
seo_title: Internal stylesheets | Introduction to CSS
seo_description: Write a complete CSS rule inside an HTML style element.
seo_keywords:
- CSS
- internal stylesheets
hints:
- 'Use the `<style>` element in `<head>`. Write `p { color: purple; }` inside it.'
---

An external file is useful when pages share styles. For one document, you can put rules in a `<style>` element in `<head>`. This is an **internal stylesheet**.

```html
<style>
  h1 { color: navy; }
</style>
```

The rules have the same selectors, braces, and declarations as an external CSS file. The HTML tags wrap the stylesheet. They are not part of the CSS rule itself. A `<style>` element can affect matching elements anywhere in this document.

Your HTML has an empty `<style>` block. Edit that block in `index.html` and leave the empty `style.css` tab alone. Both paragraphs should become purple. The heading should keep its default color.

## Your Tasks

1. Inside the supplied `<style>` in `index.html`, add `p { color: purple; }`.

Use **Run** to inspect your change, then **Submit** to check it.
