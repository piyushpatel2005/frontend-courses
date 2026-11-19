---
title: "Details and summary"
slug: "details-and-summary"
order: 2
language: "html"
summary: "Build native disclosure answers with summaries and one initially open answer."
seo_title: "Details and summary | Introduction to HTML"
seo_description: "Build native disclosure answers with summaries and one initially open answer."
seo_keywords: ["HTML", "details and summary", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

A `<details>` element lets visitors reveal optional content without custom JavaScript. Put a `<summary>` first; its text becomes the disclosure control.

```html
<details>
  <summary>Can I renew a book?</summary>
  <p>Check the renewal date on your loan record.</p>
</details>
```

A visitor can click the summary or focus it with Tab and activate it with Enter or Space. Add the boolean `open` attribute to start expanded. `open="false"` still means open because the attribute is present. Separate details elements can remain open at the same time.

## Exercise

Edit `index.html` to make a small gardening FAQ. Use sample answers, not directions to a real venue.

1. Add two separate `<details>` elements, each with a non-empty answer paragraph.
2. Add a non-empty `<summary>` as the first element inside each details element.
3. Add `open` to exactly one details element so one answer starts expanded.

Run and open and close both answers. Try the keyboard controls too. Submit checks the source relationships; your keyboard check tests the interaction.
