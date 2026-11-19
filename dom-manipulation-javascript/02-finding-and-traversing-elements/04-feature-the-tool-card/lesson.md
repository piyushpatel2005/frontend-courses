---
title: "Find the nearest matching ancestor"
slug: feature-the-tool-card
order: 4
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Use closest to find an enclosing article through any intermediate wrappers."
seo_title: "Find an ancestor with closest | JavaScript DOM"
seo_description: "Search an element and its ancestors with closest, handling nested wrappers, self-matches, and a missing ancestor."
seo_keywords:
  - Element.closest
  - DOM ancestor
  - closest selector
hints:
  - "Return `element.closest(\"article\")` from `findCard(element)`."
---

`parentElement` moves up exactly one level. On this page, the tool label's parent is a row inside an article. To find the article without counting wrappers, use `closest()`.

`element.closest(selector)` checks the starting element itself, then its parent, then the next ancestor, until it finds a match for the CSS selector string. It returns that element, or `null` if none matches.

For example, `note.closest("section")` returns the nearest enclosing section, even if the note sits inside several wrappers. If `note` is itself a section, it returns `note`. It does not search children or siblings.

## Find the tool's article

The supplied markup has this nesting:

```html
<article class="card">
  <div class="tool-row">
    <strong>Needle kit</strong>
    <span class="featured-tool">Volunteer pick</span>
  </div>
</article>
```

The earlier parent/children update is completed setup. Your `findCard(element)` function should return the nearest article for any supplied element. The supplied code checks for `null` before setting the article's `data-featured` attribute, so the unfinished starter runs without a missing-element error. The next lesson explores those guards.

Run should add a green border to the Needle kit article, not the inner row or the Glue brush article.

## Your task

1. In `findCard(element)`, return the result of calling `closest("article")` on `element`. Do not always return the page's first article.
