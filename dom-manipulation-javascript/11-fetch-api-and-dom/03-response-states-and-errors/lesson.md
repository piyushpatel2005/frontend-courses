---
title: "Response States And Errors"
slug: response-states-and-errors
order: 3
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Distinguish HTTP failures, network rejections, and empty data in a browser interface.
seo_title: 'Fetch response.ok, loading and error states | Beginner'
seo_description: Distinguish HTTP failures, network rejections, and empty data in a browser interface.
seo_keywords: response.ok, fetch error handling, empty state
hints:
  - "Negate `response.ok` in an `if` condition. `throw new Error(...)` transfers control to the supplied `catch`."
---

A library lookup needs more than a list. People should be able to tell whether it is still working, found nothing, or failed. Run this example and try each scenario in the selector. They are fixed offline cases, not the status of a real library.

## A delivered error is still a response

HTTP 503 means the server replied with a failure status. Fetch still fulfills with a Response. `response.ok` is true for success statuses from 200 through 299; check it before parsing JSON, because an error body may not have the shape you expect.

A network failure instead rejects the Promise. In an async function, that rejection throws at the `await`. A `try` block contains the work that may fail; `catch (error)` runs if a statement throws. You can use `throw new Error(...)` to send a non-OK HTTP response down that same error path.

```javascript
try {
  const response = await mockFetch("/api/record");
  if (!response.ok)
    throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  message.textContent =
    data.length ? "Ready." : "No records found.";
} catch (error) {
  message.textContent = `Could not load: ${error.message}`;
}
```

An empty array is a successful answer. It needs a different message from a failed request. The demo clears old rows as a new lookup starts, so an earlier result cannot look current while the next response is pending.

![Three alternative outcomes of one lookup](request-state-transitions.svg)

Only one outcome applies to a lookup. A later click starts Loading again and clears the previous rows.

The request, loading message, renderer and `catch` are supplied. The missing decision belongs between receiving the response and reading its body.

## Your Tasks

1. In `script.js`, replace TODO 1 with a check of `response.ok`. When it is false, throw an `Error` whose message is `HTTP ` followed by `response.status`. Do not parse an unsuccessful body.


Choose Records and click Check records; you should get one title. Empty should clear it without reporting failure. Before your edit, HTTP error reaches the JSON parser; afterward, it reports `HTTP 503`. Network failure already reaches `catch` because the fixture rejects. The fixture's timer is only a teaching delay, not an assertion about network speed. Checks hold a Promise pending and release it explicitly.

The supplied route includes `?mode=...`, a query parameter selecting a fixture scenario. `encodeURIComponent(mode)` encodes a value for that URL. You do not edit this routing; a later lesson introduces query construction with `URLSearchParams`.

The fixture uses `new URL(url, "https://preview.invalid")` only to parse a relative route. It never contacts that domain. A fixed base also works when the preview document's own address is `about:srcdoc`.
