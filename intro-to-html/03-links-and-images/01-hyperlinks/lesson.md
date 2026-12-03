---
title: "Hyperlinks"
slug: "hyperlinks"
order: 1
language: "html"
summary: "Create an external link, make its new-tab behavior explicit, and link to a supplied section."
seo_title: "Hyperlinks | Introduction to HTML"
seo_description: "Create an external link, make its new-tab behavior explicit, and link to a supplied section."
seo_keywords: ["HTML", "hyperlinks", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

A webpage is useless if it is just a single page. What made webpages popular was the ability to find different pages from a single web page. This is where hyperlinks come into action. A link gives readers a way to move to another website or a particular part of the current web page.

The starter code supplies a heading, an empty `<nav>` element, and an about section. A `nav` element groups navigation links; a `section` groups a topic in a webpage. Both have ordinary opening and closing tags, and you will return to their meaning of these two tags in the semantic HTML module of this course.

## Basic Syntax

Let's look at basic structure of a web link using `a` (anchor) tag.

```html
<a href="https://www.example.com">Visit Example</a>
```

> Note: In the provided code, we have a link which will by default open in new tab. However, if you try the same code in your system, it should open the link in the same tab.

This is an example web link which will show the text "Visit Example" and when you click on it, it will take you to a new webpage at `https://www.example.com`.

- `href` (HyperText Reference) is the destination URL. Without it, `<a>` is not a hyperlink.
- The text between the tags is what the user can click on.

## Link types

### External links (absolute URL)

You can use absolute web url, that is a URL with `https://` or `http://` at the beginning. This part of the link is called a **protocol**. You would use this types of external links when you want to provide link to website that's different from your website. For example, my website is `https://www.mywebsite.com` and from here, I want to provide a link to Google, I can use this kind of links.

```html
<a href="https://www.google.com">Google</a>
```

### Opening links in a new tab

If you want to open a link in a tab, you can add `target="_blank"` attribute in `<a>` tag. 

```html
<a href="https://www.google.com" target="_blank">Google (new tab)</a>
```

### Anchor links (jump to a section)

Use an element's `id` as an `href` target to move to that part of the page:

```html
<a href="#contact">Jump to Contact</a>
... ...
... ...
<h2 id="contact">Contact Us</h2>
```

An `id` gives an element a **unique identifier** on the page, so no two elements should use the same id value. The `#` in `href` tells the browser to move to that element instead of loading a new page.

This is how "Back to top" links and table-of-contents navigation work.

## Exercise

Edit `index.html`. The supplied section already has the unique ID `about`; add links inside the `nav`.

1. Add an anchor to `https://www.wikipedia.org` with readable link text.
2. On that anchor, set `target="_blank"` attribute to this link.
3. Add a second anchor with `href="#about"` and readable link text.

**Run** to inspect the labels. **Submit** checks the markup without contacting Wikipedia.
