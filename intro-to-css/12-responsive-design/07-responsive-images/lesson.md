---
title: Responsive Images
slug: responsive-images
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Scale a full image to fit its card while preserving its natural proportions.
seo_title: Responsive Images | Introduction to CSS
seo_description: Use max-width and automatic height to fit an image inside a responsive card without distortion.
seo_keywords:
- CSS
- responsive images
hints:
- 'The width cap is `max-width`; add `height: auto` at its marked site to override the fixed height and restore the image ratio.'
---

A flexible grid does not automatically resize an image with a large intrinsic width. This card supplies an 800-by-400 illustration. The circles make distortion easy to spot; both image files are embedded in the page, so the experiment does not depend on a remote photo.

`max-width: 100%` caps an image at its containing block’s width without making a smaller natural image grow unnecessarily. `height: auto` lets the browser calculate the height from its aspect ratio. Together, these rules preserve the full picture while allowing it to shrink. The HTML width and height attributes remain useful size/aspect-ratio hints; the CSS controls the final rendered size here.

The separate thumbnail is supplied as a comparison; cropping gets its own checkpoint next.

## Your Tasks

1. Set `.landscape` to `max-width: 100%` so it cannot extend beyond its card.
2. Set `.landscape` to `height: auto` so its two-to-one aspect ratio survives resizing.

Edit `style.css`, Run, and compare narrow and wide previews. After step 1 alone the full-width picture may look squashed because its fixed height is still present; step 2 restores its proportions. The thumbnail is intentionally cropped, not another example of showing the whole image. Submit checks each decision. HTML’s `srcset` and `picture` can select different resources, but that is a separate asset-delivery decision, not a replacement for CSS sizing.
