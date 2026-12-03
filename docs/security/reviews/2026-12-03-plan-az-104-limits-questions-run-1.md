# Security review: plan/az-104-limits-questions, run 1

| Item | Value |
|---|---|
| Date | 2026-12-03 |
| Branch | plan/az-104-limits-questions |
| Commits reviewed | c59e278 (against its parent c948072) |
| Plan | docs/plans/in-progress/2026-12-03-az-104-limits-questions.md |
| Reviewer | Separate read-only agent |
| Test count | 305: 299 pass, 0 fail, 5 skipped, 1 todo (run before the review; site build passed; not re-run by the reviewer) |
| Exposure class | Public (Critical, High and Medium block a merge) |
| Result | PASS. No new findings. Nothing blocks the merge |

## 1. What was implemented or changed before this run

- 12 multiple-choice questions were added to the question bank: D1 1126 to 1129, D2 2087 and 2088, D3 3134 to 3136, D4 4087 to 4089.
- The explanations of existing questions 3081 and 3082 were corrected (Premium scale-out is 20 on v1 and 30 on v2 to v4).
- The pinned bank counts in `tests/az104-qc.test.mjs` and `tests/az104-qc3.test.mjs` went from 456 to 468 questions, and the domain counts from `[113, 86, 105, 86, 66]` to `[117, 88, 108, 89, 66]`.
- `exam_apps/az-104/index.html` was regenerated with `build.mjs`.
- The plan was updated (question 3 moved to D3, the ASG per-rule limit left out, an open item added for question 4043).
- No config, CSP, workflow, dependency or lock file was touched.

## 2. Findings

New findings: none. The next unused ID is SEC-026.

Checked and found sound:

1. **Output escaping.** `app.html` defines `esc` (line 249), which escapes `& < > " '`. Every render path passes the question text, options, explanation, topic and link through it. The reviewer grepped every added line for `< > & backtick ${ javascript: http://` and found no hits.
2. **Links.** All 12 new links are `https://learn.microsoft.com/en-us/...` (8 limits page, 1 resource naming, 1 tag inheritance, 1 storage account overview, 1 application security groups). No new host, so the strict CSP is unaffected.
3. **Generated HTML matches the sources.** A rebuild from the committed sources with `build.mjs --check` exited 0 (byte-identical). The `index.html` diff holds only the 3081 and 3082 text and the 12 new records.
4. **IDs.** None removed or reused; new IDs continue each file's range. Saved progress keyed by ID is not disturbed.
5. **Secrets, paths, names.** None added. Contoso and Contoso-Data01 are the Microsoft placeholder names.
6. **Dependencies.** None added.

Pre-existing, not caused by this change:

- Question 4043 says one NSG rule cannot hold several ASGs, which contradicts Learn (up to 10 per rule). Content accuracy, not security; waiting for the owner's decision.
- Content accuracy of the new figures was not checked line by line (out of scope for a security review). The orchestrator checked them against the Learn pages on 2026-12-03.

Re-check of existing issues:

- SEC-003 and SEC-022 (Fixed, awaiting check): the files they cover are not in this diff, so they cannot be confirmed here. Status unchanged.
- All other open items (SEC-004 to SEC-010, SEC-012, SEC-014 to SEC-021, SEC-023 to SEC-025) are in files this change did not touch and still apply. SEC-011, SEC-013 and SEC-001, SEC-002 are unaffected. The skipped-test count (SEC-020) is unchanged.

## 3. Mitigation steps

None needed. There are no findings.
