---
title: "Visiting Card Structure"
slug: "visiting-card-structure"
order: 1
language: "html"
summary: "Build the HTML structure for a visiting card with profile and contact details."
seo_title: "Visiting Card Structure | Introduction to HTML"
seo_description: "Create an HTML visiting card with a name, role, profile image, contact list, div containers, and spans."
seo_keywords: ["HTML visiting card", "HTML profile card", "div", "span", "HTML contact list", "HTML project"]
validationRules: []
hints: ["Use `<div class=\"card\">` for the outer container and `<div class=\"contact\">` for the contact block.", "Use separate `<span>` elements for a contact label and value."]
lesson_type: "coding"
runtime: "srcdoc"
---

Build a sample visiting card with a name, role, profile image, and contact list. Use placeholder details rather than real personal information. This is a new project, separate from the earlier profile practice.

The document shell in `index.html` is supplied. Build one piece at a time, Run to inspect it, then Submit to check your tasks. A `div` groups the content but does not draw a border by itself.

## Build the card in layers

Start with one outer `<div class="card">`. That wrapper keeps the card's pieces together. Place the person's name in an `<h1>` and their role in a paragraph.

```html
<div class="card">
    <h1>Sample contributor</h1>
    <p>Community map illustrator</p>
</div>
```

Add a profile image with text that describes the image, not just the filename. Then use a second `<div>` for a contact list. Inside each list item, `<span>` can keep a short label separate from its value.

```html
<div class="contact">
    <ul>
        <li><span>Email:</span> <span>sample@example.com</span></li>
        <li><span>Area:</span> <span>River district</span></li>
    </ul>
</div>
```

## Check your page

Run the page. You should see one card containing a name, a role, an image, and a short contact list. If contact details appear outside the card, check that the contact `<div>` closes before the outer card closes.

## Exercise

1. Create an outer `<div class="card">` for the contributor.
2. Add the contributor’s name in an `<h1>` inside the card.
3. Add their role in a paragraph inside the card.
4. Add a profile `<img>` with a non-empty `src` and descriptive `alt` inside the card.
5. Inside the card, add a nested `<div class="contact">` with a `<ul>` containing Email and Phone contact items.
6. In the Email and Phone items, use separate `<span>` elements for a non-empty label and value.

Next you will add links to this card. The following starter includes the completed sample reference card; if you chose another contributor, copy your profile and contact details into the matching parts of that starter, keeping its supplied empty `<nav>` for the new links. The checks inspect the image attributes, not whether a remote image service is available. For a practice portrait, you can use `https://placehold.co/160x160/png?text=Profile`, or another image you are allowed to use.
