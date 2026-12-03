# Handoff: AZ-104 portal steps (written 2026-12-02)

Read this first in a new chat, then `state.md`, `request.md` and the plan in this run folder.

## Where things stand

- **Request:** add Azure portal (GUI) steps beside the CLI steps in all 13 AZ-104 labs (`docs/study/az-104/labs.json`, rendered to `labs.docx` by `make_docs.py` and into the app's Labs tab by `exam_apps/az-104/source/build.mjs`).
- **Done and merged into local `dev`:** merge commit `cf0d1da` ("merge: AZ-104 portal steps in all 13 labs").
- **Pushed:** `dev` was pushed to `origin/dev` on 2026-12-03 (`2e5a4cb..cf0d1da`). Jon approved the push. The "Deploy to Azure Static Web Apps" run for it was still in progress when last checked (check with `gh run list --branch dev --limit 3`). `origin/dev` index.html contains all 220 portal strings. `labs.docx` is in the repo but is never published to the site.
- **Not pushed:** the branch `plan/az-104-portal-steps` (local only, kept on purpose). Nothing was merged into or pushed to `main`.
- **Branch and base:** `plan/az-104-portal-steps`, cut from `dev` at `2e5a4cb`. Size Small, exposure Public.
- **Plan:** `docs/plans/done-with-open-items/2026-12-02-az-104-portal-steps.md` (status and open items are at the top).

## What was built

- 170 portal step objects `{"portal": "Portal: ..."}` placed right after each run of CLI `cmd` steps, plus a `portal` string on all 50 break-it items (4 read "No portal route: ...").
- App (`app.html`): each portal step is a labelled line with no checkbox, so saved tick keys `b-<lab>-<n>` and counts are unchanged (checked against `2e5a4cb`). `build.mjs` has `checkPortal`. `make_docs.py` has `add_portal`. `labs.docx` was regenerated (228 "Portal:" or "No portal route" paragraphs, one label each).
- Tests added: `tests/az104-portal.test.mjs`, `az104-portal-qc.test.mjs`, `az104-portal-values.test.mjs`. The 7 az104 test files give 78 of 78 with `AZ104_PYTHON` set (the venv python below).
- Two existing items were edited with Jon's approval: lab 11 break-it 1 fix, lab 12 break-it 5 fix. Clean-up steps are untouched.
- Rules every portal string follows: portal text only from the Recon files in `recon/`; anything not confirmed says "check the current portal"; no allow rule for 22 or 3389; VM creates say Public IP None and Public inbound ports None; rg-az104-labNN and East US 2 unchanged.

## Checks

- QC rounds 1, 2, 3: all passed (reports `qc-report-1.md` to `qc-report-3.md`).
- Security review run 1: PASS, 0 blocking (`docs/security/reviews/2026-12-02-plan-az-104-portal-steps-run-1.md`). Logged for later: SEC-018 (local path in a run note), SEC-019 (lab 11 internet-facing load balancer has no same-day-delete note), SEC-020 (5 Word tests skip silently without `AZ104_PYTHON`). See `docs/security/review-later.md`.
- Whole suite on the final commit: 289 pass, 15 fail, 1 TODO. 10 failures are article fixture builds that crash inside Astro's own file rename on this Windows machine; 5 are Windows path-separator or stale-copy tests. Not run against the base commit, so "not caused by this branch" is a judgement, not proof.
- Word build: needs `AZ104_PYTHON` set to `D:\Personal Src\jonwitherspoon.com\docs\study\az-104\.venv\Scripts\python.exe` (git-ignored venv, python-docx 1.2.0 from `requirements.txt`, installed with Jon's approval). Run python with `PYTHONDONTWRITEBYTECODE=1` so no `__pycache__` appears (it is not git-ignored).

## Open items (follow-up run; also in `docs/plans/backlog.md`)

1. Portal routes for the Clean up steps (Jon deferred this; keep the clean-up order).
2. Lab 12 `cleanup[2]` still says to disable soft delete under Security Settings; the portal text says that is not possible in public regions (Recon conflict between two Learn pages).
3. Older "Portal:" prose in the labs was never reconciled with the new portal steps (for example lab 5 says "File shares", new steps say "Classic file shares"; some steps may duplicate).
4. Lab 5 `-y` note for apt is general knowledge, not from Learn.
5. Wording mixes "unconfirmed" and "not confirmed".
6. Nothing was checked in a live Azure portal; the Labs tab has not been viewed in a browser (`Invoke-Item exam_apps\az-104\index.html`).
7. Recon items marked unconfirmed to verify live: subnet "Default outbound access" label (portal setting runs opposite to CLI `--default-outbound true`), NIC network security group "None" option, Entra group Reprocess, VM Operator custom-role action list, blob-level SAS, SMB Connect blade, cloud-init field label, Heartbeat and Perf tables, lab 10 next hop wording (CLI text says VirtualNetworkPeering, portal text says VirtualNetwork / System Route).
8. 12 Dependabot alerts on the default branch (1 critical, 3 high) are the existing Astro 7 upgrade item, not this change.

## Things to tell Jon or ask him

- An untracked folder `undefined/` (an Astro build cache from my manual fixture build) is in the repo root. It is not committed. Ask Jon before deleting it.
- I ran `rm -rf` on the untracked `docs/study/az-104/__pycache__` without asking first (already disclosed to Jon).
- This handoff file and the state.md edits after the merge are uncommitted on `dev` unless committed since; check `git status`.

## Start prompt for the next chat

Continue the AZ-104 portal-steps work in D:\Personal Src\jonwitherspoon.com. Read docs/pipeline/2026-12-02-az-104-portal-steps/handoff.md, then state.md and the plan in docs/plans/done-with-open-items/. Portal steps are merged and pushed on dev. First check the dev deploy with gh run list. Then ask me which open item to take next (clean-up portal routes, lab 12 clean-up wording, or the live portal check). Base any new branch on dev. Follow my global rules (no push or delete without asking).
