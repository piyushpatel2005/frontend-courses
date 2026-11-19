---
title: "CSS Custom Properties"
slug: css-custom-properties
order: 7
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Change one CSS custom property to recolor a card and its badge.
seo_title: JavaScript and CSS Custom Properties | DOM Manipulation Course
seo_description: Change one CSS custom property to recolor a card and its badge.
seo_keywords:
- JavaScript CSS custom properties
- style.setProperty
- style.removeProperty
- CSS variables DOM
hints:
- 'Use `card.style.setProperty("--accent", "#b54435")` rather than assigning the badge color.'
---

The market card uses one accent color for its border and badge. Change that shared value rather than setting two separate colors from JavaScript.

In `style.css`, `.stall-card` declares `--accent: #205b87`. Both the border and badge use `var(--accent)` to read it. A custom property keeps its two leading hyphens and is inherited by descendants, which is why the badge can use its card's value.

```javascript
card.style.setProperty("--accent", "#b54435");
// Later, remove only the inline override:
card.style.removeProperty("--accent");
```

The first call sets an inline value on the card, overriding its stylesheet default. The second removes that inline declaration so the default applies again. It does not remove the stylesheet rule or erase the badge's styling.

The supplied click callbacks update a status paragraph and restore the default accent. The Warm accent color assignment is missing. Its status alone cannot prove the color changed; inspect both the border and badge.

For debugging, `card.style.getPropertyValue("--accent")` reads the inline declaration only. `getComputedStyle(card).getPropertyValue("--accent")` reads the effective value after CSS rules apply. Keep color choices to a known palette rather than putting arbitrary visitor text into CSS. The next card uses the same set-and-remove pattern with a different palette.

## Your Tasks

1. In the Warm accent callback in `script.js`, set `--accent` on the card to `#b54435` with `style.setProperty`.

Run and alternate Warm accent and Default accent twice. Both the border and inherited badge color should change together; resetting should leave no inline `--accent` declaration.
