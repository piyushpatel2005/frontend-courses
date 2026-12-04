---
title: "Link an External Stylesheet"
slug: "external-stylesheet"
order: 6
language: "html"
summary: "Link a separate CSS file from HTML and place a background rule in that file."
seo_title: "Link an External Stylesheet | Introduction to HTML"
seo_description: "Link a separate CSS file from HTML and place a background rule in that file."
seo_keywords: ["CSS in HTML", "external stylesheet", "link rel stylesheet"]
validationRules: []
hints: ["Put `<link>` inside `<head>` and point `href` to `style.css`.", "Use a `body` selector in the CSS file, not a `<style>` block."]
lesson_type: "coding"
runtime: "srcdoc"
---

With internal styles, you don't have to repeat the styles across multiple elements in your page. However, we can go one step further and separate the CSS styles into a different file. This way you define all your CSS styles in that file and use it across multiple HTML files. This is called an **external stylesheet**. This is the most common and recommended way to style your HTML pages.

## Link the file from the head

In order to use external stylesheet, you place a `<link>` element inside `<head>` section. It needs `rel="stylesheet"` to identify the relationship and `href` to give the file path to your external stylesheet file. Again, this `link` element is self-closing and doesn't need a closing tag.

The stylesheet files have an extension of `.css`. The file name can be anything you like.

```html
<link rel="stylesheet" href="theme.css" />
```

That link looks for `theme.css` in the same directory as the HTML page. In the CSS file itself, write rules without HTML tags like below.

```css
h1 {
  color: darkgreen;
}
```

> Tip: Always use external stylesheet to avoid repeating your styles.

## Exercise

Now, it's your turn to link an external stylesheet. There is already a file `style.css` in the same directory as the `index.html` file.

1. In `index.html`, add a `<link>` in `<head>` with `rel="stylesheet"` and an `href` pointing to `style.css`.
2. In `style.css`, add a rule targeting `body` and set its `background-color` property to `lavender`.

Press **Run** to see the background of your webpage change to lavenderand **Submit** to verify your solution.
