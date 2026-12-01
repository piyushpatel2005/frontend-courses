---
title: "Combine Map counts and Set uniqueness"
slug: summarize-parcel-scans
order: 22
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Parse a JSON scan feed and report zone counts separately from unique tracking IDs."
seo_title: "JavaScript JSON Records: Combine Map Counts and Unique Set Values"
seo_description: "Parse a JSON scan feed and report zone counts separately from unique tracking IDs."
seo_keywords: "javascript, JSON.parse, Map counts, Set uniqueness, report composition"
hints:
  - "Use `JSON.parse(jsonText)` and loop over scans with `for...of`."
  - "Add `scan.tracking` to the Set."
  - "Parse once in `summarizeScans`, then pass that array to both collection helpers."
---

A parcel scanned twice contributes two scans to its zone but only one distinct tracking ID. Combine the previous counting pattern with Set uniqueness to keep these answers separate.

The feed is valid JSON containing an array of records. Each record has a `zone` string and a `tracking` string; both are ordinary labels. No network request or malformed-input handling is needed. The starter supplies `countByZone()` using the Map accumulation loop from the previous lesson.

First parse the text, then collect tracking IDs, then compose a report. The first two probes use independent inputs. The report task depends on both completed helpers. Use explicit property values such as `{ byZone: countByZone(scans) }`; the requested report also has a `uniqueTracking` property containing a Set.

The example shows that two duplicate scans still have one distinct ID. For an empty feed, return empty collections. After this module's quiz, the course introduces JavaScript modules before strings and regular expressions.

```javascript run
const scans = [
  { zone: "East", tracking: "P1" },
  { zone: "East", tracking: "P1" },
];
const ids = new Set();
for (const scan of scans) ids.add(scan.tracking);
console.log(scans.length, ids.size);
```

The example prints `2 1`: two events, one distinct ID. Leave `countByZone` and the supplied probes alone. Complete parsing and ID collection independently before connecting them in the report. Run after each helper, then Submit. Output checks verify the results, not whether you delegated through the requested helpers.

The `Parsed scans` fields should be `true|Dock|T1|0`. `Unique IDs` should show `true|2|true|true|true|0|true`, checking collection types, membership, empty input and source preservation. The report fields should be `true|2|1|true|2|true|true|0|0|true|true`: zone counts, a Set of two IDs, empty collections for an empty feed, then membership checks for `P1` and `P2`. Checking only the size could mistake two zone names for two tracking IDs. A repeated scan still counts as an event even when its ID is already in the Set.

## Your Tasks

1. Complete `parseScans(jsonText)` to return the array represented by the valid JSON feed.
2. Complete `uniqueIds(scans)` to return a new Set containing each tracking ID once, without changing the records.
3. Complete `summarizeScans(jsonText)` to use the helpers and return an object with `byZone` and `uniqueTracking` properties, including for `"[]"`. Use explicit key-value pairs. This task depends on tasks 1 and 2.
