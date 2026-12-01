Untrusted content: none

# Backend dev fix 2: SEC-013 (Lab 2 denied action)

## Done
- Lab 2 "Build: prove a denied action" no longer runs `az group delete`. The step now:
  1. Signs in as Lab User, then runs `az account show` FIRST with the instruction to read the user name (must be Lab User, not you).
  2. Tries a harmless change as Reader: `az tag update --resource-id "/subscriptions/<your-subscription-id>/resourceGroups/rg-az104-lab02" --operations Merge --tags env=lab` (portal path: rg-az104-lab02 > Tags). If the learner is still Owner, the worst outcome is one tag on the lab's own group.
  3. Keeps the wait-and-retry line and the sign-back-in line.
- Verify line now reads: as Lab User (confirmed with az account show), the tag change is refused with an authorization error.
- Break/Fix: the "not denied" symptom now says "tag change"; cause now begins "You may still be signed in as yourself (check az account show)", then the existing RBAC-additive cause; fix unchanged.
- Lab 2 exam notes did not mention the delete, so they are unchanged. The clean-up list still contains `az group delete` (allowed).
- Wording caveat: the research pack lists `az tag update ...` as a not-verified (NV) command and gives no error text, so I kept the existing generic "authorization error" wording and did not quote an error code.

## Files changed
- docs/study/az-104/labs.json (Lab 2 only)
- docs/study/az-104/labs.docx (regenerated)
- exam_apps/az-104/index.html (regenerated)
- tests/az104-qc.test.mjs (new test "QC az104 SEC-013: no step outside clean-up contains az group delete")

study-plan.docx is byte-identical (not modified).

## Tests
- Red first: new test failed ("lab 2 has az group delete outside clean-up"), 7 pass / 1 fail in az104-qc.test.mjs.
- make_docs.py run twice: identical SHA-256 both times (labs.docx 9C37F13F...5042, study-plan.docx 05B346D8...FBEB).
- `node exam_apps/az-104/source/build.mjs` ok (456 questions); `--check`: "index.html is up to date", exit 0.
- `node --test tests/az104.test.mjs tests/az104-qc.test.mjs tests/az104-qc3.test.mjs tests/az104-qc4.test.mjs`: 44 tests, 44 pass, 0 fail, 0 skipped (AZ104_PYTHON set, so docx tests ran).
- Did not run the whole project suite beyond these four files, as instructed.

## Interface provided
No change.

## Blocked or out of scope
None. SEC-013 and docs/security/issues.md status were not touched (orchestrator owns that).

## Recon requests
none
