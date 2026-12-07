---
title: "Sharing metadata"
slug: "sharing-metadata"
order: 2
language: "html"
summary: "Add description, keywords, and Open Graph metadata without changing visible page content."
seo_title: "Sharing metadata | Introduction to HTML"
seo_description: "Add description, keywords, and Open Graph metadata without changing visible page content."
seo_keywords: ["HTML meta description", "HTML meta keywords", "sharing metadata", "Open Graph"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

The `<meta>` element can describe a page without adding visible content. You can use `name="description"` for a concise page summary. Search engines may show it in results and this can be useful for you SEO.

Similar to description, the `keywords` meta tag contains comma-separated terms about your page.

```html
<meta name="description" content="Walking routes along the river, with meeting points and trail details.">
<meta name="keywords" content="walking routes, river walk, local trails">
```

## Exercise

The visible body, title, charset, and viewport are already available in the editor. You will add a description and keywords meta tags to the head.

1. Add a `<meta name="description">` in the head with a description of at least 20 characters.
2. Add a `<meta name="keywords">` in the head with comma-separated terms about walking routes.

