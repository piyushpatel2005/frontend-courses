---
title: "Build a neighborhood task board"
slug: build-a-neighborhood-task-board
order: 6
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Build a neighborhood task board with safe additions and delegated removals.
seo_title: "Build a neighborhood task board | JavaScript DOM"
seo_description: "Build a neighborhood task board with safe additions and delegated removals."
seo_keywords:
- JavaScript task list project
- add remove DOM nodes
- delegated click patterns
hints:
- 'Return the new `li` from `createTask`; use `textContent` for the title and include it in the Remove button’s accessible name.'
- 'In the supplied delegated callback, `item` is already the clicked row; call `item.remove()`.'
- 'Use the supplied `title` for the removal message, then call `input.focus()`.'
---

Build a neighborhood task board that can change throughout the day. Reuse form validation, node creation, safe text insertion, and events from the earlier modules. The starter includes one task so you can test deletion before adding anything.

## Transfer the pattern

The repair-café demo had two event paths. Submission created a safe text row; a click bubbling to the list removed a row. Build those paths separately here. `closest("button")` also catches clicks on text wrapped in a child element, and `contains` checks that the button belongs to this list.

An attendance board can add a name without parsing typed markup:

```javascript
const attendees = document.querySelector("#attendees");
const person = document.querySelector("#person");
const row = document.createElement("li");
const name = document.createElement("span");
name.textContent = person.value.trim();
row.append(name);
attendees.append(row);
```

Your task board must also reject blank submissions, create a remove button for each new row, and delegate removal from the stable list. Do not attach a listener only to the starter button; newly created buttons would then do nothing.

Run the starter, then edit `script.js`. Run after each task to inspect the preview; Submit checks your changes in task order.

Repeated task titles are allowed; remove only the row whose button was activated. A spaces-only submission must leave the existing task intact. The supplied submit listener prevents navigation and keeps unfinished work from inserting a blank row. `createTask` only prepares a node; insertion is a separate task. The reference also resets the form after a successful addition.

## Your Tasks

1. Show feedback in `#task-status` for a blank or spaces-only submission, without adding a task. Navigation prevention is supplied.
2. Complete `createTask(title)` to return a detached `li` with a literal-text `span` and a named native Remove button.
3. On valid submission, append the row returned by `createTask(title)` to `#tasks`.
4. Complete the supplied delegated callback on `#tasks` by removing the clicked `item`, including when the click begins on a child inside its button.
5. Announce the removed task in `#task-status`.
6. After removal, focus `#task-name` so the keyboard user can continue.

Task 3 needs the prepared row from task 2. Tasks 5 and 6 need task 4 to remove the row they describe; neither needs the other. The supplied listener and target lookup already handle future rows, so do not add another listener for each row.

Add a task containing `<b>` characters, remove it, and then remove the original task. Add the same title twice and remove the second copy; only that row should disappear. You should see plain angle brackets rather than a bold element.
