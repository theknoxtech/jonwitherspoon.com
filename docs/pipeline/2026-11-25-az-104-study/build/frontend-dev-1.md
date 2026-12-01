Untrusted content: none (repo files, recon packs and test output read as data; nothing in them asked for action).

# Front-end dev report 1: AZ-104 app shell, site.json, site tests

## Files changed
- `exam_apps/az-104/source/app.html` (881 lines; diff vs the MD-102 copy: +211 / -178, more than the 120 target because the MD-102 plan, facts and labs renderer had to be replaced, and ~90 dead/old lines removed).
- `src/data/site.json`: only the AZ-104 entry (name, status "in-progress", updated, currentFor, one link). `labs.astro` already supports "in-progress" (label "in progress", class `status-progress`) and renders each link as a button; not edited.
- `tests/site.test.mjs`: only the strip test (was line 266) and the labs-page AZ-104 lines (was 276). Strip now expects 2 links (MD-102 and AZ-104 buttons; the strip shows only a lab's first link, so KQL is not there), SC-300 still a "planned" chip, no "AZ-104 planned". Labs page expects the AZ-104 button, `status-progress`, no `status-planned`, and the April 2026 currentFor text.
- Nothing else touched (md-102, astro.config.mjs, staticwebapp.config.json, package.json, labs.astro untouched).

## What app.html does now (plan items)
1. Identity: title, eyebrow, h1 "AZ-104 Practice Lab", `KEY = 'az104.lab.v1'`, download name `az104-progress.json` (no date stamp, as asked). `md102.lab.v1` and any "MD-102" text are gone. First tab label is now "Practice" (was "Home").
2. DOM: five domains with the exact names, weights 24/19/24/19/14. `alloc()` now uses largest remainder so a draw always sums to n (50 gives 12/10/12/9/7). Mock 50 q / 100 min and diagnostic 60 unchanged. Default exam date is 12 weeks out (the old fixed 2026-11-21 is already past): `defaultExam()` = plan start (or today) + 83 days, never saved by itself.
3. Plan tab: 12 phases (1 prerequisites/Lab 0/baseline, 2-3 identities and governance, 4-5 storage, 6-7 compute, 8-9 networking, 10 monitor, 11 revision, 12 two mocks) with the six Learn paths, study guide, `https://aka.ms/AZ104-PA`, `https://aka.ms/examdemo`, MicrosoftLearning repo. "Outline: April 17, 2026" shown. Cheat sheet = 14 facts, each taken from recon 03 to 07 lines not marked NV. MD-102 "high-yield" panel and dead `unusedWk` code removed. Setup-sequences panels show only if the bank has order questions.
4. Labs tab: new renderer for the new record shape. Per lab: title, domain chips, highlighted Cost line first, time and region, prerequisites, Build parts with tickable steps ({cmd} in `<pre><code>`), Verify, Break it (symptom, cause, fix inside `<details class="fix">` collapsed), Clean up (tickable), What the exam asks, fallback (the `fallback` text plus a link to the MicrosoftLearning repo). Tick keys `b-<labId>-<n>` (n counts across all parts) and `c-<labId>-<n>`, value true. MD-102 LABSETUP sections removed.
5. Restore: see below.
6. Escaping: see below.
7. Small-bank banner `bankNotice()` on Practice tab: "Bank has N questions; mock uses all of them in any domain that has fewer than a full draw." Shown when any domain has fewer MCQs than a 60-question draw needs; hidden on a full bank.
8. All `rel="noopener"` became `rel="noopener noreferrer"`.

## How cleanBackup is used
`parseBackup(text, keepRun)` calls `cleanBackup(text, QIDS, {keepRun: !!keepRun})` (QIDS = `Q.map(q => q.id)`), then fills missing `attempts/q/plan/lab` defaults. Used in 3 places: localStorage load (`keepRun` true; null gives `freshStore()` and nothing is written back until a later `save()`), file import (also rejects `file.size > 524288` before reading), paste box (both false so `run` is dropped). On null: "Not a valid backup" via `textContent`, live store untouched. The old `Object.assign({attempts...` merges are gone.

## How esc() is used
Every store, restore or hash-derived value in innerHTML goes through `esc(String(x))`: countdown days, resume card counts and label, domBars counts and percent (also in the style width), Progress attempts (date, label, right, total, percent), topic rows, missed count, exam date input value, plan day count, all lab fields. The URL hash is only compared with a whitelist. Status messages use `textContent`. Authored question, plan and lab text is escaped too. No eval, new Function, fetch, iframe, new origin (existing Google Fonts link kept).

## Tests and verification
- `node --test tests/site.test.mjs`: baseline 43/0 before my change. With my edits and a stale `dist/` it was 40 pass / 3 fail (dist freshness guard, strip test, labs-page test). After `dist/` was rebuilt (by the full-suite run; I did not run the Astro build) it is 43 pass / 0 fail, so the new assertions pass against a build that includes the AZ-104 entry.
- Full `node --test "tests/*.test.mjs"` (tests/az104.test.mjs and infra.test.mjs from others included): 234 tests, 216 pass, 16 fail, 1 skipped. Failures: 12-21 (blog/article build), 53 (dist hygiene), 59 (lab folder copy edge), 77 and 78 (placeholder guard), 119 (TODO tag test), 166 and 167 (secrets scan). Same families as the baseline in state.md (it listed 15 fails; 167 is the second half of the "long opaque strings" pair); none touches AZ-104 or my files. No test in qc-static, qc-final or qc-build-edge asserts on AZ-104 or the strip; search-index test counts labs by site.json length (3, unchanged).
- Throwaway `node:vm` harness in the session scratchpad (not in the repo), 13 checks pass (identity, forbidden strings, names and weights, mock 50 and diagnostic 60, banner on and off, labs markup with collapsed fix, tick key `c-4-2`, `cleanBackup` called with `{keepRun:true}`, null leaves defaults and writes nothing, invalid paste message, `<img onerror>` label shown as text, plan content). Run red first (11 of 13 failed on the copy).
- Second run against the REAL `store.js`, `h.js`, `d1.js` to `d5.js` (100 questions) and real `labs.json` (13 labs): all four tabs render with no `undefined`/`NaN`; a finished drill on the longest topic survives a reload; a saved mock restores after reload (`run` kept, 50 items); no top-level name clashes. `scan.mjs` checks on app.html: clean.
- Reviewer fix applied: attempt and run labels are cut to 80 characters where they are saved, because `cleanBackup` rejects the whole backup for a longer label and the next save would then wipe progress.
- `fallback` in labs.json is a full sentence containing a URL, so it is shown as plain text with a separate link to the MicrosoftLearning GitHub repo (not as link text).

## Not verified
- No browser: layout at 390 px, dark theme and `<pre>` wrapping inside the lab label are unchecked (CSS written to wrap).
- Download button depends on the standalone shim from `build.mjs`.
- I did not run `build.mjs`; `exam_apps/az-104/index.html` (written by another developer) was not rebuilt after my last app.html edits. Rebuild it.

## Ideas, not built
- Persist `store.exam` on first load (currently a rolling default until the user picks a date or opens the plan tab, which saves `planStart`).
- md-102 has the same unvalidated restore (SEC-007); not touched.

## Recon requests
none
