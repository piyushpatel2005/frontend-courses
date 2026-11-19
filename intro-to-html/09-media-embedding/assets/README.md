# Original teaching media

These are original procedural assets generated for the HTML media lessons. No third-party photographs, music, speech, video, or recordings were used. The moving square is a generated shape, not a recording of a person or event.

## Files and content

- `moving-square.mp4`: 320 × 180 H.264 video, 12 frames per second, four seconds, with AAC audio. A 32-pixel green square moves right across a dark background.
- `moving-square.webm`: VP9/Opus alternative encoding of the same clip. Container/codec padding can make the reported duration slightly longer than four seconds.
- `tones.wav`: original mono PCM audio master at 16 kHz. From 0–1 seconds a 440 Hz sine tone plays; 1–2 seconds are silent; 2–3 seconds contain a 660 Hz sine tone; 3–4 seconds are silent. There is no speech.
- `tones.mp3` and `tones.ogg`: MP3 and Vorbis alternatives made from that audio master.
- `../03-video-captions-poster/moving-square-poster.png`: the video's first frame, stored beside the lesson that uses it.
- `moving-square-en.vtt`: four English sound-description cues matching the tone/silence intervals. It does not claim spoken dialogue.
- `media-manifest.json`: byte counts and SHA-256 hashes of the supplied assets.
- `generate.sh`: the complete source recipe for the image, video, and audio. The VTT is authored text and remains alongside the generated files.

## Reproduce

Run `bash generate.sh` from this directory with FFmpeg installed. The recipe uses the lavfi, libx264, libvpx-vp9, AAC, libopus, libmp3lame, libvorbis, and PNG components. It overwrites the generated media files. Encoder versions and container metadata can change the resulting bytes; reproducible content does not imply identical binary output across FFmpeg builds.

After regenerating assets, update the matching base64 data URLs in the lesson starters and solutions, regenerate the manifest, and rerun byte equality and playback checks. Do not silently replace a binary without updating its embedded copies. No learner is expected to write base64 or run FFmpeg.

## Preview packaging

The application publishes lesson images but does not publish these video/audio assets. The supplied learner HTML therefore contains byte-identical `data:` URLs for the relevant media, poster, and track. It has no runtime asset adapter, JavaScript shim, CDN request, or external hosting dependency. The video/audio and track source binaries remain here for inspection and use on ordinary hosted pages; the poster source is beside `../03-video-captions-poster/lesson.md`. Its embedded data URLs are unchanged.

`preload` is still meaningful markup to learn, but embedded bytes already arrive as part of the HTML. A preload hint cannot reduce that initial page size. Browser autoplay decisions and mobile fullscreen presentation remain outside an HTML attribute's guarantee.

## Verification

The source was checked with native FFprobe, decoded audio signal measurements, decoded video frames, and real Chromium using the application's actual preview builder and test harness. The handoff evidence directory is recorded in `verification.md`; it is local audit evidence, not a public download link. Playback evidence uses native Play clicks, advancing media time, decoded frames, real caption cues, and observed loop restarts. It does not claim a human listened to physical speakers.

## Technical references

- WHATWG media elements: https://html.spec.whatwg.org/multipage/media.html
- MDN autoplay guide: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay

The video relationship diagram and its editable companion are beside `../03-video-captions-poster/lesson.md`, which references the local SVG. Their reviewed artwork bytes are unchanged by relocation.
