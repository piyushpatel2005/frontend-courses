---
title: Crop a thumbnail with object-fit
slug: object-fit-cropping
order: 8
language: css
runtime: srcdoc
lesson_type: coding
summary: Fill a fixed square image box while preserving the artwork’s proportions.
seo_title: Crop a thumbnail with object-fit | Introduction to CSS
seo_description: Fill a fixed square image box while preserving the artwork’s proportions.
seo_keywords:
- CSS
- crop a thumbnail with object-fit
hints:
- "Put `object-fit` on `.thumbnail`. Its supplied width and height already define the square box."
---

Responsive image scaling preserves the full picture. A thumbnail can have a different requirement: fill a fixed square without stretching the artwork.

`object-fit: cover` preserves the image's proportions while filling its element box, cropping what does not fit. `contain` preserves the whole picture and may leave empty space. Neither property changes the element's box dimensions.

Your supplied artwork is twice as wide as it is tall, but the thumbnail box is square. Change only its fitting rule. The circle should remain circular rather than become an ellipse. Keep meaningful alternative text in HTML. CSS does not choose a new description after cropping.

## Your Tasks

1. In `style.css`, set `object-fit: cover;` in the `.thumbnail` rule.

Run to compare the stretched starter with the reference fit. The box should stay square while the blue circle stays circular and the extra rectangular background is cropped. `contain` would show the whole artwork with spare space instead. Submit checks the fitting rule.
