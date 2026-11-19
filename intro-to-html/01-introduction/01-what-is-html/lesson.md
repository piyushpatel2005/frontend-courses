---
title: "What Is HTML?"
slug: "what-is-html"
order: 1
language: "html"
lesson_type: "coding"
summary: "Fill a heading and paragraph while learning how HTML tags describe content."
seo_title: "What Is HTML? | Introduction to HTML"
seo_description: "Fill a heading and paragraph while learning how HTML tags describe content."
seo_keywords: ["HTML", "what is html?", "HTML practice"]
runtime: "srcdoc"
hints: ["Write your text between the opening and closing `<h1>` or `<p>` tags."]
---

Welcome to the world of web development. In this lesson, you will learn the core language of web which is used to write content into web pages. HTML stands for **HyperText Markup Language**. It describes the content of a web page. HTML is a mark up language and it consists of tags. Tags tell the web browsers which part of the text is a heading and which text is a paragraph.

```html
<h1>Opening hours</h1>
<p>Open Monday to Friday.</p>
```

In above code snippet, `<p>` is an opening tag. `</p>` is its closing tag; the slash marks the end. The opening and closing tags along with the text between them form an **element**. An `h1` identifies the main heading, while a `p` tag identifies a paragraph. When you open this content in the browser, the browser displays only the text inside those tags as you can see.

![An opening h1 tag, its text, and its closing tag form one heading element.](html-element-and-tags.svg)

The figure labels the heading in the example above. The tags mark its boundaries; the content is the text you see.

The code in the editor is little more than this. Leave those other text as it is and you will learn its parts shortly. Text between `<!--` and `-->` is a comment. These are explanatory notes about the code you write. In this code, I have included the comments to suggest what you need to do in this lesson. In programming world, `TODO` is a common terminology to suggest that something needs to be done at this point so we will follow the same convention of TODO comments. You can also notice that the comments are not displayed in the preview. They are only there for explanation.

## Exercise

Edit `index.html` and include heading and small paragraph. You can use the code above as a reference.

1. Write heading between `<h1>` and closing tag `</h1>` a non-empty page heading.
2. Similarly, fill the empty `<p>` with a non-empty description of the page.

Press **Run** to see the result, then **Submit** to check both changes. Next, you will write the tags yourself instead of filling existing elements.
