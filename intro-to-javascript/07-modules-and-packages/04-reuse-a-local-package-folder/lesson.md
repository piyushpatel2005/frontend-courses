---
title: "Re-export a function through a local entry"
slug: reuse-a-local-package-folder
order: 4
language: javascript
lesson_type: coding
runtime: esm
esm:
  entry: src/main.js
  html: index.html
  test_entry: src/main.test.js
summary: "Expose a local module through an index file and distinguish it from npm installation."
seo_title: "JavaScript Re-exports Through a Local Package Entry File"
seo_description: "Expose a local module through an index file and distinguish it from npm installation."
seo_keywords: [javascript packages, package manifest, local re-exports]
hints:
  - "Write `export { formatShift } from \"../../format/shift.js\";`."
  - "Keep the `shifts` import and change only the formatter import path and display argument."
---

The shift formatter now lives in its own module. Another entry file can expose that function without copying its implementation. A **re-export** passes an existing export through a new module.

Use the pattern `export { name } from "relative/path.js";`. For example:

```javascript
// src/shared/index.js
export { formatDate } from "../format/date.js";
```

In this exercise, `src/packages/shift-labels/index.js` re-exports `formatShift` from `../../format/shift.js`. The two `..` segments move from `shift-labels` to `packages`, then to `src`. The main file can then import from `./packages/shift-labels/index.js`.

The name `index.js` is a convention for a public entry file. This preview's bundler can fill in some path defaults, but use the full relative filename for this exercise rather than relying on those conveniences. This is a local package-like folder; it does not download anything.

The read-only `package.json` is a manifest: a JSON file with project metadata such as a name and version. This browser preview does not run `npm install`, npm scripts, Node.js, or a terminal. Its manifest does not install dependencies.

The completed shift record and formatter are supplied from the previous lesson. Replace the index's temporary function with a re-export. Then use that entry path in `src/main.js` and add the `Shift: ` prefix. Leave the supplied display function unchanged. Task 2 depends on task 1. Tests check the re-exported function's identity and behavior; follow the requested main-file import rather than hardcoding the display.

After only the re-export edit, the page still shows `Garden meetup at Library — 2 volunteers`. The final entry should display `Shift: Garden meetup at Library — 2 volunteers`. You are connecting an existing function through another file, not writing another formatter.

A wrapper function that calls the original can produce the same text but is a different function value. The re-export check deliberately rejects that substitute: both import paths should provide the original function itself.

## Your Tasks

1. Replace the placeholder in `src/packages/shift-labels/index.js` with a named re-export of `formatShift` from `../../format/shift.js`.
2. In `src/main.js`, import `formatShift` from `./packages/shift-labels/index.js` and display `Shift: ${formatShift(shifts[0])}` as a template literal. This depends on task 1.
