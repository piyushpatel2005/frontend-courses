---
title: "Div and span"
slug: "div-and-span"
order: 8
language: "html"
summary: "Group a heading and paragraph in a div and mark one word with a span."
seo_title: "Div and span | Introduction to HTML"
seo_description: "Group a heading and paragraph in a div and mark one word with a span."
seo_keywords: ["HTML", "div and span", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

Sometimes you may need to combine multiple elements into a single group so that you can apply a specific style to it. That's where you can use `div` comes in. 

# Block & Inline elements

A `div` is a block level element. That is it will take the full width of the webpage similar to `p` tags. The `span` tag on the other hand is used to apply style to specific part of the text. For example, a specific word in a paragraph. You can wrap that word in `span` and then target using this `span` tag.

Let's take a look at examples.

```html
<div>
  <h2>Notebook</h2>
  <p>Includes <span>blank</span> pages.</p>
</div>
```

Here, the `div` groups the heading and paragraph. The `span` stays inside the sentence. By default, they do not apply any styling, but you can target them with CSS to apply styles. The only behavior they have is that `div` is a block level element and `span` is an inline element.

## Exercise

In this exercise, you will apply `div` and `span` to the supplied HTML.

1. Wrap the supplied `h2` and `p` together in one `div` directly inside the body.
2. Inside that paragraph, wrap only `sunny` with `span`.

**Run** to confirm the content remains readable. Once done, click **Submit** to continue.
