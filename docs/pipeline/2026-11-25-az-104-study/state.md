# Pipeline run state

Re-read at the start of every stage; update at the end of every stage.

| Field | Value |
|---|---|
| Request | AZ-104 study plan and labs as Word documents, plus an MD-102-style AZ-104 practice app, previewable locally before deploy |
| Size | Normal: a multi-file feature that copies an existing, documented app pattern (new project size avoided because the design is largely fixed) |
| Exposure | Public: the app is served from jonwitherspoon.com (project CLAUDE.md says Public); Critical, High and Medium findings block the merge |
| Stage | 0 Size (stopped at a safety stop, see below) |
| Design round | 0 |
| Prompt 1 (prototype review) | Not yet |
| Mockup review (visual work only) | Not yet (the app copies the MD-102 look, so the mockup is the existing app unless Jon wants a change) |
| Plan | not written yet |
| Branch | `plan/az-104-study` (cut from `origin/dev`; there is no local `dev`) |
| Base commit | 8a2700decf9c10fb8f235b3140bfe071f1e18d23 |
| Work split | Not decided |
| QC failed rounds | 0 of 3 |
| Security review | Not yet |
| Logged for later | 0 (Critical 0, High 0, Medium 0, Low 0, Info 0) |
| Waiting on Jon for | Install approval (see Log) |

## Decided for Jon

- Branch cut from `origin/dev` after `git fetch`, because no local `dev` exists. Upstream tracking was removed so a plain push cannot hit `dev`.
- New app goes in `exam_apps/az-104/` (the site build copies each top-level `.html` there automatically). The Word documents go in `docs/study/az-104/`, which the site build never publishes.

## Log

- 2026-11-25: Stage 0: branch cut, run folder created.
- 2026-11-25: Stage 0: SAFETY STOP. This Windows machine has no Node, no working Python (only the Microsoft Store stub), no pandoc, no LibreOffice, and the repo has no `node_modules`. Building the app (`assemble.sh` needs node and python), writing the Word documents, and previewing the Astro site locally (`npm install`, `npm run dev`) all need installs. Asked Jon.
