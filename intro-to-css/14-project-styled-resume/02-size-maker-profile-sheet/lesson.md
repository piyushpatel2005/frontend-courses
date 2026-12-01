---
title: Practice responsive width caps and fluid headings
slug: size-maker-profile-sheet
order: 2
language: css
summary: Finish a responsive profile sheet with a width cap and fluid heading size.
seo_title: Practice responsive width caps and fluid headings | Introduction to CSS
seo_description: Finish a responsive profile sheet with a width cap and fluid heading
  size.
seo_keywords:
- CSS
- practice responsive width caps and fluid headings
lesson_type: coding
runtime: srcdoc
hints:
- "Use `max-width` for the sheet and `clamp()` for the heading\u2019s minimum, preferred, and maximum sizes."
---

The profile placeholders for role, work, skills, and availability are already in the HTML. The supplied CSS gives the sheet its paper background, spacing, and section hierarchy. Finish the layout by limiting line length and making the name adapt to the screen. Edit only `style.css`.

The preceding profile lesson used a different width cap and heading range. Transfer those two techniques rather than copying its values.

## Your Tasks

1. Set `.maker-profile` to `max-width: 42rem` so the sheet remains readable on a wide display.
2. Set the `h1` `font-size` to `clamp(2.2rem, 8vw, 4.5rem)` so the name scales between its lower and upper limits.

Run and Submit after each task. At about 360px the sheet should fit the preview and the name should remain readable. At about 1000px the sheet should stop at its cap while the heading can continue following viewport width until its upper bound. Then check enlarged text and a long name. The work, skills and availability stay in one column. The supplied border-box sizing keeps padding inside the sheet’s width cap.

The work, skills, and availability should stay in a readable column while the name has room to grow. After the checks pass, try replacing the sample content with your own work. Keep the same selectors so the layout rules still apply. The supplied `overflow-wrap: anywhere` lets long names break without shrinking every reader’s text. Check enlarged text as well as narrow viewports.

You have now moved from HTML’s structure to CSS’s presentation: selectors, reusable values, readable spacing, layouts, and responsive behavior. The next course teaches JavaScript as a language before the vanilla-JavaScript DOM course adds programmed behavior. No framework is needed for either step.