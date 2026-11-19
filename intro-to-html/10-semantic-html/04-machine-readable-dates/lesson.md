---
title: "Machine-readable dates"
slug: "machine-readable-dates"
order: 4
language: "html"
lesson_type: "coding"
summary: "Give a readable calendar date a matching machine-readable value."
seo_title: "Machine-readable dates | Introduction to HTML"
seo_description: "Give a readable calendar date a matching machine-readable value."
seo_keywords: ["HTML", "machine-readable dates", "HTML practice"]
runtime: "srcdoc"
---

A date can have a readable label and an unambiguous machine-readable value. Put the label inside `<time>` and the value in its `datetime` attribute.

```html
<p>Due date: <time datetime="2027-06-12">June 12, 2027</time></p>
```

For a calendar date, `YYYY-MM-DD` gives year, month, and day in that order. Keep the attribute and visible date consistent. The browser may display time exactly like ordinary text; its meaning is in the markup. These are fixed sample dates, not claims about today's schedule.

![One time element pairs April 17, 2027 with datetime 2027-04-17.](date-and-highlight.svg)

This is the completed date relationship for the exercise. Both forms refer to the same day; the machine value is an attribute, not extra visible text.

## Exercise

Edit the supplied paragraph in `index.html`.

1. Wrap only `April 17, 2027` in `<time datetime="2027-04-17">`.

Run to see that the words remain unchanged, then Submit to check their structured date.
