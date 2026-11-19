---
title: Scroll a table within its wrapper
slug: responsive-table
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Keep a wide data table reachable without making the whole page scroll sideways.
seo_title: Scroll a table within its wrapper | Introduction to CSS
seo_description: Keep a wide data table reachable without making the whole page scroll
  sideways.
seo_keywords:
- CSS
- scroll a table within its wrapper
hints:
- Edit the numbered `TODO` in `style.css`; keep the supplied setup.
---

A seed-library inventory has several columns. On a narrow phone, shrinking every column until its text is unreadable is less useful than letting the table scroll inside its own wrapper.

The HTML places `<table>` inside `.table-wrap`. In `style.css`, `table` fills its wrapper but stays at least 30rem wide. `.table-wrap { overflow-x: auto; }` gives it a horizontal scrollbar only when the table is wider than the available space. The heading and rest of the page do not have to scroll sideways.

The supplied wrapper also has `tabindex="0"`, which makes it reachable with Tab, and a region name describing the table. Its focus outline shows keyboard users which area will scroll. These HTML attributes are setup, not CSS tasks.

## Your Tasks

1. Set `.table-wrap` to `overflow-x: auto;`.

Use **Run** to inspect your change, then **Submit** to check it.
