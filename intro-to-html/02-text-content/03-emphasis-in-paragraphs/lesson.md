---
title: "Emphasis inside paragraphs"
slug: "emphasis-in-paragraphs"
order: 3
language: "html"
lesson_type: "coding"
summary: "Mark important and emphasized phrases inside paragraphs."
seo_title: "Emphasis inside paragraphs | Introduction to HTML"
seo_description: "Mark important and emphasized phrases inside paragraphs."
seo_keywords: ["HTML", "emphasis inside paragraphs", "HTML practice"]
runtime: "srcdoc"
---

A paragraph in web page has same meaning as paragraph in your books or essays. They divide different topics into separate paragraphs. In this lesson, you will learn about some of the inline elements which can be used inside a paragraph. 

An **inline element** wraps a small phrase or definition inside a paragraph or heading. Remember, you always need to close the inner element before closing the outer element. For example, you may want to put extra emphasis on a particular word of a paragraph.

## `strong` and `em` element

- The `strong` tag marks an important word in your text. Similarly, the `em` tag adds extra emphasis, which can change the meaning of a sentence.

```html
<p>
    <strong>Warning:</strong> the surface is hot.
</p>
<p>Use the <em>small</em> bowl, not the large one.</p>
```

Browsers usually show strong text in bold fonts and emphasized text in italics. However, these tags should be used for their meaning rather than styling the web page as bold or italic. For providing bold or italic text, you will use CSS. 

## `b`, `i` and `u` tags

There are two other tags which show the text exactly like `strong` and `em` on the web browser. The `b` tag draws attention without adding extra importance to a word which is styled as bold text by browsers. The `i` tag marks a text as italic without providing extra emphasis. Again, remember they are not substitutes for `strong` and `em`. Use CSS for purely visual changes. 

There is also `u` tag which will underline a text if you come across in any web page. They were used in the early days of the web to provide styling, but that's no longer the case.

## Exercise

Edit the supplied paragraphs in `index.html`; keep their surrounding text.

1. Wrap only the word `must not` in the first paragraph using `strong`.
2. Wrap only `today` in `<em>`.

Run to inspect the phrases, then **Submit** to check their elements.
