---
title: "Figures and captions"
slug: "figures-and-captions"
order: 6
language: "html"
lesson_type: "coding"
summary: "Group a meaningful image with a visible caption and a text alternative."
seo_title: "Figures and captions | Introduction to HTML"
seo_description: "Use figure and figcaption to connect an image to its caption while preserving meaningful alt text."
seo_keywords: ["HTML figure", "figcaption", "image alt"]
runtime: "srcdoc"
---

A `<figure>` groups a self-contained image or other item with its caption. Put a `<figcaption>` directly inside it, either first or last.

```html
<figure>
  <img src="reading-room.jpg" alt="Tables beside large windows">
  <figcaption>The library reading room.</figcaption>
</figure>
```

The example filename is illustrative. A caption adds visible context, while `alt` supplies the image's text alternative. A caption does not automatically replace alt text.

The starter supplies a seedling illustration as a data URL: the long source contains the image itself and needs no external download. Keep that source unchanged.

## Exercise

Edit `index.html`.

1. Move the supplied image inside a `<figure>` and give it non-empty alt text describing the seedlings.
2. Add a non-empty `<figcaption>` as the first or last element inside that figure.

Run to read the image and caption together, then Submit. This introduces the last element needed for the resume project.
