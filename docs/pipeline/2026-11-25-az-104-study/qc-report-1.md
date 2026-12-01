Untrusted content: none

# QC report 1: AZ-104 study (prototype, Normal scope)

Branch plan/az-104-study, base 8a2700d, run on Windows.

## Summary

Pass. 12 items passed, 0 failed, 1 not testable here (browser checks).

## Checklist

| # | Item | Test | Result | Evidence |
|---|---|---|---|---|
| 1a | `build.mjs --check` | manual | Pass | "index.html is up to date.", exit 0 |
| 1b | `az104.test.mjs` and `site.test.mjs` | node --test | Pass | 50 tests, 49 pass, 0 fail, 1 skipped (docx test, AZ104_PYTHON not set in that run) |
| 1c | `az104.test.mjs` with AZ104_PYTHON set | node --test | Pass | 7 tests, 7 pass, 0 skipped (docx test ran with the venv python) |
| 1d | Full suite | node --test on all tests/*.test.mjs | Pass | 234 tests, 217 pass, 15 fail, 1 skipped. The 15 failures are tests 12-21, 53, 59, 77, 78, 119, 167, the same families as the baseline. No other failure. |
| 2a | 100 questions, domains 24/19/24/19/14, unique ids, answers valid, Learn link on each | tests/az104-qc.test.mjs "100 questions..." | Pass | counts [24,19,24,19,14], 100 unique ids, every link starts https://learn.microsoft.com/, single-answer questions have 3 or more wrong answers, none of them equal to a correct one |
| 2b | Store key `az104.lab.v1` | az104-qc "store key and restore validation" | Pass | KEY equals az104.lab.v1 in the built page |
| 2c | Restore validation: bad JSON, over 512 KB, unknown ids | same test | Pass | `{bad` gives null. 512 KB + 1 gives null. Id 99999 is dropped and the known id is kept. |
| 2d | `<img onerror>` label | same test | Pass | Stored as a plain string. The only render path (progress table) calls `esc(a.label)`. This was checked by matching the source, not by running the DOM. |
| 2e | 13 labs, each with Pre-flight, Cost, Break, Fix, Clean up, and `rg-az104-labNN` | az104-qc "13 labs..." plus a manual scan | Pass | 13 labs (ids 0-12). Each has cost, brk (sym, cause, fix) and cleanup. "Pre-flight" and "rg-az104-lab" appear in all 13. |
| 3 | Word files open in python-docx. Plan has 12 weeks, guide has 13 labs, and both labels are present | manual python-docx | Pass | study-plan.docx has 67 paragraphs and Weeks 1-12. labs.docx has 1013 paragraphs and Labs 0-12. "Current outline" and "Predates the April 2026 outline, revision only" are both in study-plan.docx (not in labs.docx, which does not need them). |
| 4 | AC12: no change to md-102, astro.config.mjs, staticwebapp.config.json, package.json | git diff 8a2700d | Pass | `git diff --stat 8a2700d` on those paths is empty. name-status shows none of them. |
| 4b | Changed files match the plan | `git diff --name-status -M 8a2700d...HEAD` | Pass | Changed files outside the run folder: `.gitignore`, `src/data/site.json`, `tests/infra.test.mjs`, `tests/site.test.mjs` (the plan names all four), and new files under `exam_apps/az-104/`, `docs/study/az-104/`, `docs/plans/proposed/` and `tests/az104.test.mjs`. No renames, no deletions, no declared moves. |
| 5 | Secrets and safety scan of new files | Grep | Pass | No GUIDs, AccountKey, sig=, emails, private keys, ssh-rsa, curl piped to sh, Invoke-Expression or ExecutionPolicy in docs/study/az-104 or exam_apps/az-104. The only hits are the patterns in scan.mjs itself. Every mention of 22 or 3389 with Any, Internet or * in labs.json is a prohibition or a "verify none" check. The only rule that opens port 22 is source-asg to destination-asg. |
| 6 | Layout, dark theme, 390 px, keyboard focus, real DOM rendering | none | Not testable here | No browser available. |

## Failures

None. The 15 failures in the full suite are pre-existing, in the same families as the baseline.

## Not verified

Visual layout, dark theme, 390 px mobile and keyboard use all need a browser. The escaping of the label was checked in the source, not in a live DOM. The macOS build and the production CSP were not checked.

## Test files added

`tests/az104-qc.test.mjs` (3 tests, all pass). It reads the built `index.html` and runs its data and restore code in node:vm.
