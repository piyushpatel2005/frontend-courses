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

So far, you have edited content inside a supplied body. A complete document also has a place for information about the page. 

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
In abov code, the doctype on the first line requests modern HTML rendering. This is also called doctype declaration and in this case we are using HTML5 doctype declaration. Following this, you can see the `html` element surrounds the complete web document. It consists of two main parts: `head` for page information, and `body` for visible text content.

![HTML overall document structure](html-document-structure.svg)

These nested boxes describe the document frame above, not the page’s visual layout. Both regions are already present in the starter code.

An **attribute** adds information to an opening tag. It has a name and usually a quoted value. For example, `lang="en"` declares English as the document's main language. The supplied `meta` element declares UTF-8 character encoding. Don't worry too much about these details as it will become second nature by the end of the course.

The `title` names the document, while `h1` is a heading in the visible page. On a standalone web page, the browser can show the title in its tab. This platform preview does not show the title. One important point about this structure is that modern IDEs like VS Code will automatically populate this structure for you, so you don't need to remember them explicitly.

## Exercise

Edit `index.html`. The doctype, head, body, charset, and visible content are supplied.

1. Add `lang="en"` to the existing `<html>` opening tag.
2. Set the empty `title` text to `Opening hours` inside the `head` of the page.

When you Run this code, you will not see any visible changes. Just click **Submit** to verify the changes.
