---
title: "Choose a listener's lifetime"
slug: once-remove-and-bubble
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Remove a listener after its first response or explicitly when it is no longer needed.
seo_title: Listener Lifetime and Removal | DOM Manipulation with JavaScript
seo_description: Compare automatic once removal with removeEventListener using the same registered function reference.
seo_keywords:
- once click listener
- removeEventListener
- listener lifetime
hints:
- 'Use `chime.removeEventListener("click", ring)` with the same `ring` function reference.'
---

The museum sound desk has an announcement that should respond once and a chime that should respond until disabled. Both controls need a listener with a limited lifetime.

Pass `{ once: true }` as the third argument to `addEventListener` to remove that listener after its first invocation. For later cleanup, `removeEventListener("click", ring)` must receive the same function object used at registration. A new function with identical source is still a different object. The capture setting must match too; these examples use the default, `false`.

Automatic removal suits a response whose lifetime ends at its first invocation. Explicit removal suits one that remains active until another action ends it. Neither removes the button itself, and neither prevents other listeners on that button from running.

```javascript
chime.addEventListener("click", ring);
disable.addEventListener("click", () => {
  chime.removeEventListener("click", ring);
});
```

## Your Tasks

1. Complete the Disable chime callback in `script.js` so it removes the registered `ring` click listener from `chime`.

The one-time announcement is supplied as the automatic-removal variant. Run and activate it three times; the count stays at one. Ring the chime twice, disable it, then ring again; its count should stop. Disabling twice should be harmless. Run resets the document and registers the listener again. The next lesson reviews these lifetime choices before controlling how far one click travels.
