---
title: "Map messages and join with newlines"
slug: format-pickup-messages
order: 7
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Map request records to formatted messages and join them with newlines."
seo_title: "Map messages and join with newlines | Introduction to JavaScript"
seo_description: "Map request records to formatted messages and join them with newlines."
seo_keywords: "javascript, format a list of pickup messages, coding practice"
hints:
  - "Map each request to `formatPickup(request.name, request.item, request.quantity)`."
  - "Join with `\"\\n\"`, not a space or comma."
---

The previous lesson returned one message. A list formatter calls a message helper for each request and joins the results.

Each request has a `name`, an `item` description, and a numeric `quantity`. The starter supplies `formatPickup()` using the trim-and-interpolation pattern you just practiced. Its wording uses `Pickup:` rather than assuming a singular or plural verb. Leave that helper in place.

Use `requests.map(...)` to pass each record's fields to the helper. `join("\n")` puts a newline between adjacent messages, without adding one after the last message. Joining an empty array returns `""`. Do not change the records; formatting is a read-only operation.

```javascript run
const labels = ["Ari", "Bo"].map((name) => `For: ${name}`);
console.log(labels.join("\n"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Keep the two result types separate: `map` produces an array of messages, then `join` produces the single string your caller needs.

Joining the example's two labels prints:

```text
For: Ari
For: Bo
```

The first supplied request should become `Hi Sal, pickup: 4 rice bags.` The two requests produce two lines, while an empty request array produces an empty string, with no extra trailing newline.

## Your Tasks

1. Complete `buildPickupList(requests)` by mapping records through the supplied `formatPickup()` and joining with newlines. Return `""` for no requests and leave input records unchanged.
