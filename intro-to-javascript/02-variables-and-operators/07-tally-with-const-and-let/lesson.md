---
title: "Apply compound assignments in sequence"
slug: tally-with-const-and-let
order: 7
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Each `+=` reads the tally left by the previous update."
  - "`tally -= 3` subtracts 3 from the current tally."
summary: "Trace a running tally as two additions and one correction change its value."
seo_title: "JavaScript Compound Assignment: Trace += and -= Updates"
seo_description: "Trace a running tally as two additions and one correction change its value."
seo_keywords: javascript const let, running tally, compound assignment
---


The volunteer desk awards a fixed number of points per completed shift. That rule does not change, but each volunteer's tally does. `const` names the fixed award; `let` names the changing tally.

```javascript run
const pointsPerShift = 6;
let tally = 10;
console.log("starting:", tally);
tally += pointsPerShift;
console.log("after shift:", tally);
tally += pointsPerShift;
console.log("after second shift:", tally);
```

Run prints `starting: 10`, `after shift: 16`, and `after second shift: 22` on separate lines. After each update, the next statement reads the new tally. The two additions build on each other; they do not each start from 10. `+=` changes the value read through `tally`, while `pointsPerShift` stays 6.

The second block starts a fresh example at 10 and repeats both additions before a correction. `tally -= 2` means `tally = tally - 2`:

```javascript run
const pointsPerShift = 6;
let tally = 10;
tally += pointsPerShift;
tally += pointsPerShift;
tally -= 2;
console.log("adjusted:", tally);
```

The second example prints `adjusted: 20`. Its subtraction reads the tally after both additions, not the initial tally.

In that second example, temporarily move `console.log("adjusted:", tally)` above `tally -= 2`. It now prints `22`. The correction still happens afterwards, but a log cannot report an update that has not happened yet. Restore the order when you finish experimenting.

Now edit `script.js` to apply the same pattern to a different volunteer, starting at 8 points. Run after each step and compare the Console lines. The next lesson uses the pattern to adjust a ticket price.

## Your Tasks

1. Replace TODO 1 with two `+=` updates that each add `pointsPerShift` to `tally`. The supplied log should show `after shifts: 20`.
2. Replace TODO 2 with a `-=` update that subtracts 3 points. The supplied log should show `corrected: 17`.

Keep the declarations and logs unchanged. The correction is checked against the tally after both additions, so task 2 depends on task 1. Output checks verify the result, not the update syntax.
