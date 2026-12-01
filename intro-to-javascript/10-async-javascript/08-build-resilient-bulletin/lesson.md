---
title: "Separate successful values and failed providers"
slug: build-resilient-bulletin
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Keep each rejected outcome index so you can read `names[index]`.'
  - 'Use `filter` and `map` to collect fulfilled values, or a loop that checks `item.status`.'
summary: Aggregate independent offline award feeds with Promise.allSettled despite
  partial failures.
seo_title: 'Separate successful values and failed providers | Introduction to JavaScript'
seo_description: Aggregate independent offline award feeds with Promise.allSettled
  despite partial failures.
seo_keywords:
- javascript
- exercise-settled-bulletin
- async programming
---


An awards bulletin combines independent providers. `getFeed(name)` is a supplied offline fixture that settles on a timer. It never contacts an endpoint. `stage`, `voting`, and `weather` succeed; `press` and unknown names reject.

Start the requests with `names.map(name => globalThis.getFeed(name))`. Pass that array of Promises straight to `Promise.allSettled`, then await its outcome array. Avoid awaiting each request inside a loop: that would prevent their waiting periods from overlapping.

When reading outcomes, index `i` still refers to `names[i]`, even when a later request finishes first. A fulfilled outcome supplies its headline through `value`; a rejected outcome tells you which input name to record. Empty input should return two empty arrays.

Filtering creates new array indexes. If you need the original provider name, preserve the outcome's original index before any filter changes those positions.

This separate example keeps the link between an outcome and its input name:

```javascript
async function failedNames() {
  const names = ["one", "two"];
  const outcomes = await Promise.allSettled([
    Promise.resolve("Ready"),
    Promise.reject(new Error("Offline")),
  ]);
  return names.filter((name, index) => outcomes[index].status === "rejected");
}
failedNames().then((names) => console.log(names.join(",")));
```

```text
two
```

To try it, save your draft and temporarily replace the browser-preview editor. Reset restores the starter and discards the experiment.

Preserve duplicates as well as order. Two requests for the same provider occupy two input positions; this helper collects outcomes, not a Set of unique names.

## Your Tasks

1. In async `compileFeeds(names)`, replace the `results` placeholder: start every fixture call together and await all outcomes with `Promise.allSettled`, including rejections.
2. Replace `headlines = undefined` with an array containing every fulfilled headline in input order.
3. Replace `failed = undefined` with an array containing every rejected provider name in input order.
4. Implement `reportFeeds()` to await `globalThis.compileFeeds(["stage", "press", "voting"])` and log the returned arrays as `Headlines: Stage ready, Votes counted | failed: press`.

Edit `script.js`, **Run** to inspect the Console, then **Submit**. The reporter's startup call and the report object are supplied. Task 1 can pass while the report's fields are unfinished. Tasks 2 and 3 need task 1's outcomes but do not require any log. The final check supplies its own report to test your formatting separately.

## Hints

Array callbacks can receive the original zero-based index as a second parameter: `(item, index) => ...`. Keep that index before filtering, because a filtered array has new positions.

- Use `filter` followed by `map` for the successful values.
- For failed names, retain the original outcome index. A `forEach` loop can append `names[index]` only for rejected outcomes. Alternatively, `flatMap` can return `[names[index]]` for a failure and `[]` for a success.
- Use `.join(", ")` to format each returned array.

This policy keeps partial successes but does not retry failures. The next pair adds a bounded retry loop for a single operation.
