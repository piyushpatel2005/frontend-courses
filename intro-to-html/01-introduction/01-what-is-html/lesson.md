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

Welcome to the world of web development!

In this lesson, you will learn the core language of the web which is used to write content for the websites you see on the internet. 

## Introducing HTML 

HTML stands for **HyperText Markup Language**. It describes the content of a web page. HTML is not a programming language, but it's called a mark up language. It consists of tags which tell the web browsers which part of the text is a heading and which text is a paragraph.

Here's a small snippet of HTML.

```html
<h1>Opening hours</h1>
<p>Open Monday to Friday.</p>
```

## Tags

![An opening h1 tag, its text, and its closing tag form one heading element.](html-element-and-tags.svg)

In above code snippet, `<p>` is an opening tag. `</p>` is its closing tag. Notice the slash marks the ending tag. The opening and closing tags along with the text between them form an **element**. An `h1` tag identifies the main heading, while a `p` tag identifies a paragraph. When you open this content in the browser, the browser displays only the text inside those tags as you can see.

You should also understand that if you add any space outside the tags, there is no effect of those spaces. For example, you could replace the code with this and it will still look the same even though I have multiple new lines after `</h1>`.

```html
<h1>Opening hours</h1>



<p>Open Monday to Friday.</p>
```

The code in the editor includes some additional lines. Text between `<!--` and `-->` is a comment. These are explanatory notes about the code you write. In programming world, `TODO` is a common terminology to suggest what needs to be done.. You will be shown these TODO comments for your tasks in the editor. You can also notice that the comments are not displayed in the preview. They are only there for explanation.

## Exercise

Edit `index.html` and update the heading and paragraph. 

1. Write heading between `<h1>` and closing tag `</h1>` with "About Me" heading.
2. Similarly, fill the empty `<p>` with a non-empty description about what you like.

## Check Your output

Press **Run** to see the result, then **Submit** to check both changes. 
Next, you will write the tags yourself instead of filling existing elements.
