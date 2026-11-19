---
title: Connect a label module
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
seo_title: "Connect a label module | Introduction to JavaScript"
seo_description: "Export a named label and import it into a browser entry file."
seo_keywords: [javascript modules, named exports, relative imports]
hints:
  - "Use `export const eventLabel = \"Garden meetup\";`."
  - "Use `import { eventLabel } from \"./labels.js\";`."
---

So far each exercise has kept its working JavaScript in one file. A module lets one file expose values for another file to use. The File Explorer shows the files; the preview starts with `src/main.js`.

`export const eventLabel = "..."` creates a named export. `import { eventLabel } from "./labels.js"` brings that name into the importing file. The braces list named exports; they are not object destructuring here. The imported name must match. `./labels.js` is relative to `src/main.js`, not to `index.html`; keep the `.js` extension.

For comparison, another pair of files could share a location:

```javascript
// places.js
export const place = "Library";
// main.js
import { place } from "./places.js";
console.log(place);
```

The starter already exports an empty placeholder so it can compile before you finish. Replace its value, then connect the import in the entry file. The supplied display function writes a string into the page; it is preview scaffolding, not a DOM task. DOM APIs are taught in the later course. Leave that function unchanged.

Run after each change. The first task checks the export independently; the displayed result in task 2 depends on task 1. Submit checks both. Output checks cannot prove the import technique: follow the requested module pattern rather than hardcoding its final text.

![Export, Import, Display](module-import-flow.svg)

The diagram shows the completed exercise connection. The relative path is resolved from `main.js`; displaying the label is supplied scaffolding.

## Your Tasks

1. In `src/labels.js`, replace the exported `eventLabel` placeholder with `"Garden meetup"`.
2. In `src/main.js`, import `eventLabel` from `./labels.js` and pass `Next: ${eventLabel}` as a template literal to the supplied `display()` function. This depends on task 1.
