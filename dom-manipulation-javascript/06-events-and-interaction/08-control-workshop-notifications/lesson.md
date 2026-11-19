---
title: "Control workshop notifications"
slug: control-workshop-notifications
order: 8
language: javascript
runtime: srcdoc
lesson_type: coding
summary: Set a one-time notice, disable an existing listener, and stop one child click from bubbling.
seo_title: "Control workshop notifications | JavaScript DOM"
seo_description: "Set a one-time notice, disable an existing listener, and stop one child click from bubbling."
seo_keywords:
- once listener patterns
- remove named listener
- bubbling propagation patterns
hints:
- 'Use the same `ringBell` function when adding and removing the Bell listener. Call `stopPropagation()` only on Private.'
---

The workshop has a welcome, a bell, and a panel with Standard and Private actions. Welcome and Bell review the listener lifetimes you just learned. The new behavior is stopping one child's click before it reaches an ancestor.

In the delegation lesson, a child's click bubbled to the list. Here Standard should similarly reach the controls panel, but Private should run only its own response. `event.stopPropagation()` stops that event from continuing to ancestors. It does not remove any listeners, stop other listeners on the same element, or cancel a browser default. `preventDefault()` cancels a default action but does not stop bubbling.

For a separate quiet button, the pattern would be:

```javascript
quiet.addEventListener("click", event => {
  event.stopPropagation();
  log.textContent += "Quiet ";
});
```

The button's own text update still runs, but an ancestor's click listener does not receive that click. A later click on another child can still bubble. Use this only when the ancestor should genuinely ignore that child; delegation relies on ordinary clicks reaching the parent.

The supplied `setupWorkshop(root)` selects controls within the workshop's `main` element. The call below it sets up the visible page once.

All your edits go inside that function in `script.js`. The counters, named `ringBell` handler, and child label updates are supplied. `root.querySelector` works like `document.querySelector`, but searches only inside `root`. Submit can call the same setup function on fresh controls, so each check starts with its own listeners and counters.

## Your Tasks

1. Register a Welcome click listener with `{ once: true }` that increments `welcomes` and displays `Welcomes: ` plus that count in `#welcome-count`.
2. Register the supplied `ringBell` as the Bell click listener.
3. Make a Mute click remove that same Bell listener.
4. Register a click listener on `#controls` that appends `Panel ` to the supplied `output` text. Standard's own label update is already supplied.
5. Add a Private click listener that calls `stopPropagation()`, without calling `preventDefault()`. Its label update is supplied too.

Run and try each control after its step. Standard should produce Actions: Standard Panel; Private should produce Actions: Private. Run again to reset the log and reattach listeners. Submit checks each task with fresh controls, rather than relying on clicks from a previous check. Task 3 depends on task 2: a Bell that never rang does not demonstrate successful listener removal. The Private check observes bubbling separately, so it does not require task 4 to be complete.
