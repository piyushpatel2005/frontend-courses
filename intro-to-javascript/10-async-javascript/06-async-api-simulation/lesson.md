---
title: 'Combine dependent and concurrent Promise results'
slug: async-api-simulation
order: 6
language: javascript
runtime: srcdoc
lesson_type: coding
hints:
  - 'Read `user.id` only after awaiting the user.'
  - 'Use `Promise.all` for posts and notifications, and put all loading inside `try`.'
summary: Combine offline user, post, and notification requests with Promise.all and a fallback.
seo_title: 'Combine dependent and concurrent Promise results | Introduction to JavaScript'
seo_description: Combine offline user, post, and notification requests with Promise.all and a fallback.
seo_keywords: javascript, async, api, simulation, asynchronous programming
---


Apply the rehearsal's dependency pattern to a user's activity summary. `fetchUser`, `fetchPosts`, and `fetchNotifications` are supplied local fixtures. Despite their names, they make no HTTP requests.

Wait for the user first, because both later calls need its ID. Posts and notifications do not depend on each other, so start both before waiting for their combined result. Count unread notifications with `filter(notification => !notification.read).length`.

Keep the supplied `globalThis` assignments. Call fixtures through `globalThis.fetchUser`, `globalThis.fetchPosts`, and `globalThis.fetchNotifications` so each check can provide different users and pending results. The report should call `globalThis.loadDashboard()` for the same reason.

This separate example waits for an ID before constructing the next two results:

```javascript
async function counts() {
  const group = await Promise.resolve({ id: 3 });
  const values = await Promise.all([
    Promise.resolve(group.id + 1),
    Promise.resolve(0),
  ]);
  return values;
}
counts().then((values) => console.log(values.join(",")));
```

```text
4,0
```

These immediately fulfilled values keep the example small; the exercise fixtures also test genuinely pending operations. To try it in the browser-preview editor, save your draft first. Reset restores the starter.

`fetchUser()` fulfills with an object containing `id` and `name`. The other fixtures fulfill with arrays. A notification's `read: true` means it has already been read; `false` means unread. These returned values, rather than function names or elapsed time, determine your report.

## Your Tasks

1. In async `loadDashboard()`, await `globalThis.fetchUser()` before starting any dependent lookup.
2. Use `Promise.all` to await posts and notifications together, passing the fetched user's ID to both fixture calls.
3. Return `{ userName, postCount, unreadCount }` using the user's name, all posts, and only unread notifications.
4. Wrap the loading work in `try`/`catch` so any rejected fixture returns `{ userName: "Unknown", postCount: 0, unreadCount: 0 }`.
5. Implement `reportDashboard()` to await `globalThis.loadDashboard()` and log its fields as `Alex | posts: 3 | unread: 2` for the supplied data.

Edit `script.js`, **Run**, then **Submit**. The startup call is already supplied. Until you write the reporter the Console stays quiet, but Submit checks each loading milestone. A caught startup error while you are partway through does not mean your earlier tasks failed.

The fallback deliberately discards partial results. The next pair changes that policy: one failed provider should not hide successful providers.

## Hints

- Store the awaited user before reading `user.id`. Tasks 2–4 build on that earlier work; the report is checked with a supplied dashboard independently.
- Unpack the `Promise.all` result as `[posts, notifications]` in the same order as its input calls.
- The `read` property is a boolean: `!notification.read` selects unread entries.
- Put the `try` around all three lookups so the fallback also handles a rejected user lookup.
