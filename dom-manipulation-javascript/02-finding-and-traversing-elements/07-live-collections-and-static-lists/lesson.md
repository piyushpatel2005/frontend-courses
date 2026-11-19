---
title: "Live collections and static lists"
slug: live-collections-and-static-lists
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Return a live class collection and compare it with a static querySelectorAll result."
seo_title: "Live HTMLCollection versus static NodeList | JavaScript DOM"
seo_description: "Use getElementsByClassName and observe its live membership while an earlier querySelectorAll list keeps its original members."
seo_keywords:
  - HTMLCollection live
  - NodeList static
  - getElementsByClassName
hints:
  - "Return `document.getElementsByClassName(className)` from `findLive(className)`."
---

You have used the static NodeList from `querySelectorAll()`. Another browser method, `getElementsByClassName()`, returns a **live HTMLCollection**. Its membership changes when elements begin or stop matching the requested class.

Pass a class name without the selector dot:

```javascript
const live = document.getElementsByClassName("notice");
const fixed = document.querySelectorAll(".notice");
```

Both collections initially refer to the same matching elements. If a matching notice is added later, `live.length` grows but `fixed.length` does not. Removing one changes the live collection too. The static list keeps its earlier references, even to an element removed from the page.

An HTMLCollection provides `length` and indexed entries. It does not have `forEach`; do not call array methods directly on it. The next lesson converts one to an array when fixed membership is useful.

## Compare the pond lists

The pond starts with Frog and Dragonfly. The supplied script captures both collections, labels the initial NodeList entries, then adds Heron. Only the live count should grow.

![Live and static membership after adding Heron](live-static-membership.svg)

The figure shortens the sighting labels. Both columns refer to the same original nodes; the static list does not contain copies of them.

The node-creation lines are supplied setup: `document.createElement("li")` creates a detached element, `className` sets its class string, and `appendChild(next)` inserts it into the list. You will write those operations in the node-creation module. For this task, edit only `findLive(className)`.

## Your task

1. Return the live HTMLCollection for the supplied class name using `document.getElementsByClassName(className)`. Do not hardcode `"sighting"` or return a static list.

Run should display a live count of **3** and a static count of **2** after the supplied insertion.
