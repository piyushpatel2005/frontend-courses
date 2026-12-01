---
title: "Validate a 24-hour time pattern"
slug: regex-validation
order: 13
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Use regex alternatives and character ranges to check a 24-hour time string."
seo_title: "Validate a 24-hour time pattern | Introduction to JavaScript"
seo_description: "Use regex alternatives and character ranges to check a 24-hour time string."
seo_keywords: "javascript, validate a time range, coding practice"
hints:
  - "Group hour alternatives as `([01]\\d|2[0-3])`."
  - "Minutes use `[0-5]\\d`; keep both anchors and omit `g`."
---

A pattern for any two digits on each side of a colon would accept `29:75`. Character ranges and alternatives can describe a narrower format.

Inside brackets, `[0-3]` allows one character from `0` through `3`. Parentheses group alternatives, and `|` means "or". Read `/^([01]\d|2[0-3]):[0-5]\d$/` in order:

- `([01]\d|2[0-3])` accepts hours `00`–`19` or `20`–`23`.
- `:` matches the colon itself.
- `[0-5]\d` accepts minutes `00`–`59`.
- `^` and `$` require the complete input, with no multiline flag.

This checks a five-character time string. It does not create a Date or choose a timezone. Do not trim or normalize here: extra whitespace should fail. The exercise adds boundary and repeated-call cases to the example.

```javascript run
const time = /^([01]\d|2[0-3]):[0-5]\d$/;
console.log(time.test("09:45"));
console.log(time.test("29:45"));
console.log(time.test("23:59"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Check both components independently: `23` is an allowed hour, but `60` is never an allowed minute. Correct punctuation alone does not make a time valid.

The example accepts the two valid times and rejects hour 29:

```text
true
false
true
```

The checks include both ends of the allowed range: `"00:00"` and `"23:59"` pass, while `"24:00"` and `"12:60"` fail. A one-digit hour such as `"9:05"` is outside this contract too.

## Your Tasks

1. Complete `validTimeSlot(value)` to accept exactly `00:00` through `23:59` in two-digit-hour and two-digit-minute form.
