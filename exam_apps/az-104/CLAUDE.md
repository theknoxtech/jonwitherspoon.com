# AZ-104 Practice Lab: instructions for Claude Code

Single-file vanilla-JS study app for the Microsoft AZ-104 (Azure Administrator) exam, built from the MD-102 shell. The question bank (`d1.js` to `d5.js`) and the labs (`docs/study/az-104/labs.json`) are injected into `source/app.html` by `source/build.mjs`, and the result is the deployed `index.html`. Pattern notes: `../HOW-THESE-APPS-ARE-BUILT.md`. Plan: `docs/plans/done-with-open-items/2026-11-25-az-104-study.md`.

## Layout
- `index.html` is the built, deployed page. Generated: never edit it by hand.
- `source/`: `app.html` (the app, with the `/*__DATA__*/` placeholder), `store.js` (`cleanBackup`, restore validation), `h.js` (helpers), `d1.js` to `d5.js` (questions per domain), `build.mjs` (build and checks), `scan.mjs` (secret and HTML scans, shared with the tests).
- The Word study plan and lab guide, with their sources (`labs.json`, `study-plan.md`, `make_docs.py`), live in `docs/study/az-104/`. They are not published.
- The Astro site copies each top-level `.html` in `exam_apps/<code>/` into `dist/exam_apps/<code>/`.

## Build and preview (PowerShell or Git Bash, from the repo root)
- `node exam_apps/az-104/source/build.mjs` builds `index.html`. Node only, no packages. Add `--check` to compare a fresh build with the committed file.
- App alone: open `exam_apps/az-104/index.html` (PowerShell `Invoke-Item exam_apps\az-104\index.html`; Git Bash `start exam_apps/az-104/index.html`).
- Whole site: `npm run build`, then `npm run preview`, then open http://localhost:4321/labs/ and http://localhost:4321/exam_apps/az-104/ (Astro prints another port if 4321 is busy).
- `npm run dev` does not serve `exam_apps` (they are copied at the end of the build). The preview does not apply the production CSP headers.
- Tests: `node --test tests/az104.test.mjs`. The Word test runs only when `AZ104_PYTHON` points at a Python with python-docx.

## The build fails on
A duplicate id; an id outside its domain range; a link not starting with `https://learn.microsoft.com/`; a correct answer that is the longest option; fewer than 3 wrong answers on a single-answer question; a lab without `cost`, `brk`, `cleanup` or a numeric id; a `KEY` in `app.html` other than `az104.lab.v1`; and the HTML self-check (`eval(`, `new Function`, `<iframe`, `fetch(`, `XMLHttpRequest`, `new WebSocket(`, `sendBeacon`, `md102.lab.v1`, non-https links, `target="_blank"` without `rel="noopener noreferrer"`).

## Content rules (do not break)
- Learn-only quiz: no lab-based questions (labs live in the Labs tab).
- Every question has a Microsoft Learn link, and every fact comes from Learn.
- The correct answer is never the longest option; wrong answers are plausible and of similar length.
- Write questions in your own words. Never copy questions from third-party practice sites.
- Keep the app generic for any learner: no personal details, no NV or client facts.
- Tag by exam-outline domain, not by topic.

## Domains (April 17, 2026 outline) and id ranges
D1 Manage Azure identities and governance (1001-1999), D2 Implement and manage storage (2001-2999), D3 Deploy and manage Azure compute resources (3001-3999), D4 Implement and manage virtual networking (4001-4999), D5 Monitor and maintain Azure resources (5001-5999). Recheck the outline before booking the exam.

## Adding a question
In the file for its domain: `add(id, D1, 'Topic', 'Question?', ['correct'], ['wrong 1', 'wrong 2', 'wrong 3'], 'Explanation.', ML + 'azure/...');`. Ids are explicit and never reused. Ordering questions use `addo(id, d, topic, question, steps, extraSteps, notes, explanation, link)`. Use double quotes for text that contains an apostrophe. Run the build; it names any failing question.

## Restore validation
`cleanBackup(text, knownQuestionIds, options)` in `store.js` is the only way restored text reaches the store (limit 512 KB, fresh object, known keys only). Any new store field needs a rule there and a test in `tests/az104.test.mjs`.
