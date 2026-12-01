---
title: Space form controls
slug: styled-form
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Apply familiar margin rules to a labeled input and button.
seo_title: Space form controls | Introduction to CSS
seo_description: Apply familiar margin rules to a labeled input and button.
seo_keywords:
- CSS
- space form controls
hints:
- Edit the numbered `TODO` in `style.css`. Keep the supplied setup.
---

The supplied form puts the label above the field and shows which control has keyboard focus. This exercise styles a form, not a submission workflow. No receiving service is configured, and you do not need to press Send request.

The HTML connects `label for="email"` to `input id="email"`. Click Contact email: focus moves to the field. A placeholder is only a typing example, so it does not replace that visible label.

In `style.css`, `display: block` puts the label and input on separate lines. The input uses `width: 100%` and `box-sizing: border-box`, which keeps its padding and border within that width. Your bottom margin creates the gap before the button. After the edit, the button should move farther below the input while the field’s padding and border stay unchanged.

## Your Tasks

1. Set `input` to `margin-bottom: .75rem;`.

Use **Run** to inspect your change, then **Submit** to check it.
