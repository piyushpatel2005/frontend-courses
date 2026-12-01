---
title: "Return values from switch cases"
slug: power-loadout
order: 9
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Return a message for each exact entrance name with a default for other inputs."
seo_title: "JavaScript switch Cases with Return Values and a Default"
seo_description: "Practice exact string matching and default cases by returning entrance directions from a function."
seo_keywords: javascript, switch, default, return, string matching
hints:
  - "Each `case` ends with `return`, so it does not need `break`."
---

The previous exercise stopped a switch after assigning a direction. A function can return that direction directly. Complete `entranceMessage(entrance)` so another part of a program can ask for directions without duplicating the selection code.

```javascript run
function chooseRoute(direction) {
  switch (direction) {
    case "east":
      return "River path";
    default:
      return "Main path";
  }
}
console.log(chooseRoute("east"));
```

Run prints `River path`. Calling `chooseRoute("south")` instead would use `default` and return `Main path`.

Each name is an exact lowercase string. `"North"` is deliberately different from `"north"`. A returned message ends the function call; the supplied logs display it. Keep those jobs separate.

## Your Tasks

Replace each TODO in `script.js` with the requested case or fallback. Keep the supplied calls unchanged.

1. Add a `"north"` case returning `"Main entrance"`.
2. Add an `"east"` case returning `"Side entrance"`.
3. Add a `"west"` case returning `"Garden entrance"`.
4. Make the default return `"Ask at reception"` for any other input.

The checks cover each known entrance separately, then an unknown name and a case mismatch. Run after each change, then Submit. Output checks cannot prove the implementation uses a switch.
