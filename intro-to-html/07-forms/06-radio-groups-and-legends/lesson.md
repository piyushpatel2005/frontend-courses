---
title: "Radio groups and legends"
slug: "radio-groups-and-legends"
order: 6
language: "html"
summary: "Name a choice group, add mutually exclusive radios, and set one default."
seo_title: "Radio groups and legends | Introduction to HTML"
seo_description: "Name a choice group, add mutually exclusive radios, and set one default."
seo_keywords: ["HTML", "radio groups and legends", "HTML practice"]
lesson_type: "coding"
validationRules: []
runtime: "srcdoc"
---

Checkboxes allow several answers. Radio buttons allow one answer within a group. Radios belong to the same group when they share a non-empty `name` in the same form.

```html
<fieldset>
  <legend>Size</legend>
  <label><input type="radio" name="size" value="small"> Small</label>
  <label><input type="radio" name="size" value="large"> Large</label>
</fieldset>
```

A `fieldset` groups related controls. Its first child, `legend`, names the group's question. Each radio still needs its own label and a distinct value. `checked` selects an initial answer; use it on at most one radio in a group.

## Exercise

The supply checkboxes are already complete in `index.html`. Add the delivery choices below them.

1. Inside the empty delivery fieldset, add a first-child `<legend>` containing `Delivery window`.
2. Add two radios with visible wrapping labels, a shared `name="window"`, and distinct values `morning` and `afternoon`.
3. Add `checked` to exactly one of those delivery radios to set an initial choice.

Run and switch between the radios. Selecting one clears the other without changing the supply checkboxes. Submit checks the group and default. No order is placed.
