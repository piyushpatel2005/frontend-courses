---
title: "Find an element by its id"
slug: find-element-by-id
order: 9
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Look up an element by its exact id without CSS selector punctuation."
seo_title: "Use document.getElementById | JavaScript DOM"
seo_description: "Pass an exact id string to getElementById, distinguish it from a CSS selector, and handle a missing id as null."
seo_keywords:
  - getElementById
  - DOM id lookup
  - JavaScript selection
hints:
  - "Return `document.getElementById(id)` from `findById(id)`; do not add `#`."
---

You can already select an id with `querySelector("#status")`. When you have an exact id rather than a CSS selector, the document also provides `getElementById()`.

Pass the id string without adding a `#`:

```javascript
const heading = document.getElementById("page-title");
```

This finds the element whose HTML contains `id="page-title"`. Ids should be unique in the document. If no element has that exact id, the method returns `null`.

The two lookup methods accept different inputs. `querySelector("#page-title")` interprets a CSS selector; `getElementById("page-title")` looks up an id. Passing `"#page-title"` to `getElementById` asks for an id that literally includes `#`, not the id shown above. Id matching is case-sensitive.

This method belongs to `document`; use an element's `querySelector()` when you need the scoped descendant search from earlier lessons.

## Your task

1. In `findById(id)`, return the element found by `document.getElementById(id)`. Use the exact supplied string and return `null` for a missing id.

Run prints whether the supplied page title exists and whether a missing id produces `null`. This completes the selection tools needed for the next module's text and attribute updates.
