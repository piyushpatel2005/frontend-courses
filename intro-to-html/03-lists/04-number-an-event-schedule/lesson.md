---
title: "Number an Event Schedule"
slug: "number-an-event-schedule"
order: 4
language: "html"
lesson_type: "coding"
summary: "Choose ordered list numbering and start it at a specific step or letter."
seo_title: "Number an Event Schedule | Introduction to HTML"
seo_description: "Choose ordered list numbering and start it at a specific step or letter."
seo_keywords: ["HTML ordered list", "ol start attribute", "ol type attribute", "alphabetic list"]
runtime: "srcdoc"
---

A sequence does not always begin at 1. Set a `start` attribute to its starting position. The `type` attribute controls the marker style: `A` or `a` for letters, `I` or `i` for Roman numerals. `start` is always an integer, even with letters.

```html
<ol type="a" start="2">
  <li>Check the list</li>
  <li>File the notes</li>
</ol>
```

This list begins at lowercase `b` because we have `start="2"`. A `reversed` attribute can count downward; leave it out for this forward schedule.

## Exercise

1. Add an `<ol start="4">` with **two** non-empty `<li>` event steps, continuing from 4.
2. Add another `<ol type="A" start="3">` with two non-empty `<li>` activities, continuing from C.

**Run** to see 4, 5 and C, D. The `start` attribute takes the position number even for alphabetic markers. **Submit** to check both lists.
