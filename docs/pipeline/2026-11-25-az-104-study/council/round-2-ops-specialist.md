# Round 2: ops specialist

Untrusted content: none.

## UX
- Agree: new KEY; DOM and WEEKS from the April 2026 outline; cost, break/fix pairs and cleanup in each lab; Lab 0; small-bank banner; Word documents from one source.
- Object: a separate "cleanup not done" list on Progress; the tickable cleanup steps already show it. Leave it out of the prototype (could).
- Improve: `status: "in-progress"` works as is (`labs.astro` draws buttons from `links` whatever the status); switch to `live` when the full bank lands.

## Security
- Agree: restore rebuilt from known fields, size cap, https-only links with `noopener noreferrer`, no CSP change, pre-flight and cleanup blocks, no RDP or SSH open to `*`, placeholders, localhost only.
- Object: "esc() on every innerHTML value" means auditing about 850 copied lines; a cheaper control covers the same risk: `cleanBackup()` lets only finite numbers and length-capped strings into the store, and `esc()` is applied to every string. If Security still wants every value escaped, the orchestrator should rule.
- Improve: run the secrets/GUID grep and the "Clean up/Cost" check on the source files so no Python is needed in tests. Labs run in a region with the free Bastion Developer tier (East US 2 or Central US, not East US) and keep VMs in one VNet.

## Revised proposal
(4) Single source: `docs/study/az-104/labs.md` (must), read by both `make_docs.py` and `build.mjs`; fixed headings `## Lab N: title`, `Domain:`, `Time:`, `Cost:`, `### Part`, `### Break and fix` (Symptom/Cause/Fix), `### Clean up`, `### Exam`; parsing costs about 40 lines in `build.mjs`. (UX proposed `labs.json` instead; orchestrator rules below.)

(1) Files and split
- Front end: `exam_apps/az-104/source/app.html`, `src/data/site.json`, `tests/site.test.mjs`.
- Back end: `source/h.js`, `d1.js` to `d5.js`, `store.js`, `build.mjs`, `exam_apps/az-104/index.html` (generated), `exam_apps/az-104/CLAUDE.md`, `docs/study/az-104/{study-plan.md, labs.md, make_docs.py, requirements.txt, *.docx}`, `tests/az104.test.mjs`, `tests/infra.test.mjs`, `.gitignore`.
- Interface: question record is the MD-102 shape that `app.html` reads plus an explicit `id` (D1 1001 up, ...); call `add(id, d, t, q, [correct], [wrong], x, link)`. Lab record `{id, title, d:[n], time, cost, parts:[{t, s:[]}], brk:[{sym, cause, fix}], cleanup:[], exam:[]}`, Lab 0 is `id:0`. Restore: `cleanBackup(text): object|null` in `store.js`. `build.mjs` injects data at `/*__DATA__*/`.

(2) Tests
- Change `site.test.mjs` 266-274 (two links in the strip, an AZ-104 button, no "AZ-104 planned" chip) and 276-286 (AZ-104 button-primary link, `status-progress`). Optional: AZ-104 url check in the search-index test; app in `labFiles` of `infra.test.mjs`.
- New `az104.test.mjs` (7 tests): (1) `build.mjs --check` passes: ids unique and in range, minimum per domain, LONG, nolink, committed `index.html` matches a fresh build; (2) KEY is `az104.lab.v1`; (3) `cleanBackup` rejects an XSS payload and `__proto__`; (4) rejects malformed, non-object and 5 MB input, accepts a valid backup; (5) built page has no eval, Function or fetch, links are https with noopener; (6) every lab has Cost and Clean up, and no doc has secrets or GUIDs; (7) docx check runs `make_docs.py` into a temp folder when `AZ104_PYTHON` is set, otherwise skipped.
- Target: 208 + 7 = 215, all green (must).

(3) Preview (no npm script): `node exam_apps/az-104/source/build.mjs`, `npm run build`, `npm run preview`; open `http://localhost:4321/exam_apps/az-104/` and `/labs/` (Astro prints another port if 4321 is busy). App alone: PowerShell `Invoke-Item exam_apps\az-104\index.html`; Git Bash `start exam_apps/az-104/index.html`.

(5) Size targets (lines): build.mjs 130; h.js 40; store.js 40; app.html diff 120; questions (about 100) 800; labs.md (Lab 0 plus 3 labs) 300; study-plan.md 150; make_docs.py 120; az104.test.mjs 130.
Prototype must not contain: a KQL lab or second page, patch layers, Playwright, link-check scripts, npm dependencies or scripts, changes to `staticwebapp.config.json`, `astro.config.mjs` or md-102, YouTube embeds, paid-course links in the app, the full bank, Astro 7.

Assumptions: status stays `in-progress` until the full bank lands; `.docx` files committed; a `.venv` in the repo root is git-ignored.
Recon: does Git Bash's `start` open a relative `.html` path on Windows?
