---
title: "Stopping a switch with break"
slug: power-selection
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Place `break;` after the matching assignment, before the next case."
summary: "Compare a matching venue entrance with the default switch path."
seo_title: "Switch a Venue Sign | Introduction to JavaScript"
seo_description: "Compare a matching venue entrance with the default switch path."
seo_keywords: javascript, switch, break, fall-through
---


The previous exercise returned directly from each case. A switch can also assign a value and let the rest of the script continue. Each case handles one exact value. `break` prevents the message from being overwritten by a later case.

```javascript run
const entrance = "west";
let direction;

switch (entrance) {
  case "west":
    direction = "Use the garden gate";
    break;
  case "east":
    direction = "Use the river gate";
    break;
  default:
    direction = "Ask at reception";
}

console.log(direction);
```

The first block matches west and stops at its `break`. The next block uses an unknown entrance. Predict its output before running it:

```javascript run
const entrance = "north";
let direction;
switch (entrance) {
  case "west":
    direction = "Use the garden gate";
    break;
  case "east":
    direction = "Use the river gate";
    break;
  default:
    direction = "Ask at reception";
}
console.log(direction);
```

## Your Task

The editor selects the east entrance. The matching case assigns the right message, but execution continues into `default` and overwrites it.

1. In `script.js`, replace TODO 1 with `break;` so the east case stops before `default`. Keep the other code unchanged. The log should print `Use the side entrance`.

Run to inspect the message, then Submit. The check verifies output, not the presence of `break`. The next exercise returns entrance messages from a function.
