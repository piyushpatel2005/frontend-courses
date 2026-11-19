---
title: Link an external stylesheet
slug: apply-css
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Connect an HTML document to a reusable external CSS file.
seo_title: Link an external stylesheet | Introduction to CSS
seo_description: Connect an HTML document to a reusable external CSS file.
seo_keywords:
- CSS
- link an external stylesheet
hints:
- Put the `<link>` in `<head>`, not in `style.css`.
---

So far, a supplied link has connected your two files. An **external stylesheet** is a separate CSS file that several HTML documents can share. Each document connects it with a `<link>` in `<head>`:

```html
<link rel="stylesheet" href="theme.css">
```

`rel="stylesheet"` tells the browser what the resource is. `href` gives its path, resolved relative to the HTML document. Your file is named `style.css`, not `theme.css`.

The supplied CSS already colors the heading. This time your only edit is in `index.html`. The course preview injects the stylesheet tab automatically, so the heading appears styled even before you add the link. Submit checks the HTML connection needed when you open the page outside this preview.

## Your Tasks

1. In `index.html`, add `<link rel="stylesheet" href="style.css">` inside `<head>`.

Use **Run** to inspect your change, then **Submit** to check it.
