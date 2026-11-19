---
title: "Accessible Disclosure"
slug: accessible-disclosure
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Keep a disclosure button and its panel in sync for sighted and assistive-technology users.
seo_title: Toggle an accessible disclosure | Beginner DOM Manipulation with JavaScript
seo_description: Learn to toggle a disclosure panel using hidden and aria-expanded, with a native button that works by mouse and keyboard.
seo_keywords:
- accessible disclosure JavaScript
- aria-expanded toggle
- hidden panel
hints:
- 'Read the old `aria-expanded` string, compare it with `"true"`, then use its opposite for the new attribute.'
- 'Set `directions.hidden` to the old open state: an open panel needs to become hidden.'
---

A transit help page keeps long directions tucked away until the visitor asks for them.

## Read the running example

This is practice with the disclosure state contract from the classes module, now without a styling class. The button must describe the panel it controls, so someone who cannot see the panel gets the same information.

A real `<button>` already supports keyboard activation. Its `aria-expanded` tells assistive technology whether the controlled content is open. Keep that attribute and the panel’s `hidden` property synchronized in the same click handler; `aria-controls` points to the panel ID. Toggling a visual class alone cannot convey state to screen readers.

The supplied callback is empty. Read the old expanded state before writing the new one: if the panel was open, `directions.hidden = isOpen` hides it. The new attribute must use `String(!isOpen)`. Unlike the earlier `classList.toggle` result, this `isOpen` describes the state before the change.

## Your Tasks

1. Complete the click callback in `script.js` to alternate the panel's visibility and the button's `aria-expanded` together on every activation.

Activate the Directions button with click or keyboard. The panel appears and disappears; inspect how `aria-expanded` changes from “false” to “true” alongside `hidden`. Both describe the same state.

Run after your edit and activate the button four times, then Submit. This task checks one coherent transition: visibility and its accessible announcement must agree in both directions.

Keep keyboard focus on the button when opening or closing this disclosure. These directions are plain text, so opening them does not add a new Tab stop. The next exercise contains links, which become reachable with Tab while its panel is open.
