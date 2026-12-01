---
title: "Search a list and return a fallback"
slug: number-guess
order: 18
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Search guesses for a match and return a fallback only after the scan."
seo_title: "JavaScript Search Loops: Return a Match or a Fallback"
seo_description: "Search guesses for a match and return a fallback only after the scan."
seo_keywords: javascript, coding challenge, programming practice
hints:
  - Keep the no-match return after the entire loop, so later guesses get a turn.
---


The ticket-scan demo stopped at the first matching ID. Apply the same search to guesses in `findGuess(secret, guesses)`, returning a match message immediately. If the loop ends without a match, return `"No match"`. Keep all work in `script.js`; the supplied logs display the checkpoints.

## Worked example

A loop can return as soon as it finds the first matching item:

```javascript run
function firstEven(values) {
  for (const value of values) {
    if (value % 2 === 0) return value;
  }
  return null;
}
console.log(firstEven([3, 8, 10]));
```

The example prints `8`, the first even value. Its `return` ends the entire call, so 10 is never inspected.

The exercise's `findGuess` function has two inputs separated by a comma: one secret number and a list of guesses. On each pass, your loop variable `guess` holds one entry from that list. Compare it with `secret` using `===`.

Put the failure return after the loop, not in an `else` attached to the first comparison. A wrong first guess does not mean every later guess is wrong. A successful `return` exits the whole function, so it already stops the loop; no separate `break` is needed.

The first probe tries different secrets and match positions. The second checks both an unsuccessful scan and an empty list, where the loop never starts.

Edit `script.js`, Run to inspect the supplied probes, and Submit to check the tasks. Match and fallback outcomes are checked separately. The checks inspect output rather than your loop implementation.

## Your Tasks

1. Add a loop that returns `Correct: <number>` immediately when a guess matches the secret. The supplied `Matches` line should show `Correct: 2 | Correct: 7 | Correct: 4`.
2. Replace the fallback after the loop with `"No match"`. Both the missing and empty-list probes should return it.
