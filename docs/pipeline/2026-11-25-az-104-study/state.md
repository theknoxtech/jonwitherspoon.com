# Pipeline run state

Re-read at the start of every stage; update at the end of every stage.

| Field | Value |
|---|---|
| Request | AZ-104 study plan and labs as Word documents, plus an MD-102-style AZ-104 practice app, previewable locally before deploy |
| Size | Normal: a multi-file feature that copies an existing, documented app pattern (new project size avoided because the design is largely fixed) |
| Exposure | Public: the app is served from jonwitherspoon.com (project CLAUDE.md says Public); Critical, High and Medium findings block the merge |
| Stage | 8 Merge prompt |
| Design round | 2 |
| Prompt 1 (prototype review) | Answered 2026-11-30: approve; Word files stay in repo only; exam date about 12 weeks (default) |
| Mockup review (visual work only) | Skipped: see Decided for Jon |
| Plan | `docs/plans/done-with-open-items/2026-11-25-az-104-study.md` |
| Branch | `plan/az-104-study` (cut from `origin/dev`; there is no local `dev`) |
| Base commit | 8a2700decf9c10fb8f235b3140bfe071f1e18d23 |
| Work split | Front-end: app.html, site.json, tests/site.test.mjs. Back-end A: h.js, store.js, build.mjs, tests, .gitignore, CLAUDE.md. B: docs/study/az-104/*. C: d1.js to d5.js |
| QC failed rounds | 1 of 3 (round 3 failed; fix verified in round 4, pass) |
| Security review | Run 1 and run 2 done: PASS, 0 blocking; SEC-013 closed in run 2; SEC-012, 014 to 017 logged for later |
| Logged for later | 5 new this run (Critical 0, High 0, Medium 0, Low 1, Info 4) plus 10 earlier |
| Waiting on Jon for | Nothing (installs approved) |

## Decided for Jon

- Branch cut from `origin/dev` after `git fetch`, because no local `dev` exists. Upstream tracking was removed so a plain push cannot hit `dev`.
- New app goes in `exam_apps/az-104/` (the site build copies each top-level `.html` there automatically). The Word documents go in `docs/study/az-104/`, which the site build never publishes.

- Mockup stage skipped: the look is the existing MD-102 look; Jon reviews the real prototype.
- Word documents in `docs/study/az-104/` (not deployed). One lab source: `labs.json` (Node and Python read JSON natively).
- Escape rule: all store-derived values escaped and `cleanBackup` validates first; static authored content not re-audited line by line.
- Resource groups `rg-az104-labNN`; lab region East US 2; backup cap 512 KB; "clean-up not done" list dropped from the prototype.
- All 13 labs written in full in the prototype (the Word lab guide is Jon's first-named deliverable); question bank about 100 until approval.
- Question and lab facts only from Recon fact packs (developers have no web).
- AZ-104 status stays `in-progress` on the Labs page until the full bank.
- Exam assumed about 12 weeks out; paid courses in Word only; `.docx` committed; Astro 7 upgrade stays a separate plan.
- Python for the Word files: the scratchpad venv (outside the repo) is passed as `AZ104_PYTHON` to developer B and QC.

## Baseline (before any change, Windows, base commit 8a2700d)

`npm run build` ok. `node --test "tests/*.test.mjs"`: 227 tests, 211 pass, 15 fail. Pre-existing failures, not this run's: tests 5 to 14 (blog and article build tests), 46 (dist hygiene), 52 (lab folder copy edge), 70 and 71 (placeholder guard), 112 (marked TODO), 160 (secrets scan, long opaque strings).

## Log

- 2026-11-25: Stage 0: branch cut, run folder created.
- 2026-11-25: Stage 0: SAFETY STOP. This Windows machine has no Node, no working Python (only the Microsoft Store stub), no pandoc, no LibreOffice, and the repo has no `node_modules`. Building the app (`assemble.sh` needs node and python), writing the Word documents, and previewing the Astro site locally (`npm install`, `npm run dev`) all need installs. Asked Jon.
- 2026-11-25: Stage 0: Jon approved installs. Installed Node 22.23.5 and Python 3.12.10 (winget), ran `npm ci` in the repo (node_modules is git-ignored), made a python-docx virtual environment in the session scratchpad (outside the repo). `npm ci` reported audit warnings; the security review will look at them.
- 2026-11-25: Stage 1: launching Recon batch 1 and the three design specialists (round 1).
- 2026-11-25: Stage 1: round 1 done (council/round-1-*.md), recon 01 and 02 saved, CVE report saved (nothing blocks; two conditions hold: no remote images, no AVIF; Vite 7.3.8, sharp 0.34.5). Launching round 2.
- 2026-11-25: Stage 1 done (2 rounds, all three specialists). Stage 2: plan written at docs/plans/done-with-open-items/2026-11-25-az-104-study.md. Next: advisor consult, commit, then Recon fact packs, then prototype build.
- 2026-11-25: Stage 2: advisor consulted; plan fixed (real baseline, testable AC4 and AC9, LF-normalised build check, Python path via AZ104_PYTHON, lab prerequisites). Plan committed (e16b3ea).
- 2026-11-25: Stage 3 prep: five Recon fact packs saved (recon/03 to 07: identities, storage, compute, networking, monitor). A first attempt to copy three of them by an extraction agent failed (agent transcripts were empty); the orchestrator wrote them from the reports. Next: launch developers.
- 2026-11-25: STOPPED FOR USAGE LIMIT (Jon: 5 hour window nearly used). Stage 3 prototype IN PROGRESS. Four developers were launched in parallel and may or may not have finished: frontend-dev (app.html, site.json, tests/site.test.mjs), backend-dev A (source/h.js, store.js, build.mjs, scan.mjs, tests/az104.test.mjs, exam_apps/az-104/CLAUDE.md, .gitignore), backend-dev B (docs/study/az-104/labs.json, study-plan.md, make_docs.py, requirements.txt, *.docx), backend-dev C (source/d1.js to d5.js). Each writes its report to build/ (frontend-dev-1.md, backend-dev-A-1.md, backend-dev-B-1.md, backend-dev-C-1.md); a missing report means that developer did not finish. Their files are in the working tree and NOT committed.
- RESUME: 1) `git status` and read the four reports in build/. 2) Re-launch any developer whose report is missing, with the same brief (the plan section 6 and the contracts in the plan). 3) Run `node exam_apps/az-104/source/build.mjs`, then `node --test tests/az104.test.mjs` and `node --test tests/site.test.mjs`; baseline for the whole suite is 227 tests, 211 pass, 15 pre-existing fails. 4) Commit the build on plan/az-104-study (add Claude-Session trailer), run QC (stage 6, scope "prototype", snapshot check), then stage 4 prototype review. Preview commands: `node exam_apps/az-104/source/build.mjs`, `npm run build`, `npm run preview`, open http://localhost:4321/labs/ and /exam_apps/az-104/. Node and Python need `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')` in a fresh PowerShell. The python-docx venv is in the session scratchpad and may be gone; if so recreate it (Jon approved a venv).
- 2026-11-30: Stage 3 done. All four developers reported; real build passes (100 questions); full suite 234 tests, 15 fail = baseline families (a Microsoft no-reply address in recon/03 was reworded to clear secrets test 166). Prototype committed (797a3f6, 3331e26). QC round 1 (prototype): pass, 12 pass / 0 fail / 1 not testable (browser); snapshot diff clean (only QC report, one added test file, and regenerated Astro build cache). Next: stage 4 prototype review with Jon.
- 2026-11-30: Recon batch 2 (recon/08): `az vm create` opens 22/3389 to any source by default. Labs fixed (all VM creates use --nsg-rule NONE and no public IP), Lab 12 clean-up order fixed, list prices added (757eee6). QC round 2 passed (58 tests, snapshot diff clean). Hardening to do: cost lines in labs 0, 1, 3, 7, 9, 10 still say "listed in the research", which a learner cannot see; reword to "no rate verified". Recon 07 and 08 disagree on disabling soft delete (labs follow 08, exam fact says the Learn pages disagree).
- Open (resolved): the front-end developer's Bash prompt (a read-only wc/grep/ls with a wildcard) was waiting for Jon's answer.
- 2026-11-25 (after limit reset): backend-dev C finished (100 questions, 24/19/24/19/14, report build/backend-dev-C-1.md). Backend-dev B hit the rate limit with nothing written and was resumed. Frontend-dev and backend-dev A have written files (app.html, site.json, tests, build.mjs, h.js, store.js, scan.mjs, CLAUDE.md, .gitignore) but their reports are not in yet. Still uncommitted.
- 2026-11-30: Stage 4 done. Jon answered: approve for hardening; Word files in the repo only (docs/study/az-104/); exam date about 12 weeks (keep default). Plan moved to docs/plans/in-progress/. Stage 5: growing the bank toward about 450 in five domain files, rewording cost lines.
- 2026-11-30: Stage 5 done: bank grown to 456 (D1 113, D2 86, D3 105, D4 86, D5 66), cost wording fixed, recon/09 (Container Apps limits: 3023 correct; Contributor cannot assign roles; group licensing P1 NOT verified; Policy effects). QC report 3: FAIL, one defect: 28 ordering questions have empty `notes`, so app.html orderBody prints "undefined" per step. 53-question fact spot check found no contradictions. Full suite 264 tests, 15 baseline fails plus 2 new tests for the defect. Fix loop round 1 started. Not tested: negative `i` or oversized pick indexes in a hand-edited run in localStorage (pass to security review). Browser checks still need Jon.
- 2026-11-30: Fix for F1 committed (ff2cd15). QC round 4: PASS (28 ordering questions render with no undefined; build rule for notes tested). Next: stage 7 security review.
- 2026-11-30: Stage 7 done. Security review: docs/security/reviews/2026-11-30-plan-az-104-study-run-1.md, no blocking findings; issues.md and review-later.md updated (SEC-012 to SEC-016; SEC-007 note about porting cleanBackup to MD-102). Next: stage 8 merge prompt (merge into dev only).
- 2026-12-01: SEC-013 fixed (b977813). QC round 5 pass (87 tests); security run 2 pass, SEC-013 closed, SEC-017 logged. Jon answered at the merge prompt: merge into local dev, no push; keep chip in progress; fix SEC-013 first. Next: merge plan/az-104-study into a local dev (cut from origin/dev), no push.
