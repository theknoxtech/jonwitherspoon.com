# Security findings logged for later

These findings do not block a merge under this project's exposure class (Public: Critical, High and Medium block). Jon reviews this file when convenient and decides per issue. Nothing here is fixed during a run unless Jon asks. Status for every entry: Logged for later. Sources: [run 1](reviews/2026-11-18-plan-personal-site-run-1.md), [az-104 run 1](reviews/2026-11-30-plan-az-104-study-run-1.md) and [az-104 run 2](reviews/2026-11-30-plan-az-104-study-run-2.md) (the AZ-104 branch).

## Critical

None.

## High

None.

## Medium

None.

## Low

- **SEC-001** (2026-11-18). Where: `exam_apps/md102-handoff.md`. Flagged because the repo and its full history go public, and the file holds personal study notes. No secret. Not deployed to the site. No CVE (privacy hygiene). Resolved before the first public push: the file was removed from the history (rewritten 2026-11-18).
- **SEC-003** (2026-11-18). Where: `docs/pipeline/2026-11-15-personal-site/cve/report-2.md`; `src/pages/articles/[slug].astro`; `src/content.config.ts`. Flagged because the documented exception's premise ("no image pipeline") is stale. Related advisory: [GHSA-26w7-cxv4-gfx2](https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2) (libheif AVIF heap overflow via sharp). Risk is negligible, since only owner-committed images are processed. Suggested fix: restate the exception, use only PNG/JPEG covers, upgrade to Astro 7.x as planned.
- **SEC-004** (2026-11-18). Where: `src/lib/articles.js`. Flagged because the regex guard lets through `<img src=https://...>` (unquoted), `<a href="javascript:...">` and `<iframe>`. The site CSP blocks the runtime effect and only the owner writes articles, so this only hardens against an unlikely threat. Suggested fix: extend the checks and add tests.
- **SEC-005** (2026-11-18). Where: `src/data/site.json:180,187`. Flagged because `http://` links send visitors over cleartext first. Suggested fix: use https URLs and add a test.
- **SEC-012** (2026-11-30). Where: `exam_apps/az-104/source/store.js` (`cleanRun`, `cleanRunItem`) and `source/app.html` (`restoreRun`, `qView`, `resultView`). Flagged because a saved quiz hand-edited in localStorage (negative `i`, `opts: null` on a multiple-choice item, or `picked` beyond `opts`) passes validation and then throws a TypeError, leaving the Resume card in place until Discard or Reset is used. Proven with a read-only vm harness. No XSS, no data exposure; file and paste imports drop `run`, so only someone editing their own storage can trigger it. No CVE (robustness). Suggested fix: bound `i`, require `opts` or `pool` and `seq` by item type, bound each `picked` below `opts.length`, and add tests.

## Info

- **SEC-002** (2026-11-18). Where: `docs/pipeline` build notes. Flagged because absolute local paths reveal the Mac account name. Suggested fix: replace with placeholders.
- **SEC-006** (2026-11-18). Where: `deploy.yml` and the dev site. Flagged because previews and dev are public with placeholder text, and previews lack noindex; the guide already notes previews are public. Suggested fix: noindex for previews, or Azure auth on the dev site.
- **SEC-007** (2026-11-18). Where: `exam_apps/md-102`. Owner-known: preset exam date 2026-11-21, unvalidated backup restore, `'unsafe-inline'` scripts on a shared origin with strong limits (`connect-src 'none'`). Suggested fix: validate restored JSON; decide on the date. Jon decides (handled in the exam apps chat). Run note (2026-11-30, plan/az-104-study): the AZ-104 `cleanBackup` in `exam_apps/az-104/source/store.js` could be ported to MD-102 to validate restores. Logged only; MD-102 not changed.
- **SEC-008** (2026-11-18). Where: `public/tabs.js`. Flagged because a malformed `#%` hash throws an error and leaves all panels stacked. Cosmetic and self-inflicted. Suggested fix: try/catch around the decode.
- **SEC-009** (2026-11-18). Where: HSTS `includeSubDomains`; setup guide section 4a. Flagged for possible future subdomain breakage and a dangling-CNAME takeover risk if the dev Static Web App is deleted. Suggested fix: add a guide note.
- **SEC-010** (2026-11-18). Where: workflow and Dependabot config. Flagged as CI hardening: no checks on PRs to `dev`, `cancel-in-progress` on production, repo-level secrets, no fork-approval advice. Suggested fix: see run file section 3.
- **SEC-014** (2026-11-30). Where: `docs/study/az-104/requirements.txt`. Flagged because `python-docx==1.2.0` is pinned but its dependencies and hashes are not. Dev-time only, gitignored venv, not shipped. No CVE. Suggested fix: constraints or hashed requirements.
- **SEC-015** (2026-11-30). Where: `exam_apps/az-104/source/app.html:3-4` and the `/exam_apps*` CSP. Flagged because loading Google Fonts sends visitor IPs to a third party; the CSP allows it and MD-102 does the same. No CVE (privacy). Suggested fix: self-host the fonts. Owner decides.
- **SEC-016** (2026-11-30). Where: `docs/pipeline/2026-11-25-az-104-study/build/backend-dev-D5-2.md:17` and `recon/01-az104-outline-resources.md:26`. Flagged because a local path reveals the Windows account name (see SEC-002) and one recon note shows an http:// link. Not deployed. No CVE. Suggested fix: placeholders and the https link.
- **SEC-017** (2026-12-01). Where: `docs/study/az-104/labs.json:306` (Lab 2). Flagged because the research lists `az tag update` as not verified but the lab shows the command with no caveat. Safety unaffected (worst case one tag on the lab group). No CVE (accuracy). Suggested fix: add a note "not verified, check `az tag update -h`" as in Lab 6.
- **SEC-018** (2026-12-02). Where: `docs/pipeline/2026-12-02-az-104-portal-steps/build/backend-dev-B1.md`. Flagged because a local path reveals the Windows account name (see SEC-002, SEC-016). Not deployed. No CVE. Suggested fix: replace it with "a scratchpad script".
- **SEC-019** (2026-12-02). Where: `docs/study/az-104/labs.json`, lab 11 load balancer portal step and lab 5 credentials file step. Flagged because lab 11 creates an internet-facing load balancer (port 80 only) with no same-day teardown sentence, unlike lab 8; lab 5 stores the storage key in a root-only file as the CLI step already does. Not unsafe. No CVE. Suggested fix: add a one-line exposure and same-day-delete note to lab 11, and a note that the lab 5 key is a secret rotated at clean-up.
- **SEC-020** (2026-12-02). Where: `tests/az104-portal.test.mjs`, `tests/az104-portal-qc.test.mjs`. Flagged because the 5 Word tests skip silently without AZ104_PYTHON, so a plain run looks green. Assurance gap only. No CVE. Suggested fix: print a skip warning or document AZ104_PYTHON in the test header.
- **SEC-021** (2026-12-03). Where: `.github/workflows/deploy.yml` (both setup-node steps); `package.json` engines. Flagged because `.node-version` is "22" while Astro 7 needs 22.23.4 or later, so a runner with an older cached 22.x could fail the build (npm ci only warns). Availability only, not a security exposure; no CVE. Suggested fix: `check-latest: true` on both setup-node steps, or pin `.node-version` to 22.23.4 or later and update the infra test.
- **SEC-023** (2026-12-03). Where: `src/data/site.json`. Flagged because employer names and client sector counts are public. Normal resume content; Jon decides.
- **SEC-024** (2026-12-03). Where: `src/data/site.json` experience bullets. Flagged because the description and device count narrow down the client. Suggested fix: drop one of those details.
- **SEC-025** (2026-12-03). Where: git history and the published branch. Flagged because the removed name stays retrievable. Suggested fix: release the change; rewrite history only if Jon decides it is worth it.
