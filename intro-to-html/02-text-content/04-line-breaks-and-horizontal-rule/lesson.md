---
title: "Line breaks and Hoizontal Rule"
slug: "line-breaks-horizontal-rule"
order: 4
language: "html"
lesson_type: "coding"
summary: "Place a line break inside an address and a thematic break between paragraphs."
seo_title: "Line breaks and thematic breaks | Introduction to HTML"
seo_description: "Place a line break inside an address and a thematic break between paragraphs."
seo_keywords: ["HTML", "line breaks and thematic breaks", "HTML practice"]
runtime: "srcdoc"
---

Paragraphs separate blocks of text. Sometimes a line break is part of the content itself, as in a postal address or a poem. Put a `<br/>` when you need this kind of line break in a paragraph. 

Line break is a **self-closing tag**, i.e. it does not have corresponding closing tag `</br>`. These kinds of tag do not wrap any text content. So, there is no meaning in having two tags. Sometimes, they are also written without the slash, like `<br>`. 

Similar to `br` (line break), there is `hr` (horizontal rule) tag which creates a horizontal line.

```html
<p>Reading room</br>Second floor</p>
</hr>
<p>Opening hours may change on holidays.</p>
```

The `hr` tag marks a break, often drawn as a horizontal line. It can be used between paragraphs, not inside one. 

> Note: Do not add repeated `br` elements to create page spacing. You can handle spacing using CSS.

## Exercise

The address and opening-hours paragraph are supplied in `index.html`.

1. Add one `<br>` between `Library desk` and `First floor` inside the first paragraph.
2. Add an `<hr>` between the two paragraphs to separate location information from opening hours.


