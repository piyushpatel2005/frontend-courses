---
title: Mobile-first breakpoints
slug: responsive-design
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Start with one column and add a wider layout at a minimum viewport width.
seo_title: Mobile-first breakpoints | Introduction to CSS
seo_description: Start with one column and add a wider layout at a minimum viewport
  width.
seo_keywords:
- CSS
- mobile-first breakpoints
hints:
- "Keep one base column outside the query. Add the two-column definition only inside the supplied min-width query."
---

The forecast values are illustrative, not live weather data.

The two forecast cards need to be readable on a phone and sit side by side when there is room. The supplied HTML already includes a viewport tag in `<head>`. It lets the page use the phone’s viewport width for layout.

In `style.css`, `.forecast` is a grid with one `1fr` column by default. The `@media (min-width: 40rem)` rule overrides its columns only when the viewport is at least 40rem wide. `repeat(2, 1fr)` makes two equal columns. The cards themselves do not need to change.

## Know which width you are changing

The viewport is the area where this document renders. Inside this course it is the preview iframe, not the whole browser window and not the card's width. Resize the preview pane if its divider allows it. Changing the course window can also change the preview’s available width. Merely zooming the lesson text is not the same test.

`rem` is a length based on the root font size for ordinary properties. In media queries it uses the browser's initial font size, commonly 16px. With that default, 40rem is 640px. A `min-width` query includes its boundary, so this example changes at 640px, not only above it. The nested `.forecast` rule comes later and overrides the earlier columns while the query matches.

![Illustrative 400px and 800px forecast viewports show stacked and side-by-side cards.](forecast-breakpoint.svg)

## Your Tasks

1. Inside `@media (min-width: 40rem)`, set `.forecast` to `grid-template-columns: repeat(2, 1fr);`.

Run at 400px and 800px preview widths. With the usual initial font size, 639px should remain stacked and 640px should show two columns. Submit checks the authored condition and the layouts with it turned off and on, not a resize of its tiny test preview. Keep the supplied single width query for this exercise.
