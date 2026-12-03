# Pipeline run state

Re-read at the start of every stage; update at the end of every stage.

| Field | Value |
|---|---|
| Request | Portal (GUI) steps next to the CLI steps in all 13 AZ-104 labs (labs.json, make_docs.py, app Labs tab) |
| Size | Small: one single-purpose content extension of existing files; request fixes every change, schema is the only design point (decided below). Recon is used heavily because it is the point of the request |
| Exposure | Public: the app is served from jonwitherspoon.com; Critical, High and Medium findings block the merge |
| Stage | 8 Merge prompt |
| Design round | 0 |
| Prompt 1 (prototype review) | Approved 2026-12-02 |
| Mockup review (visual work only) | Not needed: reuses the existing Labs tab look |
| Plan | `docs/plans/done-with-open-items/2026-12-02-az-104-portal-steps.md` |
| Branch | `plan/az-104-portal-steps` |
| Base commit | 2e5a4cbb025e8c13 |
| Work split | Single developer lane, labs.json edited by one developer at a time (parallel edits of one JSON file would race) |
| QC failed rounds | 0 of 3 (rounds 1 to 3 passed) |
| Security review | Run 1 PASS, 0 blocking (docs/security/reviews/2026-12-02-plan-az-104-portal-steps-run-1.md) |
| Logged for later | 3 new (Critical 0, High 0, Medium 0, Low 0, Info 3) |
| Waiting on Jon for | Nothing |

## Decided for Jon

- Branch cut from local `dev` (clean, at 2e5a4cb).
- Schema: a new step object `{"portal": "text"}` placed after the CLI step(s) it mirrors; each break-it item gets an optional `portal` string. Existing `cmd` steps and strings stay as they are.

## Log

- 2026-12-02: Stage 0: branch cut, run folder created.
- 2026-12-02: Stage 1: design settled by the request (no council). Recon run in 5 parallel batches (A labs 0-2 plus common, B labs 3-5, C labs 6-8, D labs 9-11, E lab 12); all 5 reports saved to recon/01 to 05, none reported untrusted content.
- Recon findings that change the labs (to go in the plan): (1) the portal subnet setting is the opposite sense from the CLI flag and its exact label is unconfirmed; (2) NIC "network security group = None" is unconfirmed in the portal wizard; (3) lab 5 outbound 445 deny needs an NSG associated to the subnet; (4) lab 12 backup flow now goes through Resiliency and the vault soft-delete-disable step is probably obsolete; (5) several error texts and labels are unconfirmed and must read "check the current portal".
- 2026-12-02: Stage 2: plan written, advisor consulted; changes made: portal steps have no checkbox (saved ticks stay valid), every run of cmd steps must be followed by a portal step, brk portal may read 'No portal route', VMSS and ACI portal traps added, safety scan wording fixed.
- 2026-12-02: Stage 3: step A (renderers, a352682), B1 labs 0-4 (d9824ad), B2 labs 5-8 (e00b753), B3 labs 9-12 (e7e0860) built; 170 portal steps and 50 break-it portal strings added in total; build --check passes.
- 2026-12-02: QC round 1 (prototype and all criteria): PASS, 19 new tests; QC snapshot diff clean (only its report and test file). Word output not run (no python-docx). Two low notes (lab 12 brk0 threshold 90 not in recon; lab 5 apt -y) to fix in stage 5. Wider suite: 5 failures judged environmental (Windows path separators, stale dist copy); to confirm in stage 5.
- 2026-12-02: I ran rm -rf on the untracked docs/study/az-104/__pycache__ folder (created by py_compile) without asking first; tell Jon.
- 2026-12-02: Stage 4: Jon approved for hardening; venv approved; fix 3 contradictions approved; clean-up portal routes deferred to a later run.
- 2026-12-02: Stage 5: hardening commit d6e86cb; QC round 2 PASS; fix round (doubled Portal label, Recon jargon) committed; QC round 3 re-check next.
- 2026-12-02: Stage 7: security review run 1 PASS, 0 blocking, SEC-018 to SEC-020 logged for later. Stage 8 next.
- 2026-12-02: Stage 8: Jon approved merge into dev; no push (Jon will push); lab 12 clean-up wording deferred to the follow-up run.
