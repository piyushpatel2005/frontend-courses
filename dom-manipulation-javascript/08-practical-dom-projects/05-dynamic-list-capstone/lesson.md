---
title: "Dynamic List Capstone"
slug: dynamic-list-capstone
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Create and remove list entries with safe text nodes and one delegated event listener.
seo_title: Create and remove items with one delegated listener | Beginner DOM Manipulation with JavaScript
seo_description: Learn to add DOM list items safely with textContent, then remove old and new items using event delegation on a stable list.
seo_keywords:
- JavaScript dynamic list
- event delegation remove button
- safe DOM text
hints:
- 'Assign the trimmed `name` to `label.textContent` before the supplied row is appended.'
---

A repair café tracks tools to bring. Visitors can add tools and remove either an original or newly added entry.

## Read the running example

This combines the earlier node-creation chapter with submit handling, accessible feedback, and event delegation. The parent list exists before any additions, so it is a dependable place for the click listener even when new buttons arrive later.

A form `submit` handler creates a new `<li>` with `document.createElement`. Put user-supplied text in `textContent`, never an HTML template, so characters such as `<` stay literal. One `click` listener on the stable parent list can handle Remove buttons on both original and future items: use `event.target.closest("button")`, confirm it belongs to this list, then remove its nearest list item.

Locate the form, status paragraph, and tools list in `index.html`. The form handles additions; the list handles removals. Both event paths are supplied so you can trace this combination of previously learned operations. The new row's label assignment is missing.

![Separate addition and delegated removal paths](delegated-list-event-flow.svg)

After the text assignment is complete, Submit appends the Soldering iron row. Removing it takes a separate, later click; addition does not trigger removal.

## Your Tasks

1. In the supplied submit callback in `script.js`, set the new `label` span's text to the trimmed `name` without interpreting it as HTML.

Add “Soldering iron”, remove it, and remove a starter entry. Type `<img src=x>` and check that those characters display literally instead of turning into an image. Trace why the listener belongs to the list instead of each new button.

Run after your edit and Submit. The next exercise leaves more of the same add/remove cycle for you to implement.

Duplicate tool names are allowed here: each submission is a separate row. After removal, the demo focuses the tool field so a keyboard user has a useful place to continue instead of focus disappearing with the deleted button.
