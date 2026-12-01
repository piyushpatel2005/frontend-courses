---
title: Source order breaks specificity ties
slug: resolve-gallery-notice-color
order: 10
language: css
runtime: srcdoc
lesson_type: coding
summary: Use the later declaration when ordinary matching selectors have equal specificity.
seo_title: Source order breaks specificity ties | Introduction to CSS
seo_description: Use the later declaration when ordinary matching selectors have equal
  specificity.
seo_keywords:
- CSS
- source order breaks specificity ties
hints:
- 'Put `color: green;` in the second `.alert` rule.'
---

Specificity explains why an ID beats a class. When priority and specificity are equal, source order decides in these unlayered stylesheets.

```css
.note { color: navy; }
.note { color: purple; }
```

The later rule makes `.note` purple. The earlier declaration remains valid but loses this conflict. A less specific selector would not win merely because it appears later. After the task passes, try swapping the two complete `.alert` rules in Run. Orange should win when its rule is last. Restore green as the final rule before submitting.

Your starter has two `.alert` rules. The first makes the paragraph orange. Add the new declaration to the second one to turn the paragraph green. Do not remove the first rule or use `!important`. That marker changes priority rather than specificity, and is unnecessary here.

## Your Tasks

1. In the final `.alert` rule in `style.css`, set `color: green;`.

Use **Run** to inspect your change, then **Submit** to check it.
