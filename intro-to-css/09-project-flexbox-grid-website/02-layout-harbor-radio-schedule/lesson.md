---
title: Practice independent Flexbox and Grid containers
slug: layout-harbor-radio-schedule
order: 2
language: css
summary: Combine a Flexbox header and a three-column Grid schedule.
seo_title: Practice independent Flexbox and Grid containers | Introduction to CSS
seo_description: Combine a Flexbox header and a three-column Grid schedule.
seo_keywords:
- CSS
- practice independent flexbox and grid containers
lesson_type: coding
hints:
- The `.schedule-head` parent owns the title and button. Put its Flexbox declaration there.
- The separate `.show-grid` owns the show cards. Put the column definition on that parent.
runtime: srcdoc
---

Arrange the supplied heading and program cards using the two layout tools from the preceding lesson. This is a fresh lineup, not an extension of the previous workshop page.

The HTML supplies the title, placeholder button, and three shows. The CSS supplies colors, spacing, the header's alignment settings, and `display: grid` for the shows. The supplied wrapping rule lets long show names fit narrow equal tracks. Edit only `style.css`. Applying Flexbox to `.schedule-layout` instead would arrange the header and show list, not the title and button inside the header.

## Your Tasks

1. Add `display: flex` to `.schedule-head` to place the heading and button in a row.
2. Set `.show-grid` to three equal columns with `grid-template-columns: repeat(3, 1fr)`.

Run Preview after each change. After the first task, the header should be a row but the shows still stack. After the second, all three shows should share a row. Submit after each task to check the independent results. This project does not include the preceding module’s media query, so inspect the finished three-column layout at a roomy width. A later responsive project will adapt a fresh page to smaller viewports.
