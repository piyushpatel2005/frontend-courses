---
title: "Build a Complete HTML5 Page"
slug: "build-a-complete-html5-page"
order: 4
language: "html"
lesson_type: "coding"
summary: "Add a document title, visible content, and a descriptive source comment."
seo_title: "Build a Complete HTML5 Page | Introduction to HTML"
seo_description: "Add a document title, visible content, and a descriptive source comment."
seo_keywords: ["HTML", "build a complete html5 page", "HTML practice"]
hints: ["Put `<title>` in `<head>` and visible elements in `<body>`.", "A source comment starts with `<!--` and ends with `-->`; write your own note rather than leaving a TODO marker."]
runtime: "srcdoc"
---

In the previous lesson, you saw the complete structure of an HTML5 page. In this lesson, you will edit small parts of the code to solidify your understanding.

A source comment starts with `<!--` and ends with `-->`. It explains code without appearing in the preview. Do not put private information in comments. Remember, this is only used for code understanding and browser will ignore your comments when the page is rendered.

```html
<!-- Opening information -->
<h1>Library hours</h1>
```

Above code will only display the heading.

## Exercise

Edit `index.html` to complete the following tasks.

1. Give the existing `title` a non-empty document title. Again, title will not be visible in the preview.
2. Add exactly one non-empty `<h1>` inside `<body>` with a heading of your choice. Make sure to include the accompanying closing tag.
3. Add a non-empty `p` inside `<body>` with a paragraph of text.
4. Add a non-empty descriptive HTML comment of your own immediately above the `<h1>` inside the body.

## Check Your Page

Press **Run**. You should see the heading and paragraph, but not the comment (comments are only visible in the source). Press **Submit** to check your changes.
