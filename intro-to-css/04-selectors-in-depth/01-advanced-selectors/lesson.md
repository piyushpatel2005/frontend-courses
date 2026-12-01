---
title: Descendant selectors
slug: advanced-selectors
order: 1
language: css
runtime: srcdoc
lesson_type: coding
summary: Select matching elements anywhere inside an ancestor.
seo_title: Descendant selectors | Introduction to CSS
seo_description: Select matching elements anywhere inside an ancestor.
seo_keywords:
- CSS
- descendant selectors
hints:
- The space in `.book-card p` reaches paragraphs nested inside the card.
---

You can now arrange boxes. Next, choose which elements inside a box receive a rule. The supplied book card has a heading, a summary tucked inside a wrapper, and a sample link. You can target each part without giving every element a new class.

## Follow the HTML relationships

A **child** sits one level inside its parent. A **descendant** can be several levels down. In `index.html`, the heading is a child of `.book-card`. The paragraph is inside `.summary`, so it is a descendant of the card but not its child.

![The card directly contains a heading and summary wrapper. The paragraph is inside the wrapper.](selector-relationships.svg)

The selector `.book-card p` uses a space to reach paragraphs anywhere inside the card. `.book-card > h2` uses `>` to reach only direct child headings. The element on the right is the one being styled. The descendant rule is already written at the TODO in `style.css`. Add its color declaration so the summary paragraph becomes pale blue. The heading and sample link should keep their supplied colors.

## Your Tasks

1. In `.book-card p`, set `color: #bfd0e5;`.

Use **Run** to inspect your change, then **Submit** to check it.
