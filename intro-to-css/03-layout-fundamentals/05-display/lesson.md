---
title: "Inline, block, and inline-block boxes"
slug: display
order: 5
language: css
runtime: srcdoc
lesson_type: coding
summary: Choose whether labels create inline-level or block-level boxes.
seo_title: "Inline, block, and inline-block boxes | Introduction to CSS"
seo_description: Choose whether labels create inline-level or block-level boxes.
seo_keywords:
- CSS
- inline, block, and inline-block boxes
hints:
- Edit the numbered `TODO` in `style.css`. Keep the supplied setup.
---

The supplied page compares compact labels with a full-width note. `display` controls the kind of box an element creates.

In normal flow, a `block` box starts a new line. With an automatic width, it normally uses the available horizontal space. An `inline` box sits in the text flow. For an inline text element such as a span, ordinary width and height declarations do not set its box size as they do for a block. `inline-block` keeps a single box in that flow while allowing block-like sizing. It can sit next to another label when there is room.

Your two `.tag` elements are paragraphs, so they begin as block boxes on separate lines. Set them to `inline-block` to let them sit beside each other when there is room. Their padding and colors are supplied. The `.swap-note` paragraph should stay on its own line, and the organizer helper is already hidden.

`display: none` on `.hidden-helper` removes its box entirely and hides it from assistive technology. This helper is nonessential. Never hide the only copy of instructions someone needs. In the next lesson, the labels and note are spans, so you will choose their box types yourself.

## Your Tasks

1. Set `.tag` to `display: inline-block;`.

Use **Run** to inspect your change, then **Submit** to check it.
