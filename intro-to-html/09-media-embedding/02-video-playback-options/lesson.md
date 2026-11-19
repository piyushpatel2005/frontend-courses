---
title: Video playback options
slug: video-playback-options
order: 2
language: html
summary: Choose preload, loop, muted, and inline playback options while understanding autoplay limits.
seo_title: Video playback options | HTML media
seo_description: Choose preload, loop, muted, and inline playback options while understanding autoplay limits.
seo_keywords:
- HTML video preload
- video loop muted
- playsinline
- autoplay policy
lesson_type: coding
runtime: srcdoc
validationRules: []
hints:
- Place `preload="metadata"` on `<video>`.
- Write `loop`, `muted`, and `playsinline` without `="false"`.
---

The video now plays on request. Its next few attributes control how it loads and behaves when someone starts it.

## Loading and repeating

`preload` is a hint, not a command:

| Value | Request |
| --- | --- |
| `none` | Avoid preloading media before playback |
| `metadata` | Fetch basic information such as duration and dimensions |
| `auto` | Let the browser decide how much to preload, possibly the whole file |

A browser can ignore the hint. With our embedded data URLs, the media bytes are already in the HTML, so `preload="none"` would not reduce the page's download size.

This filename example is for a separately hosted clip:

```html
<video src="spin.webm" controls preload="auto" loop muted playsinline>
  Your browser does not support the video element.
</video>
```

`loop` restarts playback when the clip ends. `muted` makes the initial playback silent; visitors can still unmute with the controls. `playsinline` requests playback within the page rather than a dedicated fullscreen presentation, particularly on mobile devices. The browser still decides the presentation.

## Boolean attributes and autoplay

`controls`, `loop`, `muted`, `playsinline`, and `autoplay` are boolean attributes. Presence enables them; absence disables them. Writing `loop="false"` still enables looping. Remove the attribute to turn it off.

`autoplay` requests playback without a visitor pressing Play. Audible autoplay is often blocked. Muting may make autoplay eligible, but browser settings, permissions, and embedding policy still matter. Neither `autoplay` nor `autoplay muted` guarantees playback. Keep controls available and prefer letting visitors start media themselves. This exercise deliberately leaves `autoplay` absent.

## Your tasks

The starter retains the completed player and its supplied media. Keep the long data URLs unchanged. All four edits belong on the opening `<video>` tag in `index.html`.

1. Set `preload="metadata"` to request basic media information.
2. Add `loop` so the video repeats after it finishes.
3. Add `muted` so it starts silently.
4. Add `playsinline` to request inline playback.

Run and press Play. Watch past the four-second end to see a repeat, then pause. Try unmuting if you want to hear the two tones. Submit checks the attributes, not a browser's autoplay or fullscreen policy.

## Check your understanding

Does `autoplay="false"` turn off automatic playback?

**Answer:** No. The attribute is still present. Remove `autoplay` entirely; its presence requests autoplay, even though the browser may refuse that request.
