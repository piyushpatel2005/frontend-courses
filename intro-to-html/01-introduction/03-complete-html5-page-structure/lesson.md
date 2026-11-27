---
title: "Complete HTML5 Page Structure"
slug: "complete-html5-page-structure"
order: 3
language: "html"
lesson_type: "coding"
summary: "Read the document frame and set its language and title."
seo_title: "Complete HTML5 Page Structure | Introduction to HTML"
seo_description: "Read the document frame and set its language and title."
seo_keywords: ["HTML", "complete html5 page structure", "HTML practice"]
runtime: "srcdoc"
hints: ["Put `lang=\"en\"` on `<html>` and the title text inside `<title>`."]
---

So far, you have edited content inside a supplied `body`. A complete document also has a place for meta information. That's information about your web page. It sounds like Inception (dream inside dream), yes but it is.

Here's the complete HTML5 web page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Reading notes</title>
  </head>
  <body>
    <h1>Books to read</h1>
    <p>Notes about the reading list.</p>
  </body>
</html>
```


Let's understand the full HTML5 document structure.
The `<!doctype>` on the first line requests modern HTML rendering. This is also called doctype declaration and in this case we are using HTML5 doctype declaration. It must appear on the top of the page before any HTML tag. 

Following this, you can see the `html` element wraps the complete web document. It consists of two main parts.
- `head` for page information
- `body` for visible text content.

![HTML overall document structure](html-document-structure.svg)

Next, inside the `head` element, you can see `meta` and `title` tags. You will learn about these tags in the later lessons. The `body` contains the information that's visible on the web browser.

An HTML element can also have attributes. An **attribute** adds information to an opening tag. It has a name and usually a quoted value. For example, `lang="en"` in the `<html>` tag declares English as the document's main language. The supplied `meta` element declares UTF-8 character encoding. Don't worry too much about these details as it will become second nature by the end of the course.

## Exercise

Edit `index.html`.

1. Add `lang="en"` to the existing `<html>` opening tag.
2. Set the empty `title` text to `Store Hours` inside the `head` of the page.

When you Run this code, you will not see any visible changes. Just click **Submit** to verify the changes.
