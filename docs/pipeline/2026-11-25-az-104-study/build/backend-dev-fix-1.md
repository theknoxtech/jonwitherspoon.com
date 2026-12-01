Untrusted content: none

# Backend fix 1: ordering questions showed "undefined" (QC3 F1)

## Done
- app.html `orderBody`: the `<span class="why">` is written only when `q.notes[i]` is a non-empty string.
- app.html HAS_SEQ panel: text is now "The order Microsoft documents. Practice them in Setup sequences."
- h.js `addo()`: notes may be `[]`, undefined or null (stored as `[]`). The build fails with "id N: notes must be empty or hold one string per step (K steps)" if notes is not an array, is non-empty with a length different from steps, or holds a non-string.
- No notes were written for the 28 questions.
- Rebuilt `exam_apps/az-104/index.html` (generated).

## Files changed
- D:\Personal Src\jonwitherspoon.com\exam_apps\az-104\source\app.html
- D:\Personal Src\jonwitherspoon.com\exam_apps\az-104\source\h.js
- D:\Personal Src\jonwitherspoon.com\exam_apps\az-104\index.html (build output)
- D:\Personal Src\jonwitherspoon.com\tests\az104-qc3.test.mjs: notes test now asserts "empty or one string per step"; the checked-answer test also forbids an empty why span.
- D:\Personal Src\jonwitherspoon.com\tests\az104.test.mjs: two new tests (addo notes rules at build time; rendered checked ordering answer has no "undefined" and no empty why span, and still shows a note when one exists).

## Tests
- Red first (before the fix): 4 failed (the two qc3 tests, and both new tests).
- Final: `node --test tests/az104.test.mjs tests/az104-qc.test.mjs tests/az104-qc3.test.mjs` with AZ104_PYTHON set: 39 tests, 39 pass, 0 fail, 0 skipped.
- `node exam_apps/az-104/source/build.mjs`: exit 0, 456 questions. `--check`: "index.html is up to date", exit 0.
- Note: the qc3 notes test originally used `assert.deepEqual(missing, [])` on an array from the vm realm, which fails across realms even when empty; I switched it to a length check.

## Interface
Unchanged, except `addo` notes is now optional.

## Blocked or out of scope
Nothing. Not run: the full-repo `npm test`/Astro build (only the three named test files).

## Recon requests
none
