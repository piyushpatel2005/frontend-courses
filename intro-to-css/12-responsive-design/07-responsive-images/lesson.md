---
title: Responsive image proportions
slug: responsive-images
order: 7
language: css
runtime: srcdoc
lesson_type: coding
summary: Scale a full image to fit its card while preserving its natural proportions.
seo_title: Responsive image proportions | Introduction to CSS
seo_description: Use max-width and automatic height to fit an image inside a responsive card without distortion.
seo_keywords:
- CSS
- responsive image proportions
hints:
- "Use `max-width` to cap the full image and `height: auto` to preserve its natural ratio."
---

A flexible grid does not automatically resize an image with a large intrinsic width. This card supplies an 800-by-400 illustration. The circles make distortion easy to spot. Both image resources are embedded in the page, so this experiment does not depend on a remote photo.

`max-width: 100%` caps an image at its containing block’s width without making a smaller natural image grow unnecessarily. `height: auto` lets the browser calculate the height from its aspect ratio. Together, these rules preserve the full picture while allowing it to shrink. The HTML width and height attributes remain useful size/aspect-ratio hints. The CSS controls the final rendered size here.

The separate thumbnail is supplied as a comparison. Cropping gets its own checkpoint next.

## Your Tasks

1. Set `.landscape` to `max-width: 100%` so it cannot extend beyond its card.
2. Set `.landscape` to `height: auto` so its two-to-one aspect ratio survives resizing.


Run after each task at narrow and wide sizes. The width cap alone can leave the picture squashed because the fixed height remains. Automatic height should restore the full two-to-one picture. The separate square thumbnail remains cropped. Submit checks width containment and aspect ratio independently after the embedded image loads.


HTML’s `srcset` and `picture` can select different resources. That is a separate asset-delivery decision, not a replacement for CSS sizing.
