---
title: "Sharing metadata"
slug: "sharing-metadata"
order: 2
language: "html"
summary: "Add Open Graph title and description metadata without changing visible page content."
seo_title: "Sharing metadata | Introduction to HTML"
seo_description: "Add Open Graph title and description metadata without changing visible page content."
seo_keywords: ["HTML", "sharing metadata", "HTML practice"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

The previous lesson added browser setup and a search description. Sharing services can also read page metadata. Open Graph uses `property` rather than `name` for its fields.

```html
<meta property="og:title" content="Library opening hours">
<meta property="og:description" content="Opening times and visitor information.">
```

Put these void elements in `head`. A service may use them in a shared-link preview, but it decides what to show and may cache old values. Our checks inspect the attributes; they do not contact a sharing service.

Other metadata has separate jobs. `name="author"` records an author. `property="og:image"` can point to a publicly reachable preview image, and `property="og:url"` can identify the published page URL. The `robots` value `noindex` asks cooperating crawlers not to list a page; it does not protect private content. Access control needs a server, not a meta tag.

## Exercise

The visible body, title, charset, and viewport are supplied in `index.html`.

1. Add a `<meta property="og:title">` in the head with `content="Walking routes"`.
2. Add a `<meta property="og:description">` in the head with a non-empty `content` description of at least 20 characters.

Run to confirm the body is unchanged, then Submit. These are local markup checks, not proof of a live social preview.
