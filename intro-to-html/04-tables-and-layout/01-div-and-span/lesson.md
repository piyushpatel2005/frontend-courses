---
title: "Div and span"
slug: "div-and-span"
order: 1
language: "html"
summary: "Group a heading and paragraph in a div and mark one word with a span."
seo_title: "Div and span | Introduction to HTML"
seo_description: "Group a heading and paragraph in a div and mark one word with a span."
seo_keywords: ["HTML", "div and span", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

Some content needs grouping without a more specific meaning. A `<div>` groups a block, while a `<span>` wraps part of a line.

```html
<div>
  <h2>Notebook</h2>
  <p>Includes <span>blank</span> pages.</p>
</div>
```

The div groups the heading and paragraph. The span stays inside the sentence. Neither draws a border or changes a word's color by itself. CSS can use them later. Their default block/inline display can also be changed by CSS.

Use a meaningful element when one fits: a paragraph should remain a `p`, not a div chosen only for its appearance.

## Exercise

Edit `index.html`; the heading and paragraph are supplied.

1. Wrap the supplied `<h2>` and `<p>` together in one `<div>` directly inside the body.
2. Inside that paragraph, wrap only `sunny` with `<span>`.

Run to confirm the content remains readable. Submit checks grouping even though the span has no visible styling.
