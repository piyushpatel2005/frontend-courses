---
title: "Named exports and relative imports"
slug: connect-a-label-module
order: 1
language: javascript
lesson_type: coding
runtime: esm
esm:
  entry: src/main.js
  html: index.html
  test_entry: src/main.test.js
summary: "Export a named label and import it into a browser entry file."
seo_title: "JavaScript Named Exports and Relative Module Imports"
seo_description: "Export a named label and import it into a browser entry file."
seo_keywords: [javascript modules, named exports, relative imports]
hints:
  - "Use `export const eventLabel = \"Garden meetup\";`."
  - "Use `import { eventLabel } from \"./labels.js\";`."
---

So far each exercise has kept its working JavaScript in one file. A module lets one file expose values for another file to use. The File Explorer shows the files; the preview starts with `src/main.js`.

`export const eventLabel = "..."` creates a named export. `import { eventLabel } from "./labels.js"` brings that name into the importing file. The braces list named exports; they are not object destructuring here. The name inside these braces identifies the export you want. `./labels.js` is relative to `src/main.js`, not to `index.html`; keep the `.js` extension.

Each file has its own module scope. A declaration in `labels.js` does not automatically create a name in `main.js`; the export and import make the connection. Write static imports at the module's top level, not inside `display()` or another function.

For comparison, another pair of files could share a location. These snippets belong to two separate files; do not paste them together into one file.

```javascript
// places.js
export const place = "Library";
```

```javascript
// main.js
import { place } from "./places.js";
console.log(place);
```

In that two-file example, the importing file prints `Library`. For your tasks, keep the supplied `labels.js` and `main.js` files instead of creating these illustrative files.

Make the task edits through the File Explorer, then use the editor's Run button to refresh the page preview. The separate file snippets above explain the connection; they are not a single-file console program.

The starter already exports an empty placeholder so it can compile before you finish. Replace its value, then connect the import in the entry file. The supplied display function writes a string into the page; it is preview scaffolding, not a DOM task. DOM APIs are taught in the later course. Leave that function unchanged.

After task 1, the exported value is `Garden meetup`, but the entry still displays `Waiting for a label`. After task 2, the page should show `Next: Garden meetup`. The first edit changes a module value; the second makes the entry actually use it.

Run after each change. The first check reads the exported value; the second checks the displayed page text. Following the requested import pattern makes task 2 depend on task 1. Those values alone cannot prove which import the entry used, so do not substitute hardcoded display text for the module connection.

![Export, Import, Display](module-import-flow.svg)

The diagram shows the completed exercise connection. The relative path is resolved from `main.js`; displaying the label is supplied scaffolding.

## Your Tasks

1. In `src/labels.js`, replace the exported `eventLabel` placeholder with `"Garden meetup"`.
2. In `src/main.js`, import `eventLabel` from `./labels.js` and pass `Next: ${eventLabel}` as a template literal to the supplied `display()` function. This depends on task 1.
