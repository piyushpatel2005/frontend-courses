---
title: "Internal Styles"
slug: "internal-styles"
order: 5
language: "html"
summary: "Use a style block in the head to apply one CSS rule to multiple elements."
seo_title: "Apply Internal Styles | Introduction to HTML"
seo_description: "Use a style block in the head to apply one CSS rule to multiple elements."
seo_keywords: ["CSS in HTML", "internal stylesheet", "style element"]
validationRules: []
hints: ["Find the existing `p` rule in `<head>` and change only the `font-size` value."]
lesson_type: "coding"
runtime: "srcdoc"
---

In the previous lesson, you applied style to an element using `style` attribute. However, the problem with that approach is that you cannot reuse the same styles. Let's say you had two paragraphs in your webpage which needed `blue` color, you will have to write the same `style` attribute for both of those paragraphs. The code will look something like this.

```html
<p style="color: blue;">
    This is the first paragraph.
</p>
<p style="color: blue;">
    This is the second paragraph.
</p>
```

The `style` element in the `head` section allows you to apply styles to multiple elements on the same page and avoid repeating the same `style` attribute.

## Match elements with a selector

You could select specific part of the webpage by using the element name like `h2` or `p` followed by curly braces `{}`. Inside curly braces, you can define multiple style properties for this element. Below example makes every `h2` on the page green.

```html
<style>
  h2 {
    color: darkgreen;
  }
</style>
```

## Exercise

1. In `index.html`, find the existing `p` rule in the `<style>` block. Change its `font-size` from `14px` to `18px`.

Press **Run** and check that both book exchange paragraphs get larger. Press **Submit** to check your edit.
