---
title: "Toggle And ARIA Expanded"
slug: toggle-and-aria-expanded
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Keep a panel class, visibility, and expanded announcement in agreement.
seo_title: Toggle a panel accessibly | DOM Manipulation with JavaScript
seo_description: Keep a panel class, visibility, and expanded announcement in agreement.
seo_keywords:
- JavaScript DOM
- classList.toggle and aria-expanded
- browser preview
- accessible disclosure
hints:
- 'Replace `false` with `routeDetails.classList.toggle("is-open")`.'
---

A Route details button opens and closes a panel. The panel's appearance, visibility, and accessible state must describe the same result.

`classList.toggle("is-open")` adds the class if absent and removes it if present. It returns `true` when the class is now present and `false` when absent. Save that result so the other updates can use it.

![Synchronized open and closed disclosure states](panel-state-agreement.svg)

```javascript
const routeToggle =
  document.querySelector("#route-toggle");
const routeDetails =
  document.querySelector("#route-details");
routeToggle.addEventListener("click", () => {
  const isOpen = routeDetails.classList.toggle("is-open");
  routeDetails.hidden = !isOpen;
  routeToggle.setAttribute(
    "aria-expanded", String(isOpen)
  );
});
```

The listener is the same supplied pattern as before: the browser runs the arrow-function body once per click. Inside it, `!isOpen` gives the opposite boolean for `hidden`. `String(isOpen)` turns the boolean into the text `"true"` or `"false"` required by the attribute.

`hidden` controls whether the panel is displayed. `aria-expanded` tells assistive technology whether the controlled content is open; it does not show or hide anything by itself. The supplied `aria-controls` contains the panel's ID. The CSS gives `is-open` its appearance and does not override the browser's hidden behavior.

The visibility and ARIA updates are supplied in `script.js`. The temporary `false` keeps the panel closed until you complete the class toggle. General event handling comes later; leave the listener registration unchanged.

## Your Tasks

1. Replace the temporary `false` in the click callback with the result of toggling `is-open` on `routeDetails`.

Run and activate the button four times. The class, visibility, and expanded announcement should alternate together. The next lesson asks you to write the two supplied synchronization statements as well.
