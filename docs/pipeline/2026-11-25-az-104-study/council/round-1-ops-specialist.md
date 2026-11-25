# Round 1: ops specialist

Untrusted content: none (repo files contain build guidance only).

## Smallest design that does the job
- `exam_apps/az-104/index.html`: built page, tracked in git; the existing lab-copy step publishes it with no config change.
- `exam_apps/az-104/source/`:
  - `app.html`: copy of md-102; change title, eyebrow, `KEY='az104.lab.v1'`, `DOM`, `WEEKS`, cheat sheet, resource links, backup file name (about 60 changed lines).
  - `h.js`: only `ML`, `D1` to `D5`, `add`, `addo` (about 40 lines). No `fix`, no MD-102 `L` table.
  - `d1.js` to `d5.js`: one question file per exam domain.
  - `labs.js`: new content matching the Word labs.
  - `build.mjs`: replaces `assemble.sh`, `chk.js`, `dump.js`.
  - short `CLAUDE.md`.
- Leave behind: KQL lab and `kql-source/`, the q8/q15/q20/q27 patch layers, `dump.js`, `links.txt`, `check-links.sh`, `t*.js` tests.
- **Question ids (must):** explicit id per question in its domain range (D1 1001+, D2 2001+, ...). `app.html` looks questions up with `Q.find(z => z.id === x.id)` (line 213), so ids need not match position. Removing a question: delete its line, never reuse the id. `build.mjs` fails on a duplicate id.
- **`build.mjs` (must):** about 90 lines, Node only (no bash or Python step; same command on Windows and macOS). Concatenates files, injects data, writes the standalone wrapper and shim to `../index.html`, runs checks (per-domain counts, LONG, nolink, duplicate ids). Uses `node:vm` (chk.js writes to /tmp, which breaks on Windows).
- **Word documents (should):** content in `docs/study/az-104/study-plan.md` and `labs.md`; `make_docs.py` (about 120 lines, python-docx) renders headings, lists, tables, links to `.docx`. Commit both `.md` and `.docx`. Script is safe to run twice.
- **Lab cost guard (must):** one resource group per lab, `rg-az104-labNN`, ends with `az group delete`. Lab 0 sets a budget alert.
- **Size targets:** prototype: build.mjs 90, h.js 40, app.html about 850 (diff about 60), about 100 questions (about 800 lines), 3 labs (150), make_docs.py 120. Full: about 500 questions (about 4,000 lines), 12 to 15 labs.

## Install, run, remove
- Both OSes: `node exam_apps/az-104/source/build.mjs`
- Word: `python -m venv .venv`, `.venv\Scripts\pip install -r docs/study/az-104/requirements.txt` (macOS `.venv/bin/pip`), run `make_docs.py` with that Python. Add `.venv/` to `.gitignore`.
- Preview the whole site: `npm run build`, `npm run preview`, open `http://localhost:4321/labs/` and `/exam_apps/az-104/`. `npm run dev` will NOT serve `exam_apps` (lab-copy only runs at build end). `astro preview` does not send `staticwebapp.config.json` headers (CSP).
- App alone: `start exam_apps\az-104\index.html` (Windows), `open exam_apps/az-104/index.html` (macOS).
- Remove: delete `exam_apps/az-104/` and `docs/study/az-104/`; set AZ-104 in `site.json` back to planned.

## Components
Node 22.23.5 (built-ins only), Python 3.12.10, python-docx (version pending Recon), Astro ^6.4.8, Azure CLI for labs. Windows 11 and macOS.

## Site and test changes
`site.json`: AZ-104 `status: live`, add `updated`, `currentFor`, `links: [{label:'AZ-104', path:'/exam_apps/az-104/'}]`. Update `tests/site.test.mjs` lines 270, 272, 276-286 (planned chip becomes a button; strip has 2 links), `tests/infra.test.mjs` `labFiles`, and the search-index test. (should) `build.mjs` check that `KEY` differs from md-102's.

## Work split
- Front end: `app.html`, `labs.js`, `site.json`, `tests/site.test.mjs`.
- Back end: `h.js`, `d1.js` to `d5.js`, `build.mjs`, `CLAUDE.md`, `docs/study/az-104/*`, `tests/infra.test.mjs`, `.gitignore`.

## Assumptions
AZ-104 goes live in `site.json` on the branch (deploys only after merge); commit the `.docx`; keep documents in repo only (output folder unset); leave md-102 untouched.

## Recon requests
Current AZ-104 outline; python-docx version and CVEs; default port for `astro preview` in Astro 6 (assumed 4321); John Savill's current AZ-104 cram URL/date; hourly costs of VPN gateway, Bastion, Firewall.
