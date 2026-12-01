---
title: Progressive enhancement with @supports
slug: resilient-styles
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Keep a readable base layout and enhance it inside a CSS feature query.
seo_title: Progressive enhancement with @supports | Introduction to CSS
seo_description: Keep a readable base layout and enhance it inside a CSS feature query.
seo_keywords:
- CSS
- progressive enhancement with @supports
hints:
- "Keep the explicit block base outside `@supports`. Put the Grid enhancement inside it."
---

A visitor can read these supply stations as ordinary blocks. Grid can improve their arrangement, but the content should not depend on that improvement to exist. The previous lesson supplied the track-sizing technique. Here the new idea is **progressive enhancement**: start with a usable result, then add capabilities when available.

Browsers generally ignore declarations they do not understand and keep parsing the rule. A fallback can appear first, followed by a newer value for the same property. The later value wins only if it is valid and otherwise has equal cascade priority. This fallback works when the browser cannot parse the later declaration and ignores it. A custom property that becomes invalid after substitution is a different case. Inspect unexpected results in Styles and Computed rather than relying on a typo.

A feature query makes a group conditional:

```css
@supports (display: grid) {
  .notice-list { display: grid; }
}
```

`@supports` tests whether the browser understands that property/value pair. It does not identify a browser brand, guarantee an accessible layout, or test whether there is enough space. That last question belongs to responsive sizing. Supply readable base rules outside the query. Put only the enhancement inside it. Grid is used here because you already know it, not because current browsers normally lack it.

The supplied HTML contains all the content. Its base margins keep the stations separated. The feature query already supplies a gap and removes those margins when Grid is available. You will add the layout declarations in `style.css`.

## Your Tasks

1. Add `.supplies { display: block; }` outside the feature query as the explicit base layout.
2. Inside the supplied `@supports (display: grid)`, set `.supplies` to `display: grid`.
3. In that same conditional rule, set `grid-template-columns: repeat(2, minmax(0, 1fr))` for two equally flexible tracks.

Run after each change, then Submit. Temporarily change every supplied `@supports` condition to `(display: not-a-display-value)` and Run: the stations should still be readable as blocks. Restore each condition to `(display: grid)`. A false condition skips the enhancement rather than deleting the base page.

Before adding a newer feature to a real project, check its browser-support information against the browsers your audience uses. Container queries, cascade layers, and larger styling systems can wait until a project needs them. None is required to finish this course.


Run after each task and inspect the stations. With the enhancement enabled, they should share two equal tracks. Change all supplied feature-query conditions to `(display: not-a-display-value)` for a Run-only comparison: the stations should remain readable blocks with their base spacing. Restore `(display: grid)` before Submit. The three checks separately assess the explicit fallback, enabling Grid, and the conditional tracks.
