---
title: "Read and change the document title"
slug: experiment-on-a-blank-page
order: 3
language: javascript
lesson_type: informational
summary: "Use document.title to read and change the current page's title, then reload to reset it."
seo_title: "Read and change document.title | JavaScript DOM"
seo_description: "Read the title of a blank browser page, assign a new title with JavaScript, and see why a reload discards the change."
seo_keywords:
  - document.title
  - JavaScript document
  - browser Console
---

You can read values in the Console. Now read a value belonging to the page itself. Keep the course open in one tab and use the Console attached to your `about:blank` practice tab. Reload that blank page before starting.

## The current document

`document` is the browser-provided object representing the current page. You already know how to read an object's property with a dot. Here the property `title` holds the page's title as a string.

Type `document.title` and press Enter. On a fresh blank page, the result is an empty string, usually displayed as `''` or `""`.

An assignment changes that property. Type these commands separately:

```javascript
document.title = "DOM practice"
document.title
```

The tab title changes to **DOM practice**. The second command reads the new title back. The assignment also evaluates to the string you assigned, so both commands produce a string result. Neither prints a message with `console.log()`.

Try a different title, then read it again. You are changing a live browser document, not saving an HTML file.

## Reset the experiment

Reload the practice tab and read `document.title` again. It is empty: reloading rebuilt the blank document and discarded your change. Clearing the Console display would not reset the document.

The next lesson introduces the DOM tree in the course editor. Its preview is a separate page inside an **iframe**, so its `document` is different from the outer course page's `document`.

For now, use the course editor for the next lesson's work. If you later inspect a preview with browser DevTools, check the Console's JavaScript context selector (often labeled **top** in Chrome/Edge). Select the preview frame and read `document.title` to confirm which page you are inspecting before changing it. The course Console panel displays output; it is not a command prompt.
