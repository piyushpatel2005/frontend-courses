---
title: "Change an element's text"
slug: confirm-the-lantern-walk
order: 9
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Replace the text of selected elements without changing neighboring elements."
seo_title: "Update element text with textContent | JavaScript DOM"
seo_description: "Use textContent to replace visible text on an event page, keeping selection supplied and each update independently testable."
seo_keywords:
  - textContent
  - JavaScript text update
  - DOM element text
hints:
  - "Assign `message` to `status.textContent` inside `updateStatus(message)`."
  - "Assign `message` to `firstDetail.textContent` inside `updateMeeting(message)`."
---

Selecting an element gives you a reference. To change the words it displays, assign a string to its `textContent` property:

```javascript
const notice = document.querySelector(".notice");
notice.textContent = "Doors open at noon";
```

This example assumes `.notice` exists. The assignment replaces everything inside that element with plain text. It does not change neighboring elements or print a Console message. If the string contains `<strong>`, those characters display as text rather than creating an HTML element. Later lessons compare safe text with HTML parsing.

## Update the event page

The supplied selection lines find the status paragraph and the first `.detail`. The second detail is the reminder **Bring a small lantern.** Leave it unchanged.

Each supplied function takes a `message` parameter. Write its assignment using that parameter, not a fixed string, so the caller can change the message again later. The two calls at the bottom supply the initial messages for Run. You can complete either function without the other.

Run after the first task to see **Walk confirmed**, then after the second to see **Meet at the bridge** too. Submit also calls each function with different messages to check repeated updates.

## Your tasks

1. In `updateStatus(message)`, replace the status element's text with `message` using `textContent`.
2. In `updateMeeting(message)`, replace the first detail's text with `message` using `textContent`, leaving the second detail unchanged.
