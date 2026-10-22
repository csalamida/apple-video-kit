# Changelog

Update an existing project with `npx github:csalamida/apple-video-kit update` (add `--dry-run` to preview).

## 0.9.0
Four new templates (27 in all), each with a library page, a face-safety footprint and a cue rule, so `npm run plan` suggests them from the transcript.
- `chart`: bar or line chart on glass that draws itself while every value counts up; one point in the accent. Cue: "went from X to Y", "grew from $8K to $24K" (two bars, time units converted to one scale).
- `doc-highlight`: an article on a light page or a social post on glass, with a highlighter sweep over the words in `*stars*` and a slow push-in. Cue: "according to", "a study found", "a client posted".
- `step-timeline`: numbered steps under the speaker, a blue line runs to each step as it lights up (`marks` = when each is said). Cue: "here's the process", "step by step".
- `end-screen`: the last 5-20 s, blurred background, title and 16:9 frames plus a subscribe circle where YouTube Studio's end-screen elements go. The plan starts it so it ends with the video. It mounts at z-index 105: above captions, the chapter pill and a camera window raised to the front, below transitions. The frames and subscribe circle sit high enough to clear the caption band.
- `tokens.css`: paper tokens (`--paper`, `--paper-text`, `--mark`, `--mark-on-glass`) for documents shown as proof.
- `plan`: "$8K" now keeps its K (the suffix test needed a word boundary that never exists between a digit and a letter; it affected `metric-counter` too).
- `step-timeline`: steps that have not lit up yet now pass WCAG AA (their small label was 2.5:1).
- `doc-highlight`: `height: 0` (default) fits the card to its text, up to 560 px; the bottom fade only appears when the text overflows.

**Every template is now checked.** 14 of the 27 templates were never mounted in a demo page, so `check:all` never ran lint, layout, motion or contrast on them.
- `npm run check:templates` (part of `check:all`): mounts every template no demo page uses, with its library defaults, on the talking-head demo, and runs the face-clear check and `hyperframes check --strict` while each one is settled. A new template is covered automatically.
- What it found, now fixed:
  - `place()` ignored `safe: true` for a centred card, so it sat on the head. A centred card that would cover the head now moves to the roomier side and narrows to fit (`before-after`, `keys`).
  - `media-panel`: new `safe` (default true). The strip stops short of the head, or uses the other edge when that has more room. Shared with the face check through `T.edgePanel`, so the check measures what renders.
  - `pointer`: the default target was the middle of the face; it is now beside the speaker (1460, 420).
  - iMessage: the sent-bubble blue is one step deeper (`#0a6fd6`, white text 5.0:1 instead of 4.0:1); timestamp, "Delivered" and the composer placeholder are lighter. Applies wherever the chat thread is used.
  - `notification-stack`: the app letter no longer sits under the corner badge.

## 0.8.1
Found by updating a real v0.5.0 project to 0.8.0.
- `update` now creates the short-form reel project when an older project does not have one. Before, it added the `short:check` command but not the project it checks, so `npm run check:all` crashed. A project that already has the folder is never touched.
- `check:privacy` no longer fails in an updated project: it compared the project's `.gitignore` to the kit's template, which never match once your own rules are added. The comparison now runs only in the kit source (and still fails on drift there).

## 0.8.2
Found by running the kit on a real 17 minute talk (CC BY, 2,371 words) instead of synthetic transcripts.
- `polish`: one word stretched over silence (the last word before applause lasted 6.08 s) made the cue chunker find no valid grouping, so **every cue became a single word**. Word durations are capped at 2.5 s before chunking, a lone word is always placeable, and the one-word fallback now prints a loud warning. The same talk now gives 353 caption cues and 692 kinetic cues (median 3 words, none over 3.1 s).
- `polish --punch auto|dense|strict`: 91% of cues carried a highlighted word because any content word of 4 or more letters scored. `auto` (default) keeps that dense behaviour for transcripts up to 3 minutes (reels) and highlights only numbers, glossary terms, glossary punch words and emphasis words beyond (3% of cues on the same talk).
- `npm run test:polish` (part of `check:all`): both bugs as a regression test; it fails on 0.8.1.

## 0.8.0
- `npm run sfx`: a sound-effects track synthesized from the page's cues (deterministic, no stock audio), panned to the side each block sits on.
- `npm run qa`: end-hold check. A reel that ends on a still for over 1.5 s warns; a landscape video warns past 20 s (a YouTube end screen needs at most 20 s).
- `npm run script`: each beat gets a job (hook, turn, proof, ask, explain); four explanation beats in a row, or no proof in a reel over 20 s, are flagged.
- `npm run taste`: the owner's rejections and insistences kept in `inputs/taste.md`; the skill reads it before planning.

## 0.7.0

**Long videos (10 to 30 minutes)**
- `keepClear` regions in `share.js`: parts of the screen cards must never cover. Cards move off them; the check fails a card that still covers one. A self-test (`npm run selftest`, part of `check:all`) proves the guard fails a bad case.
- `npm run chapters`: chapters from a transcript, YouTube timestamps, chapter-pill schedule, cold-open check, recap and pattern-interrupt slots.
- `npm run activity`: screen activity tracker with zoom and idle-stretch drafts.
- `npm run audio`: loudness to -14 LUFS, noise cleanup, music bed with ducking (verified by measuring the output).
- `render:long` scripts: segmented, resumable renders.
- `npm run cutout -- --ranges`: resumable cutouts for several stretches of a long video.
- `npm run stress`: a synthetic long-project generator that times every step with peak memory.
- `qa` samples at most about 3600 frames however long the video is.
- Playbook: `references/long-form.md`.

## 0.6.0

**Short-form reels (vertical 1080x1920)**
- New mode: `projects/short-form/` with `npm run short:dev | short:check | short:render`.
- Phone safe zones (top 230, bottom 430, right 150 px): every template lays itself out on the canvas and keeps text out of them. The canvas is one file, `components/canvas.js`; landscape is unchanged.
- `npm run reel`: captions must hold readable for 0.5 s after entrance and before exit, never overlap, stay above the bottom zone, and meet contrast (4.5:1 text, 3:1 highlight) on the pill you chose.
- `npm run check:glyphs`: renders every caption cue in headless Chrome at five moments, with and without clips, and fails if lettering is cut. Includes regression words with descenders.
- Captions: `mode: "cumulative"` builds each line word by word (words land on real times from `npm run polish --audio`); `entrance: "edge-fly"` flies words in from alternating sides. Text, highlight and pill colours, opacity and no-pill are all settings.
- `npm run script -- inputs/script.txt`: plan a reel before filming (length, hook inside 3 s, flat stretches, ending action, block ideas, teleprompter file, estimated SRT).
- Four new blocks (23 in total): `progress-bar`, `pointer` (arrow or ring), `sticker`, `media-panel`.
- `npm run face` writes `inputs/face-track.vertical.*` for portrait footage.
- Playbook: `.agents/skills/apple-video-editor/references/short-form.md`.

## 0.5.0
- `npm run polish`: clean up a CapCut transcript (names, punctuation, fillers, word timings, a cut list and a change report).
- `npm run grade`: colour grading with a skin-tone guard that rejects bad grades.
- `npm run qa`: frame-by-frame review of the encoded file, plus a QA page in the library.
- Cutout polish: light wrap, `--erase` for leftovers, `--scale` for speed.
- README rewritten in plain language.

## 0.4.x
- Foreground props (`npm run prop`) keep a microphone in front of the speaker; `npm run plate` removes the person from a generated room; the skill asks which background you want first.

## 0.3.x
- Speaker cutout mode: photoreal scene backgrounds that follow your camera angle, a title behind your head, `npm run backdrop` prompts.

## 0.2.x and earlier
- `npx` installer and updater, the Components and Animations library, screen-share and talking-head modes, face-safe placement, 19 templates, privacy check.
