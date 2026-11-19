---
title: "Summarize a playlist lookup"
slug: playlist-lookup
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Combine a duration Map and artist Set in a summary helper."
seo_title: "Summarize a playlist lookup | Introduction to JavaScript"
seo_description: "Combine a duration Map and artist Set in a summary helper."
seo_keywords: "javascript, summarize a playlist lookup, coding practice"
hints:
  - "Read `durations.get(title)` rather than a fixed title."
  - "The fallback `?? \"unknown\"` preserves zero."
---

The two collections answer different questions about a playlist: a Map reads the duration for a title, while a Set counts distinct artists. You have now practiced both separately.

The example reads from its parameters, so the same helper works for different playlists. The exercise adds a requested title parameter. Use `??` to display `"unknown"` when that key is absent. A duration of zero is present and must stay zero. The artist count is independent of the title lookup.

```javascript run
function readingSummary(durations, readers) {
  return `${durations.get("Poem")} | ${readers.size}`;
}
console.log(readingSummary(new Map([["Poem", 4]]), new Set(["Lee", "Lee"])));
```

Edit the numbered TODOs in `script.js`. The supplied probes call your code with several inputs; leave them in place. Run to inspect the results, then Submit. These output checks give behavioral feedback, but cannot prove which technique you used.

## Your Tasks

1. Complete `playlistSummary(durations, artists, title)` to return the requested duration (or `"unknown"`), `" | "`, and the number of distinct artists.
