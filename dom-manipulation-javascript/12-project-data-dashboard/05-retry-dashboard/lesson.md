---
title: "Retry Dashboard"
slug: retry-dashboard
order: 5
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Inspect request cancellation and retry behavior in a trail search dashboard.
seo_title: AbortController dashboard retry demo
seo_description: "Compare request numbers before rendering an asynchronously loaded result. Practice with native browser APIs and a focused coding task."
seo_keywords:
  - AbortController demo
  - stale response
  - retry UI
hints:
  - "Compare with `!==`. The local number identifies this operation; the shared counter identifies the latest one. A match allows rendering."
---

Cancellation is already wired here, as it was for the ferry lookup. Add a second safeguard based on request identity: only the newest request number may change the results. The starter is missing that success check; the error check is supplied.

A delayed dependency can still finish after cancellation. Instead of relying on a particular delay, compare the number captured by this operation with the latest shared number.

The demo uses cancellation and a request number. Cancellation asks the earlier request to stop. The number protects later work too: if an old operation finishes anyway, it must not render or report an error over the new one.

```javascript
controller?.abort();
controller = new AbortController();
const request = ++latestRequest;
const response = await dashboardFetch(requestURL(), {
  signal: controller.signal
});
if (!response.ok)
  throw new Error(`HTTP ${response.status}`);
const data = await response.json();
if (request !== latestRequest) return;
```

`++latestRequest` increases the shared counter and gives this call its own number. After JSON parsing, equality means no newer load has started. The `catch` block checks the number too, then ignores `AbortError`. A current network or HTTP failure still shows the error message and Retry.

![A late older request cannot replace the newest result](latest-request-guard.svg)

These are illustrative request numbers: request 2 finishes first. Request 1 must not replace it, even if cancellation was ignored by the dependency.

## Your Tasks

1. In `script.js`, replace TODO 1 with an early return when the local `request` number differs from `latestRequest`. Keep it after JSON parsing and before `render(data.items)`.


The normal fixture honors aborts, so rapid searches alone might not expose the missing guard. Submit also uses a controlled fixture that finishes old work anyway and releases the newer response first.

To try recovery, set `failNext: true` and Run again. Click Retry after the error: it should rerun the current query and hide the button while pending. All failures and delays are local fixture behavior, not measurements of a real service.

Your final exercise keeps the community-event data, helpers, and search from the previous stage. Add the guards without changing those completed parts.
