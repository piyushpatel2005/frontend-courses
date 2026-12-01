---
title: Your first CSS rule
slug: css-rule
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Write a CSS declaration that changes a heading while keeping the HTML structure
  intact.
seo_title: Your first CSS rule | Introduction to CSS
seo_description: Write a CSS declaration that changes a heading while keeping the
  HTML structure intact.
seo_keywords:
- CSS
- your first css rule
hints:
- 'Put `color: purple;` between the braces of `h1`.'
---

CSS (Cascading Style Sheets) controls how HTML looks. You will start by changing one heading, then learn how to choose targets, add spacing, and arrange a page. This course assumes you can recognize HTML tags and attributes. The HTML is supplied so you can concentrate on CSS.

HTML gives a heading its meaning. CSS controls its appearance. The supplied `index.html` contains a heading and a paragraph. Work in `style.css`, the separate stylesheet already connected to that HTML.

A CSS rule has a selector followed by declarations inside braces:

```css
p {
  color: navy;
}
```

The **selector**, `p`, chooses paragraphs. The **property**, `color`, names what changes: text color. The **value**, `navy`, chooses a color. Together `color: navy;` is a declaration. The colon separates property from value, the semicolon ends the declaration, and braces group declarations for the selector.

![CSS rule anatomy.](css-rule-anatomy.svg)

The figure uses a hexadecimal color code beginning with `#`. Named colors such as `purple` work too. You will compare color formats later. CSS ignores notes between `/*` and `*/`. The numbered TODO is such a comment, not a declaration.

Your starter already has the `h1` selector and braces. Add one declaration inside them, without HTML tags. The heading should turn purple, and the paragraph should not change. If the heading stays black, check the spelling and colon first. Browsers usually ignore a declaration they cannot parse rather than showing an error message on the page.

## Your Tasks

1. In `style.css`, set the `h1` text to `purple` with `color: purple;`.

Use **Run** to inspect your change, then **Submit** to check it.
