---
title: "Title And Head"
slug: "title-and-head"
order: 1
language: "html"
summary: "Learn what belongs in HTML head, including title, character encoding, and viewport metadata."
seo_title: "Title And Head | Introduction to HTML"
seo_description: "Learn how the HTML head works and how to set a page title, UTF-8 character encoding, and viewport tag."
seo_keywords: ["HTML head", "HTML title", "meta charset", "viewport meta tag"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

In this section, you will learn about different elements that belong in the `head` of an HTML document. The `body` holds the content visitors see in their web browser. The `head` holds instructions and page information for the browser as well as search engines.

Here's an example of a simple HTML document with a `head` and `body`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sunday Birdwatch Club</title>
</head>
<body>
    <!-- Visible content here -->
</body>
</html>
```

This example incldues three elements in the `head`.
- `<meta charset="UTF-8" />` declares the character encoding for the document. UTF-8 is a widely used encoding that supports many characters from different languages.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` sets the viewport for responsive design. This ensures the page scales correctly on different devices with different screen sizes. The website will appear correctly on mobile devices, tablets, and desktops.
- `<title>Sunday Birdwatch Club</title>` sets the title of the page, which appears in the browser tab and is used by search engines. This is not visible on the platform, but it is visible when you open the page in a browser.

## Exercise

1. In `<head>`, set a `<title>` that names the *City Walking Club*.
2. Add a viewport meta tag with `content="width=device-width, initial-scale=1.0"`.

You will not notice these changes in the Preview, but you can **Submit** to check your work.
