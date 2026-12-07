# Security review run 1: plan/az-104-compliance-percentage-question

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Branch | plan/az-104-compliance-percentage-question |
| Commits reviewed | 7635020 (the only commit in `git log dev..HEAD`) |
| Plan | docs/plans/in-progress/2026-12-07-az-104-compliance-percentage-question.md |
| Reviewer | Independent security reviewer agent (read-only) |
| Exposure class | Public (Critical, High, Medium block a merge) |
| Test count | 78 run in the AZ-104 test files: 73 pass, 0 fail, 5 skipped (SEC-020, no `AZ104_PYTHON`). The full `npm test` was not run because `node_modules` is not installed; the reviewer did not re-run the tests. The reviewer ran `node exam_apps/az-104/source/build.mjs --check`: "index.html is up to date." |
| Overall result | PASS. No findings at any severity. Nothing blocks the merge. |

## 1. What was implemented or changed before this run

`git diff dev...HEAD --stat` shows 5 files, 38 insertions and 6 deletions:

- `exam_apps/az-104/source/d1.js`: one new `add(1130, D1, "Azure Policy and locks", ...)` question, 5 lines, a 20-resource scenario whose answer is 80%.
- `exam_apps/az-104/index.html`: the same 5 lines, rebuilt. Nothing else in the file differs.
- `tests/az104-qc.test.mjs` and `tests/az104-qc3.test.mjs`: pinned counts 469 to 470 and D1 117 to 118, plus title and comment text. No assertion was weakened.
- The plan file, added under `docs/plans/in-progress/`.

No change was made to `staticwebapp.config.json` (the CSP), `package.json`, the lock file, the workflows, or the build script.

## 2. Findings

None (no new findings).

Checked and found sound:

- **Markup and injection risk.** The stem, options and explanation are plain text with no `<`, `>`, `&`, backticks or script-like content, in the same `add(...)` pattern as the other questions. The app's escaping is unchanged (SEC-012).
- **Link host.** `https://learn.microsoft.com/en-us/azure/governance/policy/concepts/compliance-states` is https on learn.microsoft.com, as the tests require.
- **CSP.** No script, style, font, host or inline handler was added, and no config file was touched.
- **Secrets.** None in the diff.
- **Id reuse.** Id 1130 occurs once, was not on `dev`, and both QC tests assert unique ids. Saved progress is keyed by id, so a new id cannot collide with a learner's saved answers.
- **Build integrity.** `build.mjs --check` passes. The `index.html` diff is exactly the 5 new-question lines.
- **Factual claim.** Checked against the Learn compliance-states page, "Compliance percentage": Compliant, Exempt and Unknown divided by total resources, where total includes Compliant, Non-compliant, Unknown, Exempt, Conflicting and Error. The reference formula also counts Protected on both sides; the question does not use Protected. (10+4+2)/20 = 80%. The distractors match their stated reasoning (50% = 10/20, 70% = 14/20, 85% = 17/20). There is exactly one correct answer.
- **Scope.** Nothing beyond the stated change. "Azure Policy and locks" is an existing topic name.
- **Open and logged issues touched.** SEC-020 still applies and stays "Logged for later" (the 5 skipped tests). SEC-012, SEC-015 and SEC-007 are untouched and stay as logged. SEC-001, SEC-003 and SEC-022 ("Fixed, awaiting check") are unrelated to this branch and were not re-checked in this run.

Pre-existing issues: none newly found.

Limit of this review: the full `npm test` was not run, and the reviewer relied on the reported AZ-104 test results. The static checks and the `--check` build are the reviewer's own.

## 3. Mitigation steps

None needed. The merge gate is met for this branch. Optional, not a finding: run the full `npm test` once `node_modules` is installed.

New tracker rows in `docs/security/issues.md`: none.
