# Security review: plan/az-104-asg-rule-limit, run 1

| Item | Value |
|---|---|
| Date | 2026-12-03 |
| Branch | plan/az-104-asg-rule-limit |
| Commits reviewed | c12ba7a (against its parent 21cbc64) |
| Plan | docs/plans/done/2026-12-03-az-104-limits-questions.md (its last open item, approved by the owner; no separate plan) |
| Reviewer | Separate read-only agent |
| Test count | 305: 299 pass, 0 fail, 5 skipped, 1 todo (run before the review; not re-run by the reviewer) |
| Exposure class | Public (Critical, High and Medium block a merge) |
| Result | PASS. No new findings. Nothing blocks the merge |

## 1. What was implemented or changed before this run

- One new question, 4090 (D4, "NSGs and ASGs"): one NSG rule can reference up to 10 application security groups as its source or destination. Added to `exam_apps/az-104/source/d4.js`.
- `exam_apps/az-104/index.html` was regenerated with `build.mjs`.
- The pinned counts in `tests/az104-qc.test.mjs` and `tests/az104-qc3.test.mjs` went from 468 to 469 questions and D4 from 89 to 90. No assertion was loosened or removed.

## 2. Findings

New findings: none. The next unused ID is SEC-026.

Checked and found sound:

- **Escaping.** Plain string data in the same `add()` format as the other questions; it goes through the existing `esc()` render path. No app code changed.
- **Link.** `https://learn.microsoft.com/en-us/...`; no new host.
- **ID.** 4090 is new and unique.
- **Build.** `build.mjs --check` exited 0 (byte-identical).
- **Diff scope.** Only the described changes. No secrets, dependencies, hosts, workflow or config changes.
- **Content.** The 10-per-rule limit matches the Learn limits page; the 20 in the explanation matches question 4089. The reviewer did not re-fetch the page (the orchestrator confirmed it against Learn on 2026-12-03).

Existing issues re-checked, status unchanged:

- SEC-001, SEC-003, SEC-022 (Fixed, awaiting check): out of scope for this change.
- SEC-012, SEC-015, SEC-020 and all other Logged for later rows: not touched and still apply.

## 3. Mitigation steps

None needed. There are no findings.
