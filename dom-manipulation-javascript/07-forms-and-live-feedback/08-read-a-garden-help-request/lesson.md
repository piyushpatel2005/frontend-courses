---
title: "Read a garden help request"
slug: read-a-garden-help-request
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Read named checkboxes with FormData and safely render a fresh garden request summary.
seo_title: "Read a garden help request | JavaScript DOM"
seo_description: "Read named checkboxes with FormData and safely render a fresh garden request summary."
seo_keywords:
  - FormData getAll patterns
  - checkbox JavaScript form
  - textContent security
  - DOM form patterns
hints:
  - 'The supplied boxes share `name="help"`; use `data.getAll("help")` to read checked values.'
  - 'Read a new `FormData(form)` inside the submit handler, not once when the page loads.'
---

The garden preview asks for Watering, Compost, or neither. Both labeled checkboxes, the guest field, and a polite status region are supplied. Your work is JavaScript, not rebuilding those controls.

The supplied submit callback creates fresh FormData and a trimmed `guest` string on each submission. It also provides a `report` string and writes that string to `textContent`. Add the missing behavior in `script.js`. FormData uses the shared `help` name, so the result should follow the current controls rather than a hardcoded pair of labels.

## Your Tasks

1. Prevent default navigation for every form submission.
2. Read `data.getAll("help")` and set `report` to its values joined by `", "`, or `no help selected` when it is empty.
3. Prefix that report with the trimmed guest name so the result reads `NAME requested SELECTION.`. Keep the name as literal text.
4. Before building a report, reject a blank guest name: show `Enter your name to request help.` and return from the handler.

Run after each change, then Submit. Try each checkbox, both, and neither, resubmitting after every edit. A checked but disabled checkbox must be omitted. Try `<em>Jo</em>` as a fictional name, then spaces alone; the old report should become an error, not a request with an empty name.

Task 2 checks selection text and task 3 checks the name prefix and final period separately. Both are needed for the complete report; an unfinished selection can still have a correctly formatted prefix. The Show request button only updates this local preview. No help request is sent.
