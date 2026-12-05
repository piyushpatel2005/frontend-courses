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

In this lesson, you will build your own visiting card with a name, role, profile image, and contact list. It will not look like a real visiting card, but we will fill in all the details in HTML structure. You can also use some fake superhero name instead of providing your personal details.

You can see basic HTML template in `index.html` file.

## Build the card in layers

This exercise includes some styles in the `style` tag to make it good appearance, but you will only be editing HTML elements. You do not need to touch the `head` element.

- Start with one outer `<div class="card">` inside the `body` element. That wrapper keeps the card's pieces together. Place the person's name in an `<h1>` and their role in a paragraph.

```html
<div class="card">
    <h1>Sample contributor</h1>
    <p>Community map illustrator</p>
</div>
```

- Add a profile image with text that describes the image, not just the filename. Then use a second `<div>` for a contact list. Inside each list item, `<span>` can keep a short label separate from its value.

```html
<div class="contact">
    <ul>
        <li><span>Email:</span> sample@example.com</li>
        <li><span>Area:</span> River district</li>
    </ul>
</div>
```

## Check your page

Run the page. You should see one card containing a name, a role, an image, and a short contact list. If contact details appear outside the card, check that the contact `<div>` closes before the outer card closes.

## Exercise

1. Create an outer `<div class="card">` for the contributor.
2. Add the contributor’s name in an `<h1>` inside the card.
3. Add their role in a paragraph inside the card.
4. Add a profile `<img>` with a non-empty `src` and descriptive `alt` inside the card. For `src` attribute, if you want you can use placeholder image `https://placehold.co/160x160/png`.
5. Inside the card `div`, add a `<div class="contact">` with a `ul` containing *Email* and *Phone* contact items.
6. In the *Email:* and *Phone:* items, use separate `<span>` elements for the labels (i.e. wrap the text "Email:" and "Phone:" in `span` tags).

Next you will add links to this card.
