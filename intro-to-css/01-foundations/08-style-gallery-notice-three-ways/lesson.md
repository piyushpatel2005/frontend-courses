---
title: Practice CSS source locations
slug: style-gallery-notice-three-ways
order: 8
language: css
runtime: srcdoc
lesson_type: coding
summary: Review inline, internal, and external CSS without mixing up their syntax.
seo_title: Practice CSS source locations | Introduction to CSS
seo_description: Review inline, internal, and external CSS without mixing up their
  syntax.
seo_keywords:
- CSS
- practice css source locations
hints:
- Use `style="..."` for inline declarations and `<style>...</style>` for internal
  rules.
- An external connection uses `<link rel="stylesheet" href="style.css">`.
---

You have now written CSS in three locations. This review gives each location a different target. The HTML contains an empty internal `<style>` block. The `style.css` tab contains an empty `body` rule. The link is missing.

Edit both tabs. Inline CSS needs declarations only, internal CSS needs a rule inside `<style>`, and external CSS needs a rule in `style.css`. Keep these ordinary notes in place so you can compare the results.

The preview loads `style.css` automatically, so adding its HTML link does not change the preview. The link still matters outside the course editor. The finished preview should have a purple heading, navy paragraph, and pale-blue page background. The link task changes the HTML connection, not those colors.

## Your Tasks

1. Set `color: #7a1fa2;` in an inline `style` attribute on `<h1>`.
2. Inside the internal `<style>`, add `p { color: navy; }`.
3. Add `<link rel="stylesheet" href="style.css">` inside `<head>`.
4. In `style.css`, set the `body` rule to `background-color: #eef6ff;`.

Use **Run** to inspect your change, then **Submit** to check it.
