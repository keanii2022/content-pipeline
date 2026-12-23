# content-pipeline

[![tests](https://github.com/keanii2022/content-pipeline/actions/workflows/tests.yml/badge.svg)](https://github.com/keanii2022/content-pipeline/actions/workflows/tests.yml)

Turns a clip I'm allowed to reuse into a short video with AI commentary and voiceover. A person approves what gets published.

## How it works

Three AI agents, defined in `.claude/agents/`:

| Agent | Job |
| --- | --- |
| `script-writer` | Researches the clip and drafts a 50–80 word script |
| `content-reviewer` | Approves the script or flags it for a person. Can't edit |
| `code-reviewer` | Reviews code changes. Can't edit |

Code does the rest: downloads the clip, makes the voiceover, builds the 9:16 video and checks the format.

**A person decides:** which creators are allowed (`data/permissions/allowlist.yaml`), which clip to use, what happens to flagged scripts, and what gets posted. YouTube is the only upload, one video at a time.

## Run it

Needs Python 3.9+, Node 18+, `ffmpeg` and `yt-dlp`. Finding clips also needs your own research agent.

```bash
python3 -m venv .venv
.venv/bin/pip install -e ".[test]"
.venv/bin/pytest -v                 # the tests

cp .env.example .env                # add your ElevenLabs key for voiceovers
cd review-app && npm install && node server.js   # dashboard at http://localhost:4173
```

Commentary mode:

```bash
.venv/bin/python -m pipeline.orchestrate.run_single discover <creator_id>
# run the researcher agent on the prompt it prints, save its JSON list, then:
.venv/bin/python -m pipeline.orchestrate.run_single record-candidates <creator_id> <candidates.json>
.venv/bin/python -m pipeline.orchestrate.run_single select-candidate <creator_id> <batch_id> <candidate_index>
# run script-writer, then content-reviewer, on the job it creates, then:
.venv/bin/python -m pipeline.orchestrate.run_single auto-finish <job_id> <creator_id> <batch_id> <candidate_index> <profile>
.venv/bin/python -m pipeline.orchestrate.run_single publish <job_id> "<title>"   # uploads as private unless --privacy says otherwise
```

YouTube needs your own Google Cloud OAuth client saved as `credentials.json` and `.venv/bin/pip install -e ".[youtube]"`.

## Clip mode

Cuts one long video into short clips. A `highlight-finder` agent picks the moments. Needs `.venv/bin/pip install -e ".[clip]"`.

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

Before a clip can be posted, its `rights_basis` is checked:

- `allowlist`: the channel is checked against the allowlist again.
- `own`: my footage, goes through.
- `unverified`: refused unless I tick "I've confirmed I have the right to post this clip" (or pass `--acknowledge-unverified-rights`) for that upload.

Captions and details: [docs/clip-mode.md](docs/clip-mode.md)

## Status

Works, runs locally only. YouTube upload tested with a private video ([screenshot](docs/youtube-upload.webp)).
