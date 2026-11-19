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

Your pages can organize text and lists. A link gives readers a destination: another website or a particular part of this page.

The starter supplies a heading, an empty `<nav>`, and an about section. A nav groups navigation links; a `<section>` groups a topic. Both have ordinary opening and closing tags, and you will return to their meaning in the semantic HTML module.

## Basic link syntax

```html
<a href="https://www.example.com">Visit Example</a>
```

- `href` (HyperText REFerence) is the destination URL. Without it, `<a>` is not a hyperlink.
- The text between the tags is what the user clicks.

## Link types

### External links (absolute URL)

Use an external link for a page on another website:

```html
<a href="https://www.google.com">Google</a>
```

Use the full URL, including `https://`, for external sites. A link can be reached with Tab and activated with Enter; choose text that explains its destination instead of “click here.”

### Opening links in a new tab

Add `target="_blank"` to open a link in a new tab. In this exercise, pair it with `rel="noopener noreferrer"`: `noopener` prevents access to the opening page through `window.opener`, and `noreferrer` omits the referring page address. Modern browsers already treat an ordinary `target="_blank"` link as having `noopener` unless you opt into an opener. Writing it explicitly makes the intent clear. `noreferrer` is a separate privacy choice, not a requirement for every new-tab link. Use a label that warns readers about the new tab:

```html
<a href="https://www.google.com" target="_blank" rel="noopener noreferrer">Google (new tab)</a>
```

### Anchor links (jump to a section)

Use an element's `id` as an `href` target to move to that part of the page:

```html
<a href="#contact">Jump to Contact</a>
...
<h2 id="contact">Contact Us</h2>
```

An `id` gives an element a **unique identifier** on the page, so no two elements should use the same one. The `#` in `href` tells the browser to move to that element instead of loading a new page.

This is how "Back to top" links and table-of-contents navigation work.

## Check your page

Preview the page and inspect both link labels. Test the `#about` link after adding the link; on a short page, the whole section may already be visible, so there may be no noticeable scroll. Compare the `href` after `#` with the section's `id`. You do not need to open Wikipedia to pass; the checks inspect the link attributes without contacting another site.

Edit `index.html`, press **Run** to inspect your page, then **Submit** to check the tasks. You can submit after each step; later tasks may still be incomplete.

## Exercise

Edit `index.html`. The supplied section already has the unique ID `about`; add links inside the `nav`.

1. Add an anchor to `https://www.wikipedia.org` with readable link text.
2. On that anchor, set `target="_blank"` and `rel="noopener noreferrer"`; include `new tab` in its visible label.
3. Add a second anchor with `href="#about"` and readable link text.

Run to inspect the labels. Submit checks the markup without contacting Wikipedia.
