---
title: "Test whole-string regular expressions"
slug: regular-expressions
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use a regular-expression literal and test to check an entire digit string."
seo_title: "Test whole-string regular expressions | Introduction to JavaScript"
seo_description: "Use a regular-expression literal and test to check an entire digit string."
seo_keywords: "javascript, test a text pattern, coding practice"
hints:
  - "Use `/^\\d{5}$/` without `g`."
  - "Return the result of `pattern.test(text)`."
---

A substring search asks whether fixed text occurs. A regular expression, or regex, describes a pattern. A regex literal goes between slashes, such as `/hello/`; the slashes are delimiters, not characters to match. `pattern.test(text)` returns a boolean.

A plain `/hello/` can match inside longer text. To constrain the whole input, `^` anchors the start and `$` anchors the end when no multiline `m` flag is used. `\d` matches one digit from 0 to 9, and `{3}` means exactly three occurrences of the preceding item. Thus `/^\d{3}$/` accepts exactly three digits and nothing else.

![Same Digits, Different Scope](regex-match-scope.svg)

With the same input `"x007"`, an unanchored three-digit pattern can find `"007"`. Adding both anchors rejects the extra `x`.

Patterns are case-sensitive by default. An optional `i` flag, as in `/hello/i`, ignores case. Do not add a global `g` flag to these repeated yes/no checks: global patterns remember a search position. The next lesson uses `g` for collecting matches instead.

The exercise takes strings and checks five digits. This is a format rule, not proof that a five-digit code exists in a real database.

```javascript run
console.log(/^\d{3}$/.test("007"));
console.log(/^\d{3}$/.test("x007"));
console.log(/hello/i.test("HELLO"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Choose the pattern from the format rule before checking examples. A substring of five digits is not enough when extra characters must make the input fail.

The whole-input and case-insensitive examples print:

```text
true
false
true
```

The exercise accepts `"00000"` as well as `"12345"`. It rejects `"a12345"` and `"12345\n"`; do not trim inputs or convert them to numbers before testing this exact format.

## Your Tasks

1. Complete `isFiveDigits(text)` to return whether the entire string contains exactly five digits from 0 through 9.
