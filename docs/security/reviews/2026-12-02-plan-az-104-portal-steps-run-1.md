# Security review run 1: plan/az-104-portal-steps

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Branch | plan/az-104-portal-steps |
| Commits reviewed | 2e5a4cb..442ca77 (10 commits) |
| Plan | docs/plans/in-progress/2026-12-02-az-104-portal-steps.md |
| Reviewer | Independent security reviewer agent (read-only) |
| Exposure class | Public (Critical, High and Medium block the merge) |
| Run size | Small |
| Test count | 78 tests in the 7 az104 files. Re-run by the reviewer without AZ104_PYTHON: 73 pass, 0 fail, 5 skipped (the Word checks). With AZ104_PYTHON set (QC round 3): 78 pass, 0 fail, 0 skipped |
| Overall result | PASS for the merge gate: no blocking findings. 3 Info findings logged for later (SEC-018 to SEC-020). No CVE report applies (no packages added, nothing downloaded) |

## 1. What was implemented or changed before this run

- `docs/study/az-104/labs.json`: 170 portal step objects and 50 `brk[].portal` strings added (220 new strings); two existing break-it fix strings edited (lab 11 break-it 1, lab 12 break-it 5), with Jon's approval.
- `exam_apps/az-104/source/app.html`: `isPortal` and `portalHtml` helpers, a `.portal` CSS rule; `labKeys` and `labView` skip portal steps so saved tick keys do not move.
- `exam_apps/az-104/source/build.mjs`: `checkPortal` rejects empty portal text.
- `docs/study/az-104/make_docs.py`: `add_portal`, `PORTAL_LABEL_PATTERN`.
- `exam_apps/az-104/index.html` rebuilt; `docs/study/az-104/labs.docx` regenerated; three new test files; plan and run folder (recon, build reports, three QC reports).
- `public/staticwebapp.config.json` and `store.js` are unchanged.

## 2. Findings

Blocking: none.

| ID | Severity | Class | Where | What | How verified |
|---|---|---|---|---|---|
| SEC-018 | Info | Logged for later | `docs/pipeline/2026-12-02-az-104-portal-steps/build/backend-dev-B1.md` (the "Scratchpad check script" line) | A local Windows path containing the account name is in a committed run note (same class as SEC-002 and SEC-016). No secret. | Searched the whole diff for user paths, emails, keys, GUIDs and tokens; this was the only hit. Older run notes have similar paths (pre-existing) |
| SEC-019 | Info | Logged for later | `labs.json` lab 11 (load balancer portal step) and lab 5 (credentials file step) | Lab 11 builds an internet-facing Standard load balancer (port 80 only; 22 and 3389 forbidden) with no same-day teardown sentence, unlike lab 8. Lab 5 puts the storage key in a root-only credentials file, mirroring the CLI step. Neither is unsafe | Read all 220 strings |
| SEC-020 | Info | Logged for later | `tests/az104-portal.test.mjs`, `tests/az104-portal-qc.test.mjs` | The 5 python-docx tests skip silently without AZ104_PYTHON, so a plain run looks fully green. Assurance gap only | Re-ran the tests: 73 pass, 5 skipped |

Checked and found sound:

1. XSS and injection: `build.mjs` embeds the labs JSON with `<` escaped (no raw `<` in the built LABS line); `portalHtml` escapes every part with `esc()`; the label is only the match of fixed strings; portal text never goes into an attribute; portal steps have no checkbox or `data-lab` key.
2. CSP and resources: `staticwebapp.config.json` unchanged; no new external resources or links; `http://<ip>` in lab 11 is rendered text only.
3. Build self-check: `scan.mjs` has no diff; the scan test still rejects eval, new Function, iframe, fetch and WebSocket.
4. `make_docs.py`: text comes only from local `labs.json`; it builds Word runs and `https://` hyperlinks only; no path, exec, eval, subprocess or shell involved.
5. Learner safety, all 220 strings: every VM create says Public inbound ports None, Public IP None, NIC NSG None and never to allow 22 or 3389; Bastion Developer is inside the VNet only; lab 9 rule uses ASGs, not Any; lab 11 rule allows port 80 only; lab 4 container Private, user delegation SAS read only with short expiry; lab 8 uses private networking for Container Instances and flags external ingress; lab 12 restore advice avoids Replace existing and runs the file recovery script on a separate machine; nothing disables a protection.
6. No emails, keys, tokens, subscription IDs, GUIDs or private-key content in the diff (apart from SEC-018).
7. No `.venv`, `__pycache__`, `dist` or `.pyc` tracked; `.gitignore` line 16 ignores `.venv/`.
8. New tests read only repo files; `git show` runs through `execFileSync` with a fixed argument array; Python tests use the interpreter from AZ104_PYTHON with `-I`; no network, no writes outside the repo.
9. Dependencies: only the existing pinned python-docx in the ignored venv; the transitive and hash gap is SEC-014.
10. SEC-001 to SEC-017 re-checked: this branch does not change the files they refer to apart from portal strings in lab 2; statuses unchanged.

Pre-existing issues noticed: none new beyond older run notes with local paths (class of SEC-002).

## 3. Mitigation steps

| Finding | Fix | Test that will prove it |
|---|---|---|
| SEC-018 | Remove the local path from `backend-dev-B1.md` | A search for "AppData" in the new run folder returns nothing |
| SEC-019 | Add one sentence to the lab 11 portal text on the public frontend: internet-reachable on port 80 only, delete the group the same day | Assertion in `tests/az104-portal-values.test.mjs` that lab 11 portal text mentions deleting the same day |
| SEC-020 | Print a skip warning or document AZ104_PYTHON in the test header or CLAUDE.md | Test output or header shows the requirement |

Merge gate: no blocking issue is Open or Fixed (awaiting check).
