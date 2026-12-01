---
title: "Default parameters for omitted arguments"
slug: ticket-pricing-walkthrough
order: 7
language: javascript
runtime: pyodide
lesson_type: coding
hints:
  - "Put `tier = \"standard\"` in the parameter list."
summary: "At a neighborhood concert, most visitors buy standard tickets. A default parameter lets the caller omit that common choice."
seo_title: "JavaScript Default Parameters: Omitted, Undefined, and Null"
seo_description: "At a neighborhood concert, most visitors buy standard tickets. A default parameter lets the caller omit that common choice."
seo_keywords: [javascript, default parameter, missing argument, ticket label]
---


At a neighborhood concert, most visitors buy standard tickets. A default parameter lets the caller omit that common choice.

In `ticketLabel(name, tier = "standard")`, the default is used when the second argument is missing or `undefined`. Passing `"supporter"` supplies a different value; passing `null` would not activate the default.

```javascript run
function tierPrice(tier) {
  if (tier === "supporter") return 18;
  return 12;
}
function ticketLabel(name, tier = "standard") {
  const price = tierPrice(tier);
  return `${name}: ${tier} ($${price})`;
}
console.log(ticketLabel("Leena"));
console.log(ticketLabel("Omar", "supporter"));
console.log(ticketLabel("Leena", "standard"));
```

Run prints `Leena: standard ($12)`, `Omar: supporter ($18)`, then `Leena: standard ($12)`. The first and third lines match: omitting the tier and explicitly choosing standard have the same result. Follow the middle call through `tierPrice`: its returned 18 becomes `price`, which the label inserts into the string.

## Your Task

The editor supplies a simpler label formatter. Its body already returns both inputs.

1. Replace the TODO and function header so `tier` defaults to `"standard"` in `simpleLabel(name, tier)`. Keep the body and probes unchanged. The lines should show `Mira: standard`, `Omar: supporter`, `Nia: standard`, and `Ari: null`.

The third call passes `undefined`; the fourth deliberately passes `null`. Only missing or `undefined` arguments use a default parameter. Run, then Submit. Output checks cannot enforce parameter syntax. The next exercise applies defaults and helper composition to shipping fees.
