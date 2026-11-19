# Media module verification handoff

Source root: `/home/hermes/workspace/frontend-courses/intro-to-html/09-media-embedding`.

Initial snapshot: `/home/hermes/.hermes/profiles/curriculum-dev/cache/scratch/media-module-snapshot-1794645939`.

Evidence root: `/home/hermes/.hermes/profiles/curriculum-dev/cache/scratch/media-verification`.

## Final inventory

- Six ordered lessons: five coding and one informational iframe lesson.
- Twenty tasks and twenty ordered tests; each coding lesson exposes only `index.html` through `files.yaml`.
- Thirteen hints with code backticked, six lesson-local reading checks, and ten module quiz questions. Local reading checks are not separate interactive quiz routes.
- Seven original asset files, including the PCM master, total 169,805 bytes. Twenty-four embedded data URLs across starters/references decode to byte-identical source files.
- Every lesson has a topic-specific title, slug, summary, SEO title, description, and keyword list. Public slugs `video`, `audio`, and `iframes` are preserved.

## Executed evidence

- `component-final2/verification.json`: actual frontend/backend loader parity and ten Chromium starter/reference executions through `HtmlLivePreview`, the actual builder, and the actual test harness. Starters fail every intended task; references pass every intended task. The grading iframe is 1 × 1 with the application's sandbox permissions.
- `prefix-receipts.json` and `prefixes/`: 25 exact cumulative vectors, including each zero-task starter and completed prefix. `recipes.json` records the edits. Prefixes reproduce the final solutions after removing TODO comments.
- `playback-receipts.json`: native Play clicks on all five final lesson previews and separate MP4, WebM, MP3, and Ogg format probes. Each advances `currentTime` and reports no media error. The video-options and audio-options previews naturally wrap from the end back to the start under `loop`.
- `captions-playing.png`: real rendered caption text over the decoded video. The track loads four cues in `showing` mode. Active cues at 0.5, 1.5, 2.5, and 3.5 seconds match low tone, silence, higher tone, silence.
- `ffprobe.json`: native stream/container inspection of all generated binary assets.
- `native-signal-verification.json`: the original WAV has 440 and 660 positive zero crossings in its two one-second tone segments and zero RMS in both silent segments. Decoded green-square bounds move from x=16–47 at 0 seconds to x=136–167 at 2.5 seconds.
- `embedded-byte-verification.json`: every embedded payload matches an asset SHA-256.
- `metadata-and-source-audit.json`: SEO fields, contiguous orders, preserved slugs, task/TODO/test counts, manifests, hints, quiz answer integrity, and source hashes.
- `final-source-hashes.json`: final module artifact hashes. The asset verifier also binds final live HTML/tests to the actual prefix and playback receipts.

## Limits and audit history

This is local browser/component verification, not a full application Run/Submit/Solution/Next/quiz walkthrough and not a hosted deployment. The parent owns that final application gate. No application or other module was edited, and no commit was made.

The preview does not publish MP4/WebM/MP3/Ogg/WAV/VTT source files; self-contained byte embeddings avoid that limit. Filename snippets are explicitly illustrative hosted-page examples. No autoplay guarantee, mobile presentation guarantee, bandwidth saving from embedded preload, or physical-speaker listening claim is made. Codec padding explains slightly longer WebM/Ogg reported durations.

Two initial native-click probes hit the video seek bar instead of Play and timed out without claiming successful playback. Screenshot inspection corrected the probe coordinates; final receipts come from the successful rerun, and historical JSONL attempts remain in scratch. The initial Python command lacked YAML; authoring used the installed system interpreter instead. No dependency was installed.

After the first component run, raw `details`/`summary` wrappers in local reading checks were replaced with plain Markdown answers because the application's renderer does not enable raw HTML. No learner HTML, test, task, or media changed in that prose-only adjustment. `component-final2` supersedes the earlier lesson-document hashes; prefix/playback inputs remain byte-identical and were independently rebound to the final sources.
