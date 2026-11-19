---
title: "Report trail alert states"
slug: report-trail-alert-states
order: 4
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Give an alert viewer honest loading, empty, HTTP error, and network error feedback.
seo_title: "Report trail alert states | JavaScript DOM"
seo_description: Give an alert viewer honest loading, empty, HTTP error, and network error feedback.
seo_keywords: HTTP error, network error, loading state
hints:
  - "Set the status before any awaited work. The supplied loader controls that order."
  - "Loop over `alerts`, create an `li` for each object, and assign its `title` using `textContent`."
  - "Empty data is a success branch. Set its message without throwing."
  - "Test `!response.ok` and throw `new Error(...)`; allow successful responses to continue."
  - "Use `replaceChildren()` on `#alert-list` and write the failure message to `#alert-status`."
---

The trail board must distinguish no alerts from a failed lookup. Its selector chooses fixed local scenarios; these are not current trail conditions.

`loadAlerts()` already owns the request, JSON parsing, and `try/catch`. A thrown error skips the remaining `try` statements and reaches `catch`. The empty helper runs only after a successful empty array. Keep status messages separate from the loop that creates rows.

The supplied loader clears old alerts when a new check begins, so an earlier result cannot look current while this request is pending.

Edit `script.js`, Run to inspect the preview, then Submit to check your work. The HTML, styles, offline fixture, and event/request plumbing are supplied. Functions assigned to `window` can also be called independently by the checks.

## Your Tasks

1. Show `Checking alerts…` in `showAlertLoading()`.
2. Complete `renderAlerts(alerts)` by appending one text-only `li` per title; clearing the list is supplied.
3. Make `showEmptyAlerts()` announce `No alerts right now.`.
4. Make `checkAlertResponse(response)` throw an Error when `response.ok` is false, before the supplied loader reads JSON.
5. Make `showAlertFailure()` clear the list and announce `Could not load alerts.`. The supplied catch calls it for a rejected request or a thrown HTTP error.


The checks isolate these helpers so each task can earn its own result. The supplied loader connects them into one request lifecycle.

Try Alerts, Empty, HTTP error, and Network failure. A 503 Response is a delivered HTTP failure; a network rejection has no Response. Both end in the error state. The supplied loader announces `Alerts loaded.` after a nonempty success.
