---
title: "Semantic Tags"
slug: "semantic-tags"
order: 1
language: "html"
summary: "Use meaningful HTML landmarks to organize a page for people and assistive technology."
seo_title: "Semantic Tags | Introduction to HTML"
seo_description: "Learn how header, nav, main, article, section, aside, and footer give an HTML page useful structure."
seo_keywords: ["semantic HTML", "HTML landmarks", "header", "main", "accessibility"]
validationRules: []
hints: ["Keep `<header>`, `<main>`, and `<footer>` at page level.", "Put the self-contained update in `<article>` and related material in `<aside>`."]
lesson_type: "coding"
runtime: "srcdoc"
---

Media adds content to a page; semantic HTML explains how the page is organized. Build a sample garden update with clear page regions.

## Choose an element for its job

A `<div>` groups content without saying what it means. More specific elements describe the job of a region:

| Element | Job on this page |
| --- | --- |
| `<header>` | Introduces the site with its name |
| `<nav>` | Groups navigation links |
| `<main>` | Contains the page's primary content |
| `<article>` | Holds an update that makes sense on its own |
| `<aside>` | Holds related, secondary information |
| `<footer>` | Provides closing contact information |

Use one visible `<main>` for this page. A `<section>` groups a topic, usually under a heading; use `<article>` when that topic is also a self-contained item, such as a news update. These elements describe structure, not columns or colors. CSS would control the layout.

Main and navigation create landmarks that assistive technology can use. Not every semantic element is a landmark: an article has article semantics, and a header or footer inside an article does not become the page-wide banner or content-information landmark.

The diagram shows the structure you will build, not the starter’s empty body. Containment explains ownership; it does not prescribe columns or make every box an accessibility landmark.

![Header contains navigation; main contains the article and related aside; footer follows main.](semantic-page-landmarks.svg)

## Read a different example

The library notice below uses the structure you need, with different content:

```html
<header>
  <h1>Library notice</h1>
  <nav>
    <a href="/catalog">Catalog</a>
    <a href="/hours">Hours</a>
  </nav>
</header>
<main>
  <article>
    <h2>Saturday story hour</h2>
    <p>Story hour starts at ten in the reading room.</p>
  </article>
  <aside>
    <h2>Library links</h2>
    <a href="/membership">Become a member</a>
  </aside>
</main>
<footer>
  <p>Ask at the library desk for more information.</p>
</footer>
```

The link paths illustrate a larger site; those destination pages are not supplied here. Inspect their destinations without navigating away.

## Exercise

1. Add one page-level `<header>` containing an `<h1>` with the garden's name.
2. Inside that header, add a `<nav>` with at least two labeled links and nonempty destinations.
3. Add one page-level `<main>` after the header.
4. Inside `<main>`, add an `<article>` with an `<h2>` for a garden update and a paragraph describing it.
5. Inside `<main>`, after the article, add one `<aside>` with an `<h2>` and a labeled related link.
6. After `<main>`, add one page-level `<footer>` with closing contact or copyright text.

Edit `index.html`, Run, then Submit. The starter supplies only the document shell. Build one region at a time; the checks follow the task order. In the preview, headings should identify each region's content even though the browser stacks the regions vertically. The diagram shows nesting, not a promised visual layout.
