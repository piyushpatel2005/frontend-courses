---
title: "Classes and IDs"
slug: "classes-and-id"
order: 9
language: "html"
summary: "Connect a unique ID to a link and apply reusable class names."
seo_title: "Classes and IDs | Introduction to HTML"
seo_description: "Connect a unique ID to a link and apply reusable class names."
seo_keywords: ["HTML", "classes and ids", "HTML practice"]
validationRules: []
lesson_type: "coding"
runtime: "srcdoc"
---

Containers give content a structure. You've seen previously that IDs are unique across the page. You can use the same class name on multiple elements.

Let's see how you can define them in HTML.

```html
<div class="card">Notebook</div>
<div class="card featured">Pencil case</div>
<a href="#hours">Opening hours</a>
<h2 id="hours">Opening hours</h2>
```

Both `div`s have the class `card`, but the second also has `featured` class. You can separate class names with spaces to apply multiple classes.

## Exercise

1. Add `id="supplies"` to the `Supplies` heading so the existing link has a unique target.
2. Give both supplied `div`s the class `card`.
3. Give the *Notebook* `div` a second class, `featured`, while keeping `card`.

**Run** and **Submit** to checks your solution.
