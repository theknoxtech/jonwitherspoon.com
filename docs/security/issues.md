# Security issues

Every finding gets a row with an ID that is never reused. Status values: Open, Fixed (awaiting check), Closed, Logged for later, Deferred, Accepted. A box is ticked only after the fix is committed, its tests pass, and a later review run confirms it.

| Done | ID | Severity | Status | Found in run | Where | Summary | Confirming run |
|---|---|---|---|---|---|---|---|
| [ ] | SEC-001 | Low | Fixed, awaiting check | 1 | exam_apps/md102-handoff.md | Handoff note removed from the history before the first push (rewrite 2026-11-18, Jon approved); the artifact link remains in exam_apps/md-102/CLAUDE.md by Jon decision | |
| [ ] | SEC-002 | Info | Logged for later | 1 | docs/pipeline build notes | Local `/Users/...` paths in run records | |
| [ ] | SEC-003 | Low | Fixed, awaiting check | 1 | cve/report-2.md; articles/[slug].astro | Astro advisory exception says "no image pipeline", but sharp now processes blog images | |
| [ ] | SEC-004 | Low | Logged for later | 1 | src/lib/articles.js | Article markup guard misses unquoted img src, javascript: links, iframes; CSP is the backstop | |
| [ ] | SEC-005 | Low | Logged for later | 1 | src/data/site.json:180,187 | http:// CompTIA verify links | |
| [ ] | SEC-006 | Info | Logged for later | 1 | deploy.yml; dev site | PR previews and dev site are public, with placeholders and (for previews) no noindex | |
| [ ] | SEC-007 | Info | Logged for later | 1 | exam_apps/md-102 | Preset exam date, unvalidated backup restore, unsafe-inline on shared origin (owner-known; owner decides). Run 2 note: the AZ-104 `cleanBackup` (exam_apps/az-104/source/store.js) could be ported to MD-102 | |
| [ ] | SEC-008 | Info | Logged for later | 1 | public/tabs.js | Malformed URL hash throws URIError | |
| [ ] | SEC-009 | Info | Logged for later | 1 | HSTS config; setup guide 4a | includeSubDomains and dangling CNAME warning missing | |
| [ ] | SEC-010 | Info | Logged for later | 1 | deploy.yml; dependabot.yml; setup guide | No CI on PRs to dev, cancel-in-progress on prod, no deploy Environment, no fork-approval advice | |
| [x] | SEC-011 | Info | Closed | 1 | src/data/site.json | Client name on the public portfolio | fix-remove-client-name run 1 |
| [ ] | SEC-012 | Low | Logged for later | az-104 run 1 | exam_apps/az-104/source/store.js (cleanRun, cleanRunItem); app.html restoreRun, qView, resultView | A hand-edited saved quiz in localStorage (negative i, opts null on a multiple-choice item, picked index beyond opts) passes validation and crashes render or finish; recoverable with Discard or Reset; escaping holds; self-inflicted only | |
| [x] | SEC-013 | Info | Closed | az-104 run 1 | docs/study/az-104/labs.json:301-303 (Lab 2) | Runnable `az group delete` step meant to be denied; deletes the lab's own group if the learner is still Owner (prompts y/n; prose warns). Fixed in b977813 (harmless tag change after az account show); test: no az group delete outside clean-up | az-104 run 2 |
| [ ] | SEC-014 | Info | Logged for later | az-104 run 1 | docs/study/az-104/requirements.txt | python-docx pinned, but transitive dependencies and hashes are not; dev-only, in a gitignored venv | |
| [ ] | SEC-015 | Info | Logged for later | az-104 run 1 | exam_apps/az-104/source/app.html:3-4; staticwebapp.config.json | Google Fonts loaded from a third party (visitor IP to Google); allowed by the CSP; same as MD-102 | |
| [ ] | SEC-016 | Info | Logged for later | az-104 run 1 | docs/pipeline/2026-11-25-az-104-study/build/backend-dev-D5-2.md:17; recon/01-az104-outline-resources.md:26 | Local Windows path with account name in run notes (like SEC-002); one http://aka.ms link in a recon note | |
| [ ] | SEC-017 | Info | Logged for later | az-104 run 2 | docs/study/az-104/labs.json:306 (Lab 2) | `az tag update` command is marked "not verified" in the research but shown to the learner without a caveat (Lab 6 points to `az tag update -h` instead); safety unaffected | |
| [ ] | SEC-018 | Info | Logged for later | az-104-portal-steps run 1 | docs/pipeline/2026-12-02-az-104-portal-steps/build/backend-dev-B1.md | Local Windows path with the account name in a run note; same class as SEC-002 and SEC-016; no secret | |
| [ ] | SEC-019 | Info | Logged for later | az-104-portal-steps run 1 | docs/study/az-104/labs.json lab 11 (load balancer portal step), lab 5 (credentials file step) | Lab 11 portal text builds an internet-facing load balancer (port 80 only) with no same-day teardown note, unlike lab 8; lab 5 key in a root-only credentials file mirrors the CLI step; not unsafe | |
| [ ] | SEC-020 | Info | Logged for later | az-104-portal-steps run 1 | tests/az104-portal.test.mjs, tests/az104-portal-qc.test.mjs | 5 python-docx tests skip silently without AZ104_PYTHON, so a plain run looks fully green; assurance gap only | |
| [ ] | SEC-021 | Info | Logged for later | astro-7-upgrade run 1 | deploy.yml setup-node steps; package.json engines | Runner could resolve Node "22" to a cached 22.x older than Astro 7's floor (22.23.4); npm ci only warns, so the build would fail rather than ship insecure code; fix with check-latest: true or a pinned patch version | |
| [ ] | SEC-022 | Critical | Fixed, awaiting check | astro-7-upgrade run 1 | package.json, package-lock.json | The 12 Dependabot alerts on astro, sharp and esbuild (1 critical, 3 high, 5 medium, 3 low), cleared by Astro 7.4.14 and sharp 0.35.6; npm audit reports 0 | |
| [ ] | SEC-023 | Info | Logged for later | fix-remove-client-name run 1 | src/data/site.json | Employer names and client sector counts are published (owner decides) | |
| [ ] | SEC-024 | Info | Logged for later | fix-remove-client-name run 1 | src/data/site.json experience bullets | Replacement description narrows down the client | |
| [ ] | SEC-025 | Info | Logged for later | fix-remove-client-name run 1 | git history; published branch | Old client name remains in history and until release | |
