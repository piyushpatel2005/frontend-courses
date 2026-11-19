---
title: "Live Search And Empty State"
slug: live-search-and-empty-state
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Show and hide a route-search empty message as matches disappear and return.
seo_title: Trace live search and an empty state | DOM Manipulation with JavaScript
seo_description: Synchronize an empty-state message with the visible route count in a native JavaScript live search.
seo_keywords:
- JavaScript DOM manipulation
- live DOM search demo
- browser DOM project
hints:
- 'Set `noRoutes.hidden` to `shown !== 0` after the loop.'
---

A bicycle-route index already filters as someone types, without destroying any routes. Add an empty-state message so a search with no matches explains why the list looks blank.

## Follow the input

The `input` event fires on every edit. The handler trims and lowercases the query, compares it with each route’s `data-keywords`, then toggles `hidden`. Counting the visible routes gives the status message; zero also unhides the empty-state message. The CSS `[hidden]` rule ensures those cards stay out of the preview even though `.cards li` has display styling.

The filter and count are supplied. The only missing statement synchronizes `noRoutes` with the `shown` count. A zero count means the message should be visible, so its `hidden` value must be `false`. Any nonzero count should hide it again.

## Your Tasks

1. At the end of the input callback in `script.js`, set `noRoutes.hidden` so the empty message appears only when `shown` is zero.

Run and type `hill`, then an impossible route, then clear the search: all three original route nodes return and the empty message disappears. Change the query to uppercase to see why lowercasing both sides matters. Submit checks zero results and recovery. The next exercise applies the same idea to member names and skills, retaining the selection code from step one.

A blank or spaces-only query restores every route. The empty paragraph describes zero matches, not an empty source list: clearing the field is enough to recover the original routes.
