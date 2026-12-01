---
title: "Name a value with const"
slug: your-first-code
order: 2
language: javascript
lesson_type: coding
runtime: pyodide
validationRules: []
hints:
  - 'Replace the empty string after `const firstMessage =` with `"Ada"`.'
  - 'Keep `console.log(firstMessage)` unchanged: it reads the named value.'
summary: "Give a string a name with const and print its value."
seo_title: "Name a JavaScript Value with const"
seo_description: "Declare a named string with const and learn the difference between printing a name and reading its value."
seo_keywords: javascript, const, variables, string values
---

You can print text directly. Giving that text a name lets you refer to it elsewhere without typing the message again.

`const` declares a **variable**, a name associated with a value. In the example below, the name is `label`. The `=` supplies its initial value, the string `"Opening hours"`. This is not a comparison asking whether the two sides are equal. JavaScript reaches this declaration first, then reads `label` in the next statement.

```javascript run
const label = "Opening hours";
console.log(label);
```

Run prints `Opening hours`. The declaration does not print anything on its own; the following `console.log` produces the output.

The name is not quoted when you read its value. `console.log(label)` prints the stored text; `console.log("label")` prints the word `label`. Try that change in the example, then restore it.

Next, change the value in the declaration to `"Closed today"`. Without changing the log, Run now prints `Closed today`.

Use names that describe their values. Names cannot contain spaces, so `firstMessage` joins two words with a capital letter at the start of the second word. JavaScript distinguishes uppercase and lowercase letters: `firstMessage` and `firstmessage` are different names.

A `const` declaration needs an initial value, and you cannot later assign a different value to that same name. You can still edit the source and Run again: each run starts a new program. You will learn how to update a value while a program runs in the variables module.

## Your task

The starter declares `firstMessage` and already prints it. Replace its empty string; leave the supplied print statement in place.

1. In `script.js`, set `firstMessage` to the string `"Ada"` so the supplied statement prints `Ada`.

Submit checks output, not which statements produced it. Practice the declaration rather than replacing the supplied print statement with a hardcoded answer.
