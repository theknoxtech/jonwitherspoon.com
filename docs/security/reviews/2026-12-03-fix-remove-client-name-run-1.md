# Security review: fix/remove-client-name, run 1

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Branch | fix/remove-client-name |
| Commits reviewed | e95f546 |
| Plan | None: one content change the owner asked for |
| Reviewer | Separate read-only agent |
| Test count | 305: 299 pass, 0 fail, 5 skipped, 1 todo; build passed (run before the review) |
| Result | Not blocking. SEC-011 confirmed for the current files and build |

## 1. What was implemented or changed before this run

A client name in `src/data/site.json` was replaced with a description. The same name was
redacted from `docs/security/reviews/2026-11-18-plan-personal-site-run-1.md`. Editing a
past run file is an exception to the process, made because the owner asked for the name
to be removed.

## 2. Findings

| ID | Severity | Result |
|---|---|---|
| SEC-011 | Info | Confirmed: the name is in no tracked file at this commit or in the existing build. The row is narrowed to the client name |
| SEC-023 (new) | Info | Employer names and client sector counts remain published; split out of SEC-011 for the owner to decide |
| SEC-024 (new) | Info | `src/data/site.json`: the replacement description, with the device count, narrows down who the client is |
| SEC-025 (new) | Info | The old name remains in git history, and on the published branch and live site until this change is released |

Checked and found sound: the commit holds only the described changes; no match for the name
or likely variants in tracked file names, the Word files or commit messages. Not checked:
the live site, preview environments, image contents. The reviewer did not rerun the tests.

## 3. Mitigation steps

| ID | Fix | Test that proves it |
|---|---|---|
| SEC-011 | None needed | |
| SEC-023 | Owner decides | |
| SEC-024 | Drop "statewide" or the device count if the client should not be guessable | Read-through |
| SEC-025 | Release the change; a history rewrite is the owner's decision | Search the live site after deploy |
