---
title: Absolute positioning inside a card
slug: positioning
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Place a small label relative to its positioned containing block.
seo_title: Absolute positioning inside a card | Introduction to CSS
seo_description: Place a small label relative to its positioned containing block.
seo_keywords:
- CSS
- absolute positioning inside a card
hints:
- Edit the numbered `TODO` in `style.css`. Keep the supplied setup.
---

The supplied “Today” label belongs in the card's upper-right corner. Normal flow lays out block and inline boxes in document order. The default position is `static`: offsets such as `top` do not move that box. With relative positioning, offsets shift the painted box while its original space stays reserved. Absolute positioning lets this small label leave that flow and sit over the card instead.

`.map-card { position: relative; }` keeps the card in its normal place while making it a reference for its absolutely positioned child. `.pickup-pin { position: absolute; }` removes the pin's reserved space. The text no longer moves down to make room for it.

With the pin's zero margin here, `top: 12px` and `right: 12px` place its outer edges 12px from the card's inner border edges. They do not measure to the badge text, which has padding of its own. Here the card is the nearest positioned ancestor and supplies the pin's containing block. Without that reference, the pin could appear away from the card.

![A relative card supplies the reference for an absolute pin inset from its top and right inner border edges.](positioned-pickup-pin.svg)

Absolute positioning can overlap text because it reserves no space. The card's padding keeps the pin clear of the main heading here. Use it for a small corner label, not as a replacement for page-layout tools. The starter already supplies the relative card, absolute pin, and top offset. Only the right offset is missing. Add it in `style.css` to move Today into the upper-right corner.

## Your Tasks

1. Set `.pickup-pin` to `right: 12px;`.

Use **Run** to inspect your change, then **Submit** to check it.
