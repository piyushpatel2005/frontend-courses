---
title: "Filter community members"
slug: filter-community-members
order: 4
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Filter the directory’s member cards as visitors type and report when no one
  matches.
seo_title: "Filter community members | JavaScript DOM"
seo_description: Add case-insensitive live search, a visible empty state, and an announced
  result count.
seo_keywords:
- JavaScript DOM manipulation
- community directory search task
- browser DOM project
hints:
- 'Replace the temporary `matches = false` with a comparison against both `card.dataset.name` and `card.dataset.skill`, then set `card.hidden = !matches`.'
- 'Use the supplied `visible` counter for the count and `empty.hidden = visible !== 0`.'
- 'Only clear selection when `card.hidden` and `card.classList.contains("selected")` are both true.'
---

The starter is the completed card-selection directory from step one, with a labelled search field and status elements added. Selection already works; focus on filtering rather than rewriting it. The preceding bicycle-route demo used different IDs and route data.

Keep every member card in the DOM. On each `input` event, compare a trimmed, case-insensitive query against both its name and skill. Toggle `hidden` on each card, update the live count, and show the empty-state paragraph only when none match. Clearing the field must restore all cards.

Recall the route-search demo: filtering changes visibility, not the underlying list. In a different recipe index, a normalized query could drive one card like this:

```javascript
const query = document.querySelector("#recipe-query")
  .value.trim().toLowerCase();
const recipe = document.querySelector("[data-dish]");
recipe.hidden = !recipe.dataset.dish
  .toLowerCase()
  .includes(query);
```

An empty string matches every dish. For the directory, repeat the comparison for every card and check both name and skill. The temporary `const matches = false` makes the unfinished starter safe but matches nothing. Replace that value and set the card's visibility for task 2; the supplied `if (matches)` counts the result. Tasks 3, 4, and 5 depend on this filtering work. They do not depend on one another.

Select Mina before searching for `bike`. Her details must return to the default prompt when her card becomes hidden. Clearing the search reveals Mina again but does not silently select her. Edit the supplied files, Run, then Submit.

![Filtering hides a selected card and clears its details](directory-filter-state.svg)

The figure shows completed filtering after selecting Mina and searching for `bike`. All three cards remain in the DOM, but only Omar is visible.

## Your Tasks

1. Make `#result-count` a polite live status with `role="status"` and `aria-live="polite"`.
2. Filter the three existing cards by name or skill on each input, ignoring case and surrounding spaces; clearing the query restores all three.
3. Update `#result-count` to report the visible number of members after a search.
4. Show `#empty-state` only when no cards match, and hide it again when results return.
5. If filtering hides the selected card, clear its selected state and restore the detail panel’s default text.

Try `BIKE`, then `zzz`, then clear. The next step starts from this solution, so your selected-card behavior remains intact.
