---
title: HTML audio basics
slug: audio
order: 4
language: html
summary: Build a playable HTML audio player with alternative source formats and a readable transcript link.
seo_title: HTML audio basics | HTML media
seo_description: Build a playable HTML audio player with alternative source formats and a readable transcript link.
seo_keywords:
- HTML audio
- audio controls
- audio mpeg ogg
- audio transcript
lesson_type: coding
runtime: srcdoc
validationRules: []
hints:
- Add `controls` to `<audio>`.
- The MP3 source uses `type="audio/mpeg"`; the Ogg source uses `type="audio/ogg"`.
- Place `<a href="#tone-transcript">Read the tone transcript</a>` after `</audio>`.
---

`<audio>` uses the same source pattern as video, without a picture. The supplied recording contains the same two generated tones as the video. A nearby transcript describes both sounds and the silences.

## Provide sources and a transcript

This filename example offers two encodings of a different recording:

```html
<audio controls>
  <source src="single-chime.mp3" type="audio/mpeg">
  <source src="single-chime.ogg" type="audio/ogg">
  Your browser does not support the audio element.
</audio>
<p><a href="#chime-transcript">Read the chime transcript</a></p>
<section id="chime-transcript">
  <h2>Chime transcript</h2>
  <p>One chime rings and fades. There is no speech.</p>
</section>
```

An MP3 source uses `audio/mpeg`, not `audio/mp3`. An Ogg source uses `audio/ogg`. These containers still need codecs the visitor's browser supports. `controls` supplies the listening interface.

For just one file, `<audio src="single-chime.mp3" controls></audio>` is enough. For alternatives, leave `src` off the player and put it on each nested source. Audio has no video `width`, `height`, or `poster` attributes; CSS is used to style its display when needed.

Keep the transcript outside the player so it remains available even when the audio fails. Text inside `<audio>` is fallback for browsers that do not support the element, not a reliable load-error message.

## Your tasks

The long `data:` URLs are supplied media, not code you need to type. Each contains the bytes of an original four-second recording packaged with this module. Keep those values unchanged and edit only the nearby tags or attributes. On a hosted website, a normal filename can replace each data URL. This preview uses embedded bytes because it does not publish the module's media files.

Edit `index.html`. The starter already supplies both source URLs and an accurate transcript.

1. Add `controls` to the supplied `<audio>`.
2. Give the first source `type="audio/mpeg"` for its MP3 recording.
3. Give the second source `type="audio/ogg"` for its Ogg recording.
4. Outside the player, add a link labeled `Read the tone transcript` with `href="#tone-transcript"` to reach the supplied transcript.

Run and press Play at a comfortable volume. You should hear a low tone, a pause, a higher tone, and another pause. Submit checks your edits. As with the video's transcript link, fragment navigation can behave differently inside the embedded course preview; the text itself remains visible below the player.

## Check your understanding

Why is the transcript outside `<audio>` rather than only in its fallback text?

**Answer:** Visitors can read it whether or not playback succeeds. Modern browsers support `<audio>` and do not show its fallback text simply because a source fails.
