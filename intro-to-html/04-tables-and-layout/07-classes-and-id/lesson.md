---
title: "Classes and IDs"
slug: "classes-and-id"
order: 7
language: "html"
summary: "Connect a unique ID to a link and apply reusable class names."
seo_title: "Classes and IDs | Introduction to HTML"
seo_description: "Connect a unique ID to a link and apply reusable class names."
seo_keywords: ["HTML", "classes and ids", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

Containers give content a structure. Classes label reusable groups; IDs identify one element. Neither attribute changes appearance on its own.

```html
<div class="card">Notebook</div>
<div class="card featured">Pencil case</div>
<a href="#hours">Opening hours</a>
<h2 id="hours">Opening hours</h2>
```

Both divs have the class `card`. The second also has `featured`: separate class names with spaces. In CSS, `.card` selects that class and `#hours` selects that ID. The punctuation belongs to the selector, not the attribute value. Each ID must be unique on a page.

## Exercise

The content and a link to `#supplies` are supplied in `index.html`.

1. Add `id="supplies"` to the `Supplies` heading so the existing link has a unique target.
2. Give both supplied divs the class `card`.
3. Give the `Notebook` div a second class, `featured`, while keeping `card`.

Run and try the local link. Submit checks the ID and class relationships, not colors.
