---
title: "Ordered lists"
slug: "ordered-lists"
order: 3
language: "html"
lesson_type: "coding"
summary: "Choose ordered-list markup for steps whose sequence matters."
seo_title: "Ordered lists | Introduction to HTML"
seo_description: "Choose ordered-list markup for steps whose sequence matters."
seo_keywords: ["HTML", "ordered lists", "HTML practice"]
runtime: "srcdoc"
---

Use an ordered list when changing the sequence would change the instructions. `<ol>` holds the same `<li>` elements as an unordered list, but the browser numbers them.

```html
<ol>
  <li>Wash the vegetables.</li>
  <li>Slice the vegetables.</li>
</ol>
```

Changing `ul` to `ol` changes both the list's meaning and its default markers. Keep opening and closing tags paired.

## Exercise

The starter has instructions in a bulleted list. Edit `index.html`.

1. Change the list container from `<ul>` to `<ol>`, keeping `Open the file` before `Read the contents`.

Run to see the numbered sequence, then Submit.
