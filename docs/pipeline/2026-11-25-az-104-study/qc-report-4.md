Untrusted content: none

# QC report, round 4 (re-check of finding F1 from round 3)

Branch plan/az-104-study, HEAD ff2cd15. Scope: narrow re-check after the fix.

## 1. Summary

PASS. 0 failed, 0 not testable here. Evidence: build check, 82 existing tests pass, 4 new tests pass (86 total with qc4), diff scope clean.

## 2. Checklist

| Item | Test | Result | Evidence |
|---|---|---|---|
| (1) build is current | `node exam_apps/az-104/source/build.mjs --check` | Pass | "index.html is up to date.", exit 0 |
| (1) existing suites | `node --test tests/az104.test.mjs tests/az104-qc.test.mjs tests/az104-qc3.test.mjs tests/site.test.mjs` | Pass | tests 82, pass 82, fail 0, skipped 0 (AZ104_PYTHON set, so the Word test ran) |
| (1) with new file | same plus `tests/az104-qc4.test.mjs` | Pass | tests 86, pass 86, fail 0 |
| (2) 28 ordering questions, checked view | az104-qc4 "all 28 ordering questions render checked answers cleanly" (vm harness; each question checked with a correct order, the reversed order, and a one-step answer) | Pass | 28 questions found; no "undefined", "null" or "NaN"; no `class="why"` span at all (so no empty span); both "Your sequence" and "Correct sequence" shown with every correct step present, in order; correct order scores right, one-step answer scores wrong, reversed order scores wrong (for questions with no swap groups) |
| (2) notes still shown when present | az104-qc4 "a question with notes still shows each note..." | Pass | 2 notes give 2 why spans; a note list `['why one', 7, null]` gives 1 span and no "undefined/null/NaN/7" |
| (2) Plan panel text | same test | Pass | page contains "The order Microsoft documents. Practice them in Setup sequences."; the old "interchangeable in the notes" text is gone |
| (3) build: right-length notes, `[]`, `undefined`, `null`, argument left out | az104-qc4 "notes of the right length, an empty list, undefined and null all build" (temp copy of source in the OS temp folder, one extra `addo` appended to d5.js, folder removed after) | Pass | `problems` empty and html built for every case |
| (3) build: wrong length (too few, too many), number note, null entry, string, number, object | az104-qc4 "wrong-length notes, a number note, ... behave by the rule" | Pass | html is null and problems match `5990 ... notes must be empty or hold one string per step (3 steps)` for all 7 cases |
| (3) note: array of three empty strings builds | same test | Pass | allowed by the rule (they are strings); the page then prints no why span because the empty note is skipped |
| (4) regression: non-ordering questions, mock and diagnostic draws, restore | existing az104-qc and az104-qc3 tests (mock 50 q / 100 min, diagnostic 60, unseen first, restore round trip, banner) | Pass | included in the 82 passing above |
| (4) diff since 9b75ea4 | `git diff --name-status 9b75ea4` | Pass | changed: app.html, h.js, index.html (all named in the task), tests/az104-qc.test.mjs, tests/az104.test.mjs, tests/az104-qc3.test.mjs (A, from QC round 3), and run-folder files (build/backend-dev-fix-1.md, qc-report-3.md, state.md). Nothing else. No renames or deletes. |

## 3. Failures

None.

Note for the orchestrator: one of my own first runs failed because my test did not escape the apostrophe (`&#39;`). That was a test bug, fixed; not a product issue.

## 4. Test files added or changed

- Added: `D:\Personal Src\jonwitherspoon.com\tests\az104-qc4.test.mjs` (4 tests). Not committed.
- No product files edited.
