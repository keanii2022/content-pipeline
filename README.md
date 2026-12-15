# content-pipeline

[![tests](https://github.com/keanii2022/content-pipeline/actions/workflows/tests.yml/badge.svg)](https://github.com/keanii2022/content-pipeline/actions/workflows/tests.yml)

## What it does

It turns a clip whose reuse I've verified is permitted into a finished
short-form video with AI-written commentary and an AI voiceover. AI does
the research and drafting, plain code does the video work, and a person
makes every decision about what gets published.

## How it works

Three AI agents, each with one narrow job (defined in `.claude/agents/`):

| Agent | Job | What it can't do |
| --- | --- | --- |
| `script-writer` | Researches the clip and drafts a 50–80 word commentary script | Pick the clip, fetch media, or call its own script final |
| `content-reviewer` | Checks the draft for tone, framing, and length, then approves it or flags it for a human | Edit anything |
| `code-reviewer` | Reviews code changes to this repo before I approve them | Change code (read-only) |

Finding candidate clips uses a fourth, general-purpose `researcher`
agent. It isn't in this repo (it lives in my own `~/.claude/agents/`),
so a fresh clone needs its own read-only research agent for that step.

After the script is approved, plain code (no AI) downloads the clip,
makes the voiceover, stitches the video together in 9:16, and checks it
against TikTok/Reels/Shorts specs.

**Where a human approves:**

1. **Which creators are allowed.** Only creators on a hand-kept allowlist
   (`data/permissions/allowlist.yaml`) can be sourced. Each entry has
   evidence of why reuse is allowed (right now: NASA, whose media is
   public domain). Every job records which permission it relied on.
2. **Which clip.** The research pass suggests clips; a person picks one.
3. **Flagged scripts.** If `content-reviewer` flags a script, a person
   looks at it before `auto-finish` runs. That's a working rule, not a
   check in the code: `auto-finish` doesn't read the reviewer's verdict.
4. **What's worth posting.** Finished videos land in a local review
   dashboard showing the source, permission record, and format check.
   A person decides.
5. **Publishing.** Manual everywhere. The one exception is YouTube, and
   that still needs a person to click Publish and type the title for
   every video. Publishing is never chained to the pipeline finishing.

## How I know it works

The release gates and the word-count rule have tests that run on every
push (badge above). They run offline: the network is blocked and the
YouTube login is faked, so they can't post anything. Real output:

```
test_publish_refuses_job_missing_permission_provenance PASSED
test_publish_refuses_job_without_passed_format_check[format-check-never-ran] PASSED
test_publish_refuses_job_without_passed_format_check[format-check-failed] PASSED
test_publish_lets_an_eligible_job_through_to_login PASSED
test_content_reviewer_word_limit_matches_code PASSED
test_word_count_accepts_scripts_at_its_limits[50] PASSED
test_word_count_accepts_scripts_at_its_limits[80] PASSED
test_word_count_rejects_scripts_just_outside_its_limits[49] PASSED
test_word_count_rejects_scripts_just_outside_its_limits[81] PASSED
9 passed
```

I also checked that the tests catch real breakage. I broke the code on
purpose in a scratch copy: I removed the permission check, loosened the
format check, and moved the word limits. Each change made a test fail.

## A bug I found, and what it changed

The writer agent and the code both used 50–80 words for a script. The
reviewer agent's instructions said "roughly 75–200 words". The code
rejects anything outside 50–80 before the reviewer sees it, so the
reviewer was judging every valid script by the wrong rule. An agent using
the wrong rule doesn't throw an error, so nothing flagged it. I caught it
by reading the instructions next to the code. I fixed the instructions to
match the code. Then I added
`test_content_reviewer_word_limit_matches_code`, which reads the agent's
instructions and fails if their word range ever drifts from the limit
the code enforces. What I took from it: an agent's prompt is part of the
system, so it gets tested like code.

## How to run it

Needs Python 3.9+, Node 18+, and `ffmpeg` and `yt-dlp` installed.

```bash
python3 -m venv .venv
.venv/bin/pip install -e ".[test]"
.venv/bin/pytest -v                 # the tests above

cp .env.example .env                # add your ElevenLabs key for voiceovers
cd review-app && npm install && node server.js   # dashboard at http://localhost:4173
```

Pipeline stages can also be run from the command line, in this order.
Each one prints the exact next command:

```bash
.venv/bin/python -m pipeline.orchestrate.run_single discover <creator_id>
# run the researcher agent on the prompt it prints, save its JSON list, then:
.venv/bin/python -m pipeline.orchestrate.run_single record-candidates <creator_id> <candidates.json>
.venv/bin/python -m pipeline.orchestrate.run_single select-candidate <creator_id> <batch_id> <candidate_index>
# run script-writer, then content-reviewer, on the job it creates, then:
.venv/bin/python -m pipeline.orchestrate.run_single auto-finish <job_id> <creator_id> <batch_id> <candidate_index> <profile>
.venv/bin/python -m pipeline.orchestrate.run_single publish <job_id> "<title>"   # uploads as private unless --privacy says otherwise
```

YouTube publishing needs your own Google Cloud OAuth client saved as
`credentials.json` and `.venv/bin/pip install -e ".[youtube]"`.

### Clip mode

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

### Studio (preview shell)

`studio/` is the new look for the app: Home, the Editor and the caption
template picker, all clickable. It runs on fake data only and doesn't talk
to the pipeline yet; export and post buttons do nothing real.

```bash
cd studio
npm install
npm run dev
```

Then open http://localhost:5180.

## How I build it with Claude Code

`CLAUDE.md` holds the project's ground rules for Claude Code. It
covers sourcing only permitted clips and treating permission checks as
safety-critical. It also keeps publishing a manual, human action, and
says any request to automate it is a scope change to raise, not
something to just do. The agent files in `.claude/agents/` keep each AI
step's job, tools, and limits separate.

## Status

- **Working:** permission checks, clip fetch, voiceover, video assembly,
  format checks, batch runs, and the review dashboard.
- **YouTube upload works.** On 2026-10-04 I connected my own Google
  account and uploaded a test video from the dashboard as private
  ([screenshot](docs/youtube-upload.webp)). My Google Cloud app is in
  "Testing" mode, so Google asks me to sign in again about once a week.
- Runs locally only; there's no hosted version.
