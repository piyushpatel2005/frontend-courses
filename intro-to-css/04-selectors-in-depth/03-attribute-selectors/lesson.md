---
title: Attribute selectors
slug: attribute-selectors
order: 3
language: css
runtime: srcdoc
lesson_type: coding
summary: Match an element by an HTML attribute value.
seo_title: Attribute selectors | Introduction to CSS
seo_description: Match an element by an HTML attribute value.
seo_keywords:
- CSS
- attribute selectors
hints:
- Use `text-decoration` inside `a[target="_blank"]`. End the declaration with `;`.
---

Classes and IDs are attributes, but CSS can also match other attributes. Square brackets hold an attribute name and, optionally, a required value.

```css
a[target="_blank"] { color: navy; }
```

This selects links whose `target` is `_blank`. The selector `a[target]` would match links with any `target` value. The equals sign narrows that match to one value. CSS changes appearance. It does not cause the link to open a new tab. The HTML attribute controls that behavior.

The supplied links have their default underlines removed for this comparison. `text-decoration: underline` restores a visible line under the matching link. After your change, Sample page should be underlined while Page notes stays without an underline. You do not need to open either link.

## Your Tasks

1. In `style.css`, set `text-decoration: underline;` in the `a[target="_blank"]` rule.

Use **Run** to inspect your change, then **Submit** to check it.
