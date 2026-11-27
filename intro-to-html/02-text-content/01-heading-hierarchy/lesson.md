---
title: "Heading Hierarchy"
slug: "heading-hierarchy"
order: 1
language: "html"
lesson_type: "coding"
summary: "Turn paragraph labels into headings for two equal-level sections."
seo_title: "Heading Hierarchy | Introduction to HTML"
seo_description: "Turn paragraph labels into headings for two equal-level sections."
seo_keywords: ["HTML", "heading hierarchy", "HTML practice"]
runtime: "srcdoc"
---

Now that you've  idea about the HTML structure, let's learn different elements.

The main heading identifies the overall page content. A webpage may consists of multiple sections, just like a book which can have different topic sections. Section headings divide its content into topics. 

You can use different hierarchical headings to represent this hierarchy in your web document. You can use `h1` to represent the main heading and then each section would have their own headings using `h2` tags. 

Take a look at below example.

```html
<h1>Cooking Notes</h1>
<h2>Ingredients</h2>
<p>Choose fresh vegetables.</p>
<h2>Method</h2>
<p>Wash the vegetables.</p>
```

## Exercise

The supplied `h1` provides high level idea about a page. Edit `index.html` to divide it into two sections.

1. Replace the paragraph `p` containing `Books` with an `h2` containing the same text.
2. Replace the paragraph `p` containing `Notes` with another second level heading `h2`. Keep the text as it is.

Run to compare headings with ordinary paragraphs, then Submit. The next lesson adds deeper subsections.
