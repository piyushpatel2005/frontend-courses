---
title: Inline and block display
slug: display
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Choose whether labels create inline-level or block-level boxes.
seo_title: Inline and block display | Introduction to CSS
seo_description: Choose whether labels create inline-level or block-level boxes.
seo_keywords:
- CSS
- inline and block display
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

The supplied page compares compact labels with a full-width note. `display` controls the kind of box an element creates.

A normal `block` box starts a new line and uses the available width. An `inline` box sits in the text flow; ordinary width and height declarations do not size it like a block. `inline-block` keeps a single box in that flow while allowing block-like sizing. It can sit next to another label when there is room.

Your task makes the `.tag` paragraphs use `inline-block`; their padding and colors are supplied. `.swap-note` uses `block`, already a paragraph's default. In the exercise the note is a span, so it will need that rule to start a new line.

`display: none` on `.hidden-helper` removes its box entirely and hides it from assistive technology. This helper is nonessential; never hide the only copy of instructions someone needs.

## Your Tasks

1. Set `.tag` to `display: inline-block;`.

Use **Run** to inspect your change, then **Submit** to check it.
