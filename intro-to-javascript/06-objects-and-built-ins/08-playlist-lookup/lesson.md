---
title: "Combine a Map lookup and a Set count"
slug: playlist-lookup
order: 8
language: javascript
runtime: pyodide
lesson_type: coding
summary: "Combine a duration Map and artist Set in a summary helper."
seo_title: "JavaScript Map and Set: Combine a Lookup with a Distinct Count"
seo_description: "Combine a duration Map and artist Set in a summary helper."
seo_keywords: "javascript, Map get, Set size, nullish fallback, lookup composition"
hints:
  - "Read `durations.get(title)` rather than a fixed title."
  - "The fallback `?? \"unknown\"` preserves zero."
---

The two collections answer different questions about a playlist: a Map reads the duration for a title, while a Set counts distinct artists. You have now practiced both separately.

In the exercise, Map keys are song-title strings and its values are numeric durations in seconds. The Set contains artist-name strings. Your helper formats those existing answers; it does not convert seconds or count duplicate names again.

The example reads from its parameters, so the same helper works for different playlists. The exercise adds a requested title parameter. Use `??` to display `"unknown"` when that key is absent. A duration of zero is present and must stay zero. The artist count is independent of the title lookup.

```javascript run
function readingSummary(durations, readers) {
  return `${durations.get("Poem")} | ${readers.size}`;
}
console.log(readingSummary(new Map([["Poem", 4]]), new Set(["Lee", "Lee"])));
```

The example prints `4 | 1`. The repeated reader counts once because the Set already removed the duplicate. Your helper receives collections ready to use; do not rebuild them or parse anything. Keep the three supplied playlist calls and compare their duration/count pairs after Run, then Submit. Output checks cannot establish which helper expressions you used.

The supplied line should be `Playlist: 203 | 2 / 0 | 1 / unknown | 0`. The three groups are separate calls: an ordinary duration, a present zero, and a missing title with no artists.

## Your Tasks

1. Complete `playlistSummary(durations, artists, title)` to return the requested duration (or `"unknown"`), `" | "`, and the number of distinct artists.
