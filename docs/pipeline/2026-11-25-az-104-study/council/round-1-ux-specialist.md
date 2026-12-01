# Round 1: UX specialist

Untrusted content: none (labs.js header says it was "paraphrased from the user's MD-102 Intune Lab Guide"; descriptive only).

## Who uses it
Jon, an Azure beginner with a home-lab subscription, studies from two Word documents (study plan, lab guide) and practises in the AZ-104 app. Public visitors use the same app, so it stays generic and does not mention Jon's paid courses. Realistic harm: a lab resource left running that costs money.

## Proposed interface
App (copy MD-102 shell; tabs Practice, Labs, Study plan, Progress):
- must: new storage key `az104.lab.v1` (storage is shared across pages on the same site; reusing `md102.lab.v1` would overwrite MD-102 progress).
- must: `DOM` and `WEEKS` from the current AZ-104 outline; keep exam-date spreading.
- must: lab format gains `cost` (estimate at top), `brk` becomes break/fix pairs (symptom, cause, fix; fix collapsed until clicked), and `cleanup` (tickable steps).
- must: Lab 0 "Protect your wallet": budget alert, `rg-lab<N>-*` naming (one resource group per lab), habit of stopping VMs.
- should: keep all modes; if bank is too small, Diagnostic and Mock show a banner ("Bank has 95 questions; mock uses all of them") rather than failing silently.
- should: set `site.json` AZ-104 status to `in-progress` (`labs.astro` supports it).

Word documents:
- Study plan (must): exam outline with weights; week-by-week table (domain, MS Learn module, John Savill video, Pluralsight or CBT Nuggets alternative, lab to do, checkpoint of app drill score 80% or more); final two weeks mocks and weak-domain drills.
- Lab guide (must): front matter (cost warning, Lab 0, naming, tear-down); each lab: Goal, Exam domain, Time, Estimated cost, Prerequisites, Build (numbered, Portal first with CLI or PowerShell alternative), Verify, Break it, Fix it (symptom, diagnose, fix), Clean up (delete resource group), What the exam asks.

## Local preview
`npm run dev` returns 404 for `/exam_apps/az-104/` because lab-copy only runs after a build. App alone: build then open `index.html`. Whole site: `npm run build`, `npm run preview`, open printed URL + `/exam_apps/az-104/` and `/labs/`. Production CSP route `/exam_apps*` already covers az-104; local preview does not apply those headers.

## Prototype scope
About 100 questions across all domains, Lab 0 and 3 labs (storage, VNet and NSG, VM); enough for Diagnostic (60) and Mock (50). Full build: 5 to 6 questions per outline bullet, about 12 labs.

## Edge cases
Small bank: banner. Uncleaned labs: Progress lists "Labs with cleanup not done" (should). Missing python3 on Windows: clear message. Blocked storage: existing try/catch.

## Assumptions
Exam date needed: recommend 10 to 12 weeks for a beginner. Word folder: ask Jon, fallback `docs/az-104/`. .docx made with python-docx in a project venv. One source of lab content (`labs.js`) that the lab guide is generated from, so they cannot drift. Paid courses appear in the Word study plan only; the app lists MS Learn and free video. Labs stay out of the quiz.

## Recon requests
Current outline; John Savill cram URL/date and per-topic playlist; other recent AZ-104 YouTube series; Pluralsight and CBT Nuggets paths; cheapest lab SKU pricing and cost traps; how Azure budget alerts work and lag.
