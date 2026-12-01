Untrusted content: none (repo files and recon read; nothing in them gave instructions).

# Backend dev A, report 1

## Files (new unless noted)
- `exam_apps/az-104/source/build.mjs` (122 lines): `--check`, `--root <dir>`; exports `build`, `checkQuestions`, `checkLabs`, `standalone`.
- `exam_apps/az-104/source/store.js` (88 lines; over the 40 target because the store has more fields than the plan listed and `run` needs a shape check).
- `exam_apps/az-104/source/h.js` (24 lines): `add`, `addo`, shared `checkRecord`.
- `exam_apps/az-104/source/scan.mjs` (~40 lines, added and owned by me): `scanText(text)` secrets/GUID scan, `htmlSelfCheck(html)`.
- `exam_apps/az-104/CLAUDE.md`; `tests/az104.test.mjs` (7 tests, ~140 lines); `.gitignore` (+ `.venv/`).
- NOT written: `exam_apps/az-104/index.html`. The build currently stops at "missing input file ... labs.json" (developer B). A final run is needed.
- `tests/infra.test.mjs`: left unchanged (see deviations).

## Real MD-102 store shape (app.html lines 195-250, 357-386, 634, 720-835)
`attempts[]` ({ts, mode, label, right, total, dom}), `q{id:{seen,right,last}}`, `plan{"w-t":bool}`, `lab{"labId-part-step":true}`, `exam` (date), `planStart` (date), `run`, and two fields the brief did not list: `drillN` (int 0..100 from a select of 0,10,20,30,50,100) and `drillP` ('rand' or 'weak'). Both now have explicit checks. Regexes in the brief match the real shape (lab keys are `id-part-step`, e.g. `0-0-1`).
- `run` real shape is `{mode,label,i,instant,limit,left,checked,started,saved,endless,pickId,items:[{id,type,opts,pool,seq,picked,done,ok}]}`, not an `ids` array. With `keepRun` I check `items` (non-empty, at most 200, every id known) and rebuild a fresh run with typed fields; an invalid run is dropped, not a rejection.
- Note for front-end: the localStorage load must call `cleanBackup(text, Q.map(q => q.id), {keepRun: true})`; file import and paste must not pass keepRun. `cleanBackup` returns defaults `{attempts:[],q:{},plan:{},lab:{}}` plus the fields found. The app's backup export (`JSON.stringify(store)`) includes `run`; restore drops it.

## Behaviour decisions (tell me if you want them different)
- `__proto__` / `constructor` / unknown keys are dropped silently, result is a clean object (not null). Known keys with a bad value reject the whole backup (null). Unknown question ids in `q` are dropped (old backups survive removed questions), not rejected.
- Backup must hold at least one known key, else null (so `{}` or random JSON cannot wipe progress).
- Dates are checked as real calendar dates (2027-13-45 is rejected), stricter than the regex alone.
- The 512 KB cap uses `text.length` (UTF-16 units), because `TextEncoder` is not available in node:vm and the same file must run there.
- Longest-answer rule follows md-102 `chk.js`: fail only when the longest correct answer is longer than the longest wrong answer (equal length passes). Ordering questions (`type:'order'`) are skipped for the longest and wrong-count checks.
- `addo` record: `{id,d,t,q,type:'order',steps,extra,notes,e,l}` (md-102 shape plus explicit id). `addo` requires non-empty `steps` and an https link; `extra` may be empty.
- `labs.json` is embedded with `<` escaped as `<`; the build also fails if data text contains `</script`.
- Build also checks that app.html contains `/*__DATA__*/` exactly once and that labs.json is valid JSON.

## Deviations
- `tests/infra.test.mjs`: I added `exam_apps/az-104/index.html` to `labFiles` and reverted it, because its informational test reads each file and failed with ENOENT until index.html exists. Suggested one-line change after the final build: append `'exam_apps/az-104/index.html'` to `labFiles` (line 13).
- I ran the full suite twice (once more after reverting the infra edit), not once.
- No personal email pattern in `scanText` (it would put the address in a committed file); the plan's email check needs another mechanism.

## Tests
`node --test tests/az104.test.mjs`: 7 tests, 6 pass, 0 fail, 1 skipped (docx, `AZ104_PYTHON` unset). Full suite `node --test tests/*.test.mjs`: 232 tests (the number grows as files are added), 213 pass, 19 fail. Failures I can attribute: 166/167 (secrets scan on `docs/pipeline/.../recon/03-identities-governance-pack.md`, an email-like string, not my file), 188/189 (`site.test.mjs`, front-end work in progress). The rest match the baseline blog/dist failures (53, 59, 170 etc.); I did not compare them one by one with `state.md`.

## Untested
- A real build with developer B/C/front-end files (labs.json missing; app.html still has md102 KEY at last check).
- Test 7 (docx): assumes `make_docs.py --out <dir>` writes at least two `.docx` files; adjust once developer B's CLI is known.
- `cleanBackup` against the real app (the front-end wiring) and in a browser; `--check` on macOS line endings (LF normalisation is covered only by code, not by a CRLF test).
- Real MD-102 `h.js` `fix()` helper deliberately not ported.
