---
title: "Practice padding, borders, and margins"
slug: space-basil-seed-packet
order: 4
language: css
lesson_type: coding
runtime: srcdoc
summary: Use padding, a border, and a margin to turn a plain seed listing into a packet
  card.
seo_title: "Practice padding, borders, and margins | Introduction to CSS"
seo_description: Use padding, a border, and a margin to turn a plain seed listing
  into a packet card.
seo_keywords:
- CSS
- practice padding, borders, and margins
hints:
- Put each declaration inside the `.packet` rule.
- The margin belongs outside the border.
---

You have practiced the box layers separately. This basil listing already has a cream background and supplied width. Edit `.packet` in `style.css` to add its missing box-model layers.

Padding goes inside the border. Margin goes outside it. The supplied `border-box` setting keeps padding and border inside the declared width. Leave the HTML and page layout in place. Each marked `.packet` rule adds another declaration to the same card. You can keep those separate edit sites or combine their declarations into one rule.

## Your Tasks

1. Add `padding: 20px;` to `.packet`.
2. Add `border: 4px solid #3c6e47;` to `.packet`.
3. Add `margin: 24px 0;` to `.packet`.

## Check inside and outside

Run after the padding task and look for space between the text and the cream edge. The border task makes that edge green on every side. The margin task sets outer space above and below, with no horizontal margin. Submit after each change to check the layers separately.
