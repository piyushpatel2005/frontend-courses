---
title: "Test a limited email-like pattern"
slug: email-shape
order: 12
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Read a negated character class before testing a deliberately limited email-like pattern."
seo_title: "Test a limited email-like pattern | Introduction to JavaScript"
seo_description: "Read a negated character class before testing a deliberately limited email-like pattern."
seo_keywords: "javascript, check a basic address shape, coding practice"
hints:
  - "Use the complete anchored pattern and call `.test(email)`."
  - "Keep the literal dot escaped as `\\.`."
---

A digit pattern chooses allowed characters. A negated character class excludes characters: `[^abc]` matches one character other than `a`, `b` or `c`. The `^` has this meaning inside the brackets; outside brackets at the start of a pattern, it anchors the input.

`\s` means one whitespace character. Therefore `[^\s@]+` means one or more characters that are neither whitespace nor `@`. An escaped dot `\.` matches a literal dot; an unescaped `.` has a broader matching role.

Read `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` in pieces: an initial nonempty group, one `@`, another nonempty group, a literal dot, then a final nonempty group. The anchors constrain the whole input. Do not add `g` to a reused yes/no pattern.

This intentionally basic pattern rejects some obviously malformed text. It is not a complete email standard and cannot establish that an address exists. It can still accept questionable domains. Use the exact limited contract here instead of describing it as full email validation.

```javascript run
const simple = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(simple.test("lee@example.test"));
console.log(simple.test("lee example.test"));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

Treat this helper's name as a local exercise label, not a security guarantee. A matching string still needs whatever existence or delivery checks a real application requires.

The example's two strings give:

```text
true
false
```

The supplied checks accept `"b@c.test"` but reject `"a b@c.test"`, duplicate `@` characters and a trailing newline. Return a boolean rather than the matched text.

## Your Tasks

1. Complete `isValidEmail(email)` to return the result of testing the supplied basic pattern `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
