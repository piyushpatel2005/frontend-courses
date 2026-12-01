---
title: "Stop a search at its first match"
slug: guessing-loop
order: 17
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Place `break;` inside the matching branch after saving the ticket."
summary: "Trace a ticket scan that stops when its target appears."
seo_title: "Stop a JavaScript Array Search Early with break"
seo_description: "Trace a ticket scan that stops when its target appears."
seo_keywords: javascript, break, search, array loop
---


Before searching a list of guesses, watch a desk scan ticket IDs. `break` stops when the target appears; entries after it are never inspected.

```javascript run
const targetTicket = 42;
const scannedTickets = [18, 42, 51];

for (const ticket of scannedTickets) {
  if (ticket === targetTicket) {
    console.log(`Found ticket: ${ticket}`);
    break;
  }
  console.log(`Not this one: ${ticket}`);
}
```

The first iteration compares 18 with 42, misses, and prints `Not this one: 18`. The second finds 42, prints the match, and exits the loop before its non-match log. The third entry, 51, is never visited.

`break` ends the loop rather than the whole script; a statement placed after the loop still runs.

The supplied exercise counter gives you evidence of that early stop. Finding the right value is not enough: a scan that keeps visiting the remaining entries does unnecessary work, even if its saved match stays correct.

## Your Task

The editor scans different tickets. Its supplied `visited` counter increases for every inspected entry, and `found` saves the match. Keep that setup unchanged.

The starter already saves the right ticket, but its `visited` count is 3. Your edit should preserve the match while reducing that count to 2. This is a control-flow repair, not a change to the ticket data.

1. Replace TODO 1 in `script.js` with a statement that stops the loop immediately after it finds the target. The logs after the loop should show `found: 35` and `visited: 2`.

Run to compare the visited count before and after your edit, then Submit. Output checks cannot prove a `break` performed the stop. In the next exercise, put a search in a function that returns a match or a fallback.
