---
title: "Current input value and HTML default"
slug: properties-attributes-and-node-types
order: 10
language: javascript
runtime: srcdoc
lesson_type: coding
summary: "Distinguish a text input's current value property from its value attribute."
seo_title: "Input value property versus HTML attribute | JavaScript DOM"
seo_description: "Read a text input's live value and its markup default separately, then compare the results after the current value changes."
seo_keywords:
  - input value
  - getAttribute
  - DOM properties and attributes
hints:
  - "Return `input.value` from `readCurrent(input)`."
  - "Return `input.getAttribute(\"value\")` from `readDefault(input)`."
---

Text in a paragraph lives in `textContent`. A text input uses a different property: `value`, which holds its current contents as a string.

The supplied input starts with `value="Tomato"` in HTML. The supplied script assigns `seed.value = "Basil"`, so the input now displays **Basil**. This does not change its HTML `value` attribute.

## Read the two values

The method `getAttribute(name)` reads a named HTML attribute. Pass its name as a string. It returns that attribute's string value, or `null` if the attribute is absent.

For an input that started with `value="Blue"`, this sequence illustrates the distinction:

```javascript
input.value = "Green";
console.log(input.value);
console.log(input.getAttribute("value"));
```

The current value is now `"Green"`; the attribute still supplies the default `"Blue"`. This example assumes `input` already refers to that text input. Many other DOM properties reflect their attributes directly, so do not treat this input behavior as a rule for every property.

## Report what the input holds

In `script.js`, selection and the initial change to **Basil** are supplied. Two functions receive an input element and return a value. The supplied reporting lines use the `textContent` assignment you practiced to display each result.

Complete either function independently. Run shows the current and default values in separate report lines. If you type into the input afterward, its current value changes, but the report does not refresh: this script ran once. Events that respond to later typing come later.

## Your tasks

1. In `readCurrent(input)`, return the input's current `value` property.
2. In `readDefault(input)`, return the input's HTML `value` attribute using `getAttribute()`.
