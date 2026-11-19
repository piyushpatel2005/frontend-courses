---
title: "Remove an obsolete attribute"
slug: update-the-reading-club-link
order: 4
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Remove a data attribute entirely instead of replacing its value with false or an empty string."
seo_title: "Remove HTML attributes with removeAttribute | JavaScript DOM"
seo_description: "Remove a link's data-draft attribute with removeAttribute and verify that getAttribute returns null afterward."
seo_keywords:
  - removeAttribute
  - data-draft
  - DOM attribute removal
hints:
  - "Call `element.removeAttribute(\"data-draft\")` inside `clearDraft(element)`."
---

Setting an attribute changes its value. To remove it entirely, call `removeAttribute(name)` with its name as a string:

```javascript
notice.removeAttribute("data-old");
```

After removal, `notice.getAttribute("data-old")` returns `null`. Setting the attribute to `"false"` or `""` would leave it present with that string value. Removing an attribute that is already absent is safe and does nothing.

## Clear the draft marker

The supplied script records the reading-club link's old destination, then updates its `href` and accessible name using the methods you already practiced. Those operations are completed setup. Your new function removes `data-draft` from whichever element it receives, without changing its other attributes or visible text.

Run displays the original destination and the draft attribute's current value. Before the task, the marker reads `yes`. After removal, the report shows `null`, meaning the attribute is absent. The example address does not need to be visited.

## Your task

1. In `clearDraft(element)`, remove the supplied element's `data-draft` attribute with `removeAttribute()`. Keep its other attributes and text unchanged, and allow repeated calls when the attribute is already absent.
