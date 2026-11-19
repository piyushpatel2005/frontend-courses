---
title: HTML video basics
slug: video
order: 1
language: html
summary: Add native controls, display dimensions, and alternative formats to a playable HTML video.
seo_title: HTML video basics | HTML media
seo_description: Add native controls, display dimensions, and alternative formats to a playable HTML video.
seo_keywords:
- HTML video
- video controls
- video source type
- video dimensions
lesson_type: coding
runtime: srcdoc
validationRules: []
hints:
- Add `controls` to `<video>`, not `<source>`.
- Write numeric `width` and `height` attributes without `px`.
- Put `type="video/mp4"` and `type="video/webm"` on their respective `<source>` tags.
---

A `<video>` element plays a video file inside the page. The supplied clip shows a green square moving right and plays two generated tones. There are no people or spoken words in this recording.

## Connect a player to a file

For one file, put `src` directly on the player. This small filename example assumes the file is hosted beside the page:

```html
<video src="rotation.mp4" controls width="480" height="270">
  Your browser does not support the video element.
</video>
```

`controls` asks the browser for play, pause, seeking, and volume controls. The exact controls vary by browser. `width` and `height` reserve the display area in CSS pixels; these HTML attributes use numbers without `px`. They do not change the recording's resolution.

For alternative encodings of the same recording, leave `src` off `<video>` and nest `<source>` elements instead:

```html
<video controls>
  <source src="rotation.mp4" type="video/mp4">
  <source src="rotation.webm" type="video/webm">
</video>
```

`type` describes the format with a MIME type. The browser considers sources in order and can skip a format it cannot play. A `src` on the player takes precedence over this list. File extensions alone do not guarantee codec support.

The fallback sentence inside `<video>` is for browsers that do not support the element. It is not a load-error message in a modern browser. We will put readable alternatives outside the player in the captions lesson.

## Practice with real media

The long `data:` URLs are supplied media, not code you need to type. Each contains the bytes of an original four-second recording packaged with this module. Keep those values unchanged and edit only the nearby tags or attributes. On a hosted website, a normal filename can replace each data URL. This preview uses embedded bytes because it does not publish the module's media files.

The starter supplies the player and both sources. The first is MP4; the second is WebM. Their placement and embedded bytes are already correct.

## Your tasks

Edit `index.html` at the numbered comments.

1. Add `controls` to the supplied `<video>`.
2. Set the video's `width` to `320` and `height` to `180`.
3. Give the first `<source>` the MIME type `video/mp4`.
4. Give the second `<source>` the MIME type `video/webm`.

Run, press Play, and watch the square move. Start with a comfortable device volume. Submit checks your markup; pressing Play checks the media itself.

## Check your understanding

Why should this source-list player have no `src` attribute of its own?

**Answer:** A `src` on `<video>` takes precedence over the nested sources, so the alternatives would not be used.
