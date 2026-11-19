---
title: Video captions and poster
slug: video-captions-poster
order: 3
language: html
summary: Add a poster, timed WebVTT captions, and an always-visible transcript link to a real video.
seo_title: Video captions and poster | HTML media
seo_description: Add a poster, timed WebVTT captions, and an always-visible transcript link to a real video.
seo_keywords:
- HTML video poster
- WebVTT captions
- track srclang label default
- video transcript
lesson_type: coding
runtime: srcdoc
validationRules: []
hints:
- Change only `data-poster` to `poster`; keep the supplied data URL.
- Put `kind="captions"`, `srclang="en"`, `label="English"`, and `default` on `<track>`.
- Use `<a href="#tone-transcript">Read the tone transcript</a>` outside `<video>`.
---

A silent starting state is useful, but visitors also need access to the soundtrack as text. A poster shows a still image before playback; captions provide timed text during playback. They solve different problems.

## Attach captions to a video

A `<track>` belongs inside the player after its sources. This filename example shows a different clip:

```html
<video src="pulse.mp4" controls poster="pulse-still.png">
  <track src="pulse-fr.vtt" kind="captions"
    srclang="fr" label="Français" default>
  Your browser does not support the video element.
</video>
<p><a href="#pulse-transcript">Read the sound transcript</a></p>
<section id="pulse-transcript">
  <h2>Sound transcript</h2>
  <p>One short tone, then silence. No speech.</p>
</section>
```

`poster` is an image URL on `<video>`, not on `<source>`. `kind="captions"` identifies timed text for speech and relevant sounds. `srclang` identifies the text's language; `label` gives the track a readable menu name. The boolean `default` attribute suggests which track to enable when user preferences do not choose another. Give at most one captions track the default choice.

![The video has a poster attribute, two alternative source children, and a captions track child.](video-resource-relationships.svg)

This is the completed structure of our supplied moving-square player, not literal code to paste. `poster` belongs to the video’s opening tag; the two sources offer the same recording in alternative formats, while the track supplies timed text. The starter’s temporary `data-poster` does not display the still image yet.

The file must contain actual timed text. For example, a WebVTT file for one short tone might contain:

```text
WEBVTT

00:00.000 --> 00:00.500
[Short tone]
```

The timestamps give the cue's start and end. Merely adding a track tag does not create captions. Our supplied English track describes the actual low tone, silence, higher tone, and silence in the four-second clip.

A transcript outside the player stays readable even when playback fails. A fallback sentence inside `<video>` does not serve that purpose. The supplied transcript describes the entire soundtrack; the separate paragraph describes the moving square.

## Your tasks

Edit `index.html`. The previous playback settings remain in place. The poster and WebVTT data URLs contain real files; keep their values unchanged. `data-poster` is temporary storage for the supplied image URL and does not display a poster until you rename it.

1. Rename the video's `data-poster` attribute to `poster`, keeping its entire value.
2. Add `kind="captions"` to the supplied `<track>`.
3. Give that track `srclang="en"` and `label="English"` so its language and menu entry are identified.
4. Add `default` to the track to suggest it as the initial captions choice.
5. Outside the video, add a link labeled `Read the tone transcript` with `href="#tone-transcript"` to the supplied section.

Run to see the poster, then press Play. Use the captions menu if your preferences leave captions off. Compare the changing text with the two tones; unmute when comfortable. The link's matching `href` and section `id` are checked, but fragment navigation inside this embedded preview may resolve against the surrounding course page. Test link navigation on your own hosted page too.

## Check your understanding

Would a poster or fallback sentence replace captions for someone who cannot hear the tones?

**Answer:** Neither provides timed text for the sound. Use the captions track and keep the transcript outside the player as a readable alternative.
