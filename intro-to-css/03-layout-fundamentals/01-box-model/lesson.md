---
title: Padding inside the box
slug: box-model
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Use the box model to distinguish content, padding, border, and margin.
seo_title: Padding inside the box | Introduction to CSS
seo_description: Use the box model to distinguish content, padding, border, and margin.
seo_keywords:
- CSS
- padding inside the box
hints:
- '`padding` adds space inside the border. One value applies to all sides.'
---

The previous module styled a poster's surface. Now you will control the space around its content. The supplied seed-packet card has a green border and cream background, but its text sits too close to that border.

A box has a **content area**, where text and other content are laid out. **Padding** surrounds that area inside the border. The **border** marks the edge, and **margin** supplies space outside it. The background paints beneath content and padding, but not into the margin.

One padding value applies on all four sides. For example, `padding: 12px` leaves 12px between the content area and each inner border edge. Your task uses a larger value. The border and outer margin are already supplied, so leave them in place.

![Nested content, padding, border, and margin layers, with a border-box width example.](seed-packet-box-model.svg)

The supplied `*` selector matches every element. Its `box-sizing: border-box` makes the declared width include padding and border. Without it, the usual `content-box` width covers only content, so padding and border add to that width. Margin stays outside either width.

The space in `.packet h1` and `.packet p` selects headings and paragraphs inside the packet. Those supplied rules remove the heading's top margin and paragraph's bottom margin so you can see the packet padding clearly.

Here `.packet` uses `width: 100%` to fill its parent. On a wide preview the parent is capped at 420px, the width shown in the diagram. Narrower previews can make it smaller. Adding padding should move the text inward and make the card taller as needed, without widening the outer border. Margin gets its own checkpoint next.

## Your Tasks

1. Set `.packet` to `padding: 20px;` in `style.css`.

Use **Run** to inspect your change, then **Submit** to check it.
