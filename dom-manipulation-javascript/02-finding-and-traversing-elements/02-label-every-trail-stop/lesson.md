---
title: "Update every element in a NodeList"
slug: label-every-trail-stop
order: 2
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Use a NodeList's forEach method to append text to every matching element."
seo_title: "Loop through a NodeList with forEach | JavaScript DOM"
seo_description: "Pass a callback to NodeList.forEach and update each element's textContent without losing its existing label."
seo_keywords:
  - NodeList forEach
  - textContent
  - DOM iteration
hints:
  - "Call `stops.forEach()` with an arrow callback that uses `stop.textContent += \" — marked\"`."
---

You can now collect matching elements. To change each one, use the NodeList's `forEach()` method. You already used callbacks with arrays; here each callback receives an element reference instead of an ordinary data value.

For a page with `.note` elements:

```javascript
const notes = document.querySelectorAll(".note");
notes.forEach((note) => {
  note.textContent += " — read";
});
```

`forEach` calls the callback once for each entry. `note` is a parameter name you choose, not another selector. The `+=` assignment keeps the existing text and adds the suffix. An empty list makes zero callback calls.

## Label the trail stops

The supplied call passes all `.stop` elements to `markStops(stops)`. Put the loop inside this function. Preserve **Old mill**, **Stone crossing**, and **Lookout**, then append ` — marked` to each name, including the leading space.

This function appends a suffix each time it is called; calling it twice appends twice. A fresh Run rebuilds the original HTML before making the supplied call, so repeated Runs do not accumulate suffixes from older previews.

## Your task

1. Inside `markStops(stops)`, use `stops.forEach()` to append ` — marked` to every supplied element's `textContent`. Keep each existing label.
