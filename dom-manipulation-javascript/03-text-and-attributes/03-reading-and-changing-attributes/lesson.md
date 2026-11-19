---
title: "Set an element's attributes"
slug: reading-and-changing-attributes
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Use setAttribute to update a link's destination and accessible name."
seo_title: "Set HTML attributes with JavaScript | JavaScript DOM"
seo_description: "Write href and aria-label attributes with setAttribute, then read the stored destination with getAttribute."
seo_keywords:
  - setAttribute
  - href attribute
  - aria-label
hints:
  - "Call `link.setAttribute(\"href\", address)` inside `setDestination(link, address)`."
  - "Call `link.setAttribute(\"aria-label\", name)` inside `setAccessibleName(link, name)`."
---

You used `getAttribute(name)` to read a stored HTML value. To write one, call `setAttribute(name, value)` on the element. Both the attribute name and this lesson's values are strings.

```javascript
const link = document.querySelector("#guide-link");
link.setAttribute("href", "https://example.org/guide");
```

If the attribute exists, the call replaces its value. If it is absent, the call adds it. It does not change the link's visible text.

An `aria-label` attribute supplies an accessible name, overriding the text used as the name by assistive technology. Usually descriptive visible text is enough. When a label is needed, include the visible wording so the names agree. For a link reading **Guide**, a suitable name could be **Read the guide**.

## Update the trail link

The supplied link starts with `href="#"`. Its old destination is read before your functions run. One function receives a link and an address; the other receives a link and an accessible name. Complete either independently. The supplied calls provide the trail address and name, and the final line displays the stored old and new destinations.

`getAttribute("href")` reads the stored address. The `href` property can instead give an absolute address resolved by the browser. For this exercise, inspect the attribute without following the link. `example.org` is an illustrative destination, not a required network service.

## Your tasks

1. In `setDestination(link, address)`, set the link's `href` attribute to the supplied `address`.
2. In `setAccessibleName(link, name)`, set the link's `aria-label` attribute to the supplied `name`.
