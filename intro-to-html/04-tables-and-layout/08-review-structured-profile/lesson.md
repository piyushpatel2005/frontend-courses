---
title: "Review Structured Profile"
slug: "review-structured-profile"
order: 8
language: "html"
summary: "Combine a main region, heading, role paragraph, and reusable skill labels."
seo_title: "Review Structured Profile | Introduction to HTML"
seo_description: "Combine a main region, heading, role paragraph, and reusable skill labels."
seo_keywords: ["HTML", "review structured profile", "HTML practice"]
lesson_type: "coding"
runtime: "srcdoc"
---

Bring the containers and labels together in a sample profile. Use a placeholder name and role; do not enter private contact details. `index.html` supplies only the document shell. Build a main region, a name and description, and repeated skill labels. In the preview, the labels remain plain text until CSS styles them.

`<main>` names a page’s primary content. Keep one main region here; you will study page landmarks later. A `span` stays within a line, and several skill spans can share `class="tag"`. Classes do not style themselves.

For example, a small label can be written as `<span class="tag">Writing</span>`. Here is a main region around a different page heading:

```html
<main id="notes"><h1>Reading notes</h1></main>
```

## Check your page

Run the starter: it is empty except for a source comment. After your edits you should see a profile heading, a description, and two skill tags. The class names will not make the tags look different until you add CSS later.

Edit `index.html`, press **Run** to inspect your page, then **Submit** to check the tasks. You can submit after each step; later tasks may still be incomplete.

For a skill label, use a `<span>` like the inline hook from the div-and-span lesson. Give each label its own `class="tag"` attribute; the class value is reusable.

## Exercise

1. Add exactly one `<main>` element with the unique `id="profile"`.
2. Inside it, add an `<h1>` with the volunteer’s name.
3. Add a non-empty `<p>` describing their role inside the profile.
4. Inside the profile, add at least two non-empty skill labels with `class="tag"`.

The next project adds images and contact links to this kind of profile.
