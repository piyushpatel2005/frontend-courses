---
title: "Load Dashboard"
slug: load-dashboard
order: 1
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Inspect a trail dashboard that renders mock API data with loading, empty, and failure states.
seo_title: Trail dashboard API fixture demo
seo_description: "Read an items array from a JSON response object and pass it to a safe renderer. Practice with native browser APIs and a focused coding task."
seo_keywords:
  - offline API fixture
  - DOM loading state
  - response.ok
hints:
  - "`data` is the parsed object; its `items` property is the array the renderer expects. Do not pass the whole object or stringify it."
---

The Fetch lessons returned a single object or a bare array. This dashboard receives an object with an `items` array inside it. Connect that array to the supplied renderer. The fixture contains trail examples, not live conditions; the following exercises use a separate community events dataset.

Each item has a display `title`, a display `venue`, and a `category` string. The renderer uses the first two fields. The starter currently passes an empty array, so Run ends at `No matching entries.` even though the response contains three items.

Follow `loadEntries()` in `script.js`: it waits for `dashboardFetch`, checks `response.ok`, reads JSON, then passes `data.items` to `render`. The response body is an object containing an array, not a bare array. `render` clears earlier rows before inserting the new ones.

```javascript
const response = await dashboardFetch(API_URL);
if (!response.ok)
  throw new Error(`HTTP ${response.status}`);
const data = await response.json();
render(data.items);
```

`dashboardFetch` is an offline fetch-shaped function returning real Response objects. Its fixture snapshots the items when a request starts. The expression `items.map(item => ({ ...item }))` copies each item into a fresh object, so changing the fixture later does not change that request's captured data. You can read this as setup rather than code to reproduce.

## Your Tasks

1. In `script.js`, replace TODO 1 and `render([])` with a call that passes `data.items` to the supplied `render` function.


After the edit, Run should show three rows, including the literal `<em>Ridge trail</em>` title. Then try `failNext: true` and Run again. The first request should fail and reveal Retry; clicking Retry should recover because the mock resets that flag after reading it. Next, temporarily replace the fixture's items array with `[]`; the page should announce No matching entries. Restore the three trails afterwards.

Loading clears stale rows and hides Retry. A failure reveals Retry; success shows a count or an empty message. The next exercise separates those changes into small helpers so you can check each one before assembling the page.

No live endpoint is involved here. To deploy against a real service, replace the fetch-shaped call with `fetch` and check the service's response shape. A cross-origin service must also allow the page through CORS.
