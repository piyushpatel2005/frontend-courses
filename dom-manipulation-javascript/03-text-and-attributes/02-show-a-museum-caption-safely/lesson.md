---
title: "Show a Museum Caption Safely"
slug: show-a-museum-caption-safely
order: 2
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Show a museum caption with its angle brackets intact.
seo_title: "Show a Museum Caption Safely | JavaScript DOM"
seo_description: Show a museum caption with its angle brackets intact.
seo_keywords:
- JavaScript DOM
- textContent and innerHTML
- literal text rendering
hints:
  - "Inside `showCaption(text)`, assign `text` to `caption.textContent`."
---

A museum visitor's caption contains `<clouds>`. Those characters are part of the caption, not instructions to create an element.

The starter selects `#caption`, supplies `visitorCaption`, and passes it to `showCaption(text)`. Inside that function, assign the `text` parameter to the paragraph's `textContent`. This replaces any previous caption without parsing markup. The HTML and CSS are ready.

Unlike the previous reading function, this function changes the element. Keep it reusable: later calls may pass another string or an empty string to clear the caption.

Run and look for the complete caption, brackets included. Submit checks the text and makes sure the paragraph contains no child elements.

## Your Tasks

1. In `showCaption(text)`, assign the supplied `text` to `caption.textContent`. The supplied call must show `A sketch of <clouds>` literally; later calls must replace it with their own exact text without creating child elements.
