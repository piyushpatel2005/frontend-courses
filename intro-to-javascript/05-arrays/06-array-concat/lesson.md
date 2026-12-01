---
title: Combine arrays without changing them
slug: array-concat
order: 6
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use concat to make one array from two lists while preserving both inputs."
seo_title: "Combine arrays with concat | Introduction to JavaScript"
seo_description: "Practice JavaScript Array.concat to combine lists in order without mutating either source, including empty lists."
seo_keywords: javascript, concat, combine arrays, nonmutating arrays
hints:
  - "Call `first.concat(second)` and return the resulting array."
  - "The first list's items must appear before the second list's items."
---

`slice` copies values from one list. `concat` creates a new array containing values from multiple lists, in order.

```javascript run
const morning = ["Harbor", "Museum"];
const afternoon = ["Library"];
const stops = morning.concat(afternoon);
console.log(stops.join(","));
console.log(morning.join(","));
console.log(afternoon.join(","));
```

The three output lines are `Harbor,Museum,Library`, `Harbor,Museum`, and `Library`. The first is the combined list; the next two show the unchanged inputs. `morning.concat(afternoon)` puts the morning items first; swapping the two lists changes the result's order.

An empty array contributes no items. Like `slice`, `concat` creates a new outer array, not independent copies of any nested values. The supplied probes check both inputs immediately after the call, then remove an item from the result and check the inputs again. Combining the lists must not change either source, and changing the result must not change them either.

## Your Tasks

1. Complete `combineLists(first, second)` in `script.js`. Return a new array containing the first list's items followed by the second list's items. Use `concat` and leave both inputs unchanged.

Keep the supplied probes. They include two populated lists, one empty input, and two empty inputs. `join` is supplied display formatting. Run to inspect the results, then Submit.
