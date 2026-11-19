---
title: Audio playback options
slug: audio-playback-options
order: 5
language: html
summary: Control audio loading and repetition, and remove an incorrect boolean autoplay attribute.
seo_title: Audio playback options | HTML media
seo_description: Control audio loading and repetition, and remove an incorrect boolean autoplay attribute.
seo_keywords:
- HTML audio preload
- audio loop
- boolean autoplay
- audio playback
lesson_type: coding
runtime: srcdoc
validationRules: []
hints:
- Remove the entire `autoplay="false"` attribute; do not replace it with `autoplay=""`.
- Add `preload="none"` and the boolean `loop` attribute to `<audio>`.
---

Audio shares `preload`, `loop`, `muted`, and `autoplay` with video. There is no visual cue when unexpected sound starts, so let visitors choose when to listen.

## Choose the starting behavior

This filename example requests basic metadata and provides controls without requesting autoplay:

```html
<audio src="notification.ogg" controls preload="metadata">
  Your browser does not support the audio element.
</audio>
```

Use `preload="none"` to ask the browser to wait, `metadata` for basic details, or `auto` to let it choose how much to load. These remain hints. Our data URLs are part of the HTML, so changing preload cannot remove their bytes from the initial page download.

`loop` repeats the recording after playback has begun. It does not start playback by itself. `muted` makes the initial playback silent; the listener can unmute with controls. This exercise leaves `muted` absent so the listener can hear the tones after pressing Play.

The starter deliberately contains `autoplay="false"`. That is not how you turn a boolean attribute off: its presence still requests autoplay. Remove the attribute entirely. Browsers often block audible autoplay, so silence on your device would not prove that the incorrect markup is safe. Autoplay policy is separate from the attribute's meaning.

## Your tasks

Edit the supplied `<audio>` opening tag in `index.html`. Keep its sources, controls, transcript, and long data URLs unchanged.

1. Remove `autoplay="false"` completely so the player does not request automatic playback.
2. Add `preload="none"` to request no media preloading before playback.
3. Add `loop` to repeat the recording once the listener starts it.

Run, press Play, listen beyond the four-second end, then pause. The browser may still inspect embedded media despite the preload hint. Submit checks your markup; it does not assume every browser makes the same loading decisions.

## Check your understanding

Will `loop` make this player start as soon as the page loads?

**Answer:** No. It repeats playback after playback starts. The completed player waits for the visitor rather than requesting autoplay.
