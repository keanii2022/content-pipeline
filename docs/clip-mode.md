# Clip mode

Clip mode takes one long video (a URL or a file on my machine),
transcribes it, has a `highlight-finder` agent pick the best moments, and
cuts each one into a 9:16 clip with the original audio. Transcription
runs locally with Whisper: `.venv/bin/pip install -e ".[clip]"`.

```bash
.venv/bin/python -m pipeline.orchestrate.run_clip intake <url>
.venv/bin/python -m pipeline.orchestrate.run_clip intake-file <path> --own    # --own only for footage that's mine
.venv/bin/python -m pipeline.orchestrate.run_clip transcribe <source_id>
.venv/bin/python -m pipeline.orchestrate.run_clip find-highlights <source_id>
# run the highlight-finder agent on the prompt it prints, save its JSON list, then:
.venv/bin/python -m pipeline.orchestrate.run_clip record-highlights <source_id> <picks.json>
.venv/bin/python -m pipeline.orchestrate.run_clip cut <source_id> --only 1,3   # leave off --only to cut them all
.venv/bin/python -m pipeline.orchestrate.run_clip status <source_id>           # where a source stands and what's next
```

Captions are off unless I ask for them. `cut <source_id> --captions`
burns in word-by-word captions from the transcript: bold white text with
a dark outline, the word being spoken in yellow, in the lower third. It
needs Pillow (`.venv/bin/pip install -e ".[captions]"`) and uses the
bundled Montserrat font (SIL Open Font License, in `pipeline/clip/fonts/`).
My ffmpeg build has no subtitle or text filters, so each caption is drawn
as a transparent PNG and layered on with `overlay`, which any ffmpeg has.
A captioned and a plain cut of the same highlight can sit side by side in
the finished list, and a captioned clip publishes under exactly the same
rules as a plain one.

There are three caption looks, listed in `pipeline/clip/caption_styles.py`:
`bold-white-yellow-word` (the default above), `bold-white-purple-box` (the
spoken word sits on a purple box) and `clean-sentence-cyan-word` (smaller
sentence-case text, up to four words, spoken word in cyan). Pick one with
`cut <source_id> --captions --caption-style <name>`; the manifest records
which. Each look of a highlight counts as its own cut, so they can be
compared side by side. To compare without cutting,
`.venv/bin/python -m pipeline.clip.captions preview <source_id> <rank>`
draws every look over a real frame of that highlight and saves the stills
as `work/clip-<source_id>/caption-preview-<rank>-<style>.png`.
In the dashboard's Clip mode tab, the Captions box and style picker next
to Cut do the same; every cut of a highlight is listed with its look.

Clip mode accepts any video, so the allowlist isn't a gate here. Instead
every source records where it came from and a `rights_basis`: `allowlist`
(the channel is on the allowlist), `own` (my footage), or `unverified`
(nobody has checked that it can be reused). That label is copied into
every clip cut from it.

Clip mode stops at staged clips in the dashboard. Posting one is the same
manual step as in commentary mode, one clip at a time, with a title I
type: the dashboard's Publish button or `run_single publish`. The gate
first checks that the clip's recorded provenance is complete and still
matches its source record, then goes by its `rights_basis`:

- `allowlist` — the allowlist is checked again as it stands that day.
- `own` — goes through.
- `unverified` — refused unless I tick "I've confirmed I have the right
  to post this clip" (or pass `--acknowledge-unverified-rights`) for that
  upload. The acknowledgment and its time are written into the clip's
  manifest, and it has to be given again for every upload.

A clip with no recorded provenance, or one that hasn't passed the format
check, can't be published at all. If a source's `metadata.json` has been
deleted, its `allowlist` and `own` clips can't be published either, since
there's nothing left to back the label (the source video itself can go).
