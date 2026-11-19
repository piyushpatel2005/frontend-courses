---
title: Build a shift card
slug: build-a-shift-card
order: 3
language: javascript
lesson_type: coding
runtime: esm
esm:
  entry: src/main.js
  html: index.html
  test_entry: src/main.test.js
summary: "Organize shift data and formatting across local modules."
seo_title: "Build a shift card | Introduction to JavaScript"
seo_description: "Organize shift data and formatting across local modules."
seo_keywords: [javascript project, file explorer, relative module paths]
hints:
  - "The import starts `import { shifts } from \"../data/shifts.js\";`."
  - "Return the supplied formatter result for `shifts[0]`."
---

Relative imports are resolved from the file containing the import. `./` starts in its current folder. Each `../` moves up one folder.

This package supplies shift records in `src/data/shifts.js` and a completed `formatShift(shift)` function in `src/format/shift.js`. A record has a `label`, a `location`, and a numeric `volunteers` count. The entry file already imports `firstShiftText()` from the formatter file and displays its result. That display is supplied browser wiring, not an assessed DOM operation.

From `src/format/shift.js`, `../data/shifts.js` goes up from `format` to `src`, then into `data`. By contrast, from `src/main.js`, the path would be `./data/shifts.js`. For another file in `src/format/`, this follows the same rule:

```javascript
import { settings } from "../data/settings.js";
```

Connect the real `shifts` import, then return the first record formatted by the supplied `formatShift()`. The formatter has no import of its own and works with any shift record; it is the new `firstShiftText()` helper that connects the modules. The starter supplies a complete nonempty record array so data editing is not part of this task. Run to replace the old two-part label with the location-bearing label.

## Your Tasks

1. In `src/format/shift.js`, import `shifts` from `../data/shifts.js`, then complete `firstShiftText()` to return `formatShift(shifts[0])`.
