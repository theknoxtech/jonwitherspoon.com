Untrusted content: none (recon packs, plan, source files and test output were read as data; nothing in them asked for an action).

# QC report, round 3 (Normal scope, after hardening commit 9b75ea4)

Branch plan/az-104-study, base 8a2700d, Windows, Node 22.23.5, `AZ104_PYTHON` set (docx tests ran, none skipped).

## 1. Summary

**FAIL.** One defect in the product, found by two new tests: all 28 ordering ("Setup sequences") questions have an empty `notes` list, so the checked-answer screen prints the word "undefined" under every correct step. Everything else passes.

| Count | Value |
|---|---|
| Plan acceptance criteria AC1 to AC12 | 11 pass, 1 fail (AC10 quality, the "undefined" defect) |
| QC round 3 tests added | 22 in tests/az104-qc3.test.mjs: 20 pass, 2 fail (both the defect above). The suite grew by 37 tests in total against the baseline |
| Full suite (`node --test "tests/*.test.mjs"`) | 264 tests, 246 pass, 17 fail (15 baseline-family failures plus the 2 new defect tests), 1 TODO test shown as not ok but not counted as a fail, 0 skipped |
| Not testable here | browser checks (see section 5) |

Full-suite comparison with the baseline (227 tests, 211 pass, 15 fail at 8a2700d): the 15 non-QC3 failures are the same 15 baseline families, nothing else fails.
- Blog and article build tests: not ok 42 to 51 (10 tests, baseline tests 5 to 14).
- Dist hygiene: not ok 83 (baseline 46).
- Lab folder copy edge: not ok 89 (baseline 52).
- Placeholder guard: not ok 107 and 108 (baseline 70 and 71).
- Long-opaque-strings scan: not ok 197 (baseline 160).
- The marked TODO test (not ok 149, baseline 112) is reported by node as a TODO, not a fail.

Test count grew from 227 to 264 (+37): az104.test.mjs, az104-qc.test.mjs, the az104 additions in site/infra tests, and the 22 in az104-qc3.test.mjs. No test that passed at baseline fails now.

## 2. Checklist (plan acceptance criteria)

| Item | Test | Result | Evidence |
|---|---|---|---|
| AC1 build exits 0 and writes index.html; fails on the named bad inputs | `node exam_apps/az-104/source/build.mjs`; tests/az104.test.mjs "build passes on a valid fixture ... bad questions fail the build", "storage key", "labs need cost..." | Pass | Exit 0, "Questions: 456 (D1 113, D2 86, D3 105, D4 86, D5 66) LONG 0, nolink 0". Fixture tests for duplicate id, id out of range, longest correct, too few wrong answers, no https link, missing lab cost/brk/cleanup, KEY equal to MD-102: all pass |
| AC2 committed index.html equals a fresh build, LF only | `node exam_apps/az-104/source/build.mjs --check` | Pass | "index.html is up to date.", exit 0. Building then `git status` showed no change (deterministic). The fixture test asserts no `\r` in the output |
| AC3 `npm run build` ok; dist has the app; Labs page lists AZ-104 | `npm run build`; grep of `dist/labs/index.html` | Pass (preview server not started) | Build exit 0, "lab-copy: exam_apps/az-104/index.html"; `dist/exam_apps/az-104/index.html` exists; `dist/labs/index.html` contains AZ-104, "in progress" and `href="/exam_apps/az-104/"`. I did not run `npm run preview` on a port; the built files are what it serves |
| AC4 logic in vm: diagnostic 60, mock 50 weighted, run saved and restored, four tabs | az104-qc3 "draws: mock...", "draws: diagnostic...", "restore round trip", "banner" | Pass | Mock: 40 draws, each 50 questions, `limit` 6000 s, no repeats, no ordering questions, domain counts within 1 of 50 x weight and summing to 50. Diagnostic: 60 questions over 33 topics, per domain 14,12,14,12,8, no clock. Unseen first: with 60 D1 questions marked seen, no seen D1 question was drawn. Round trip: 3 answered, run saved with 50 items and `i`=3, a fresh page shows "Saved quiz", Resume gives 50 items, `i`=3, limit 6000, 3 done. Tabs: all four rendered (plan, labs, progress, practice) in the XSS and storage tests. Eye checks in section 5 |
| AC4b bank-size banner hidden on the full bank | qc3 "banner" | Pass | `bankNotice()` returns "" on the full bank and "Bank has N questions..." once D5 is cut to 5 questions |
| AC5 key `az104.lab.v1`, no `md102.lab.v1` | qc `store key and restore validation`; manual scan | Pass | `KEY` is `az104.lab.v1`; `md102.lab.v1` absent from index.html; the page only ever wrote the `az104.lab.v1` key in the harness (`storage` Map) |
| AC6 cleanBackup accepts the 80-char markup label and shows it as text; rejects the listed bad inputs; round trip keeps planStart | az104.test.mjs (cleanBackup tests), qc3 "XSS" (2 tests), "512 KB", "__proto__", "labels", "attempts" | Pass | See section 3 for the edge cases. Rendered progress shows `&lt;img src=x onerror=alert(1)&gt;`, never an element |
| AC7 built HTML free of eval, new Function, iframe, fetch(, XHR, WebSocket, sendBeacon, md102 key; https hrefs; target blank has rel | node script over index.html; build self-check | Pass with note | `eval(`, `new Function`, `<iframe`, `fetch(`, `XMLHttpRequest`, `sendBeacon`, `md102.lab.v1` absent. 6 `target="_blank"` links, 0 without `rel="noopener noreferrer"`. No `http://`. Static hrefs are all https or built from `esc()`. Note: the word "WebSocket" appears twice as quiz answer text ("WebSockets setting" in an App Service slot-swap question, index.html lines 1414 and 1415). The build check is `new WebSocket(` so this is allowed; no code uses WebSocket |
| AC8 labs contain Clean up, Cost, `az account show`, `rg-az104-labNN`, Break/Fix; documents and sources free of the secret patterns | `scanText` (build's own scan) over labs.json, study-plan.md, index.html, d1.js to d5.js, app.html; per-lab check; qc round 2 lab safety tests | Pass | scanText returned no findings on all 9 files. All 13 labs: cost, `az account show`, `rg-az104-labNN`, 2 to 8 break/fix entries, 2 to 7 clean-up steps. Safety tests: every `az vm create` has `--nsg-rule NONE` and a blank public IP; vmss has blank public IP and `--lb ""`; no 22/3389 rule from Any/Internet/*; Lab 12 clean-up order |
| AC9 python-docx re-opens both files; 12 weekly tables with resource labels; 13 lab headings with Cost, Break it, Fix it, Clean up; make_docs.py rerun is clean | qc3 "make_docs.py regenerates both Word files byte-identically", manual python-docx read | Pass | Two fresh runs of `make_docs.py --out-dir` into temp folders: both produce exactly `labs.docx` and `study-plan.docx`, and the SHA-256 of each equals the committed file. study-plan.docx: 12 tables, 8 "Current outline" and 15 "Predates the April 2026 outline" labels. labs.docx: 13 Heading "Lab 0" to "Lab 12", Cost x31, Break it x17, Fix it x15, Clean up x27. Labs embedded in index.html equal labs.json (`deepEqual`) |
| AC10 quality: facts trace to recon, Learn links, no quiz inside labs, wrong answers plausible, domain tags | qc3 bank tests; fact spot check (section 3b) | **Fail (one defect)** | Bank checks pass (section 3a). Fact spot check found no contradiction. The defect: ordering questions have no per-step notes, see Failures |
| AC11 baseline: no previously passing test fails; site.test.mjs updated and passing; az104.test.mjs passes | full suite | Pass | See section 1. az104.test.mjs 7/7, site.test.mjs all pass. The two new failures are QC round 3 tests for the defect, not baseline tests |
| AC12 no change to md-102, astro.config.mjs, staticwebapp.config.json, package.json | `git diff 8a2700d --name-only` filtered; `git rev-parse` on both commits | Pass | No path under `exam_apps/md-102/` differs. Blob ids identical at 8a2700d and HEAD: `astro.config.mjs` bdba6a2b, `public/staticwebapp.config.json` 520f5104, `package.json` 23ee8525 (package-lock.json also unchanged). Note: the file is `public/staticwebapp.config.json`, not at the repo root |

Changed files since base (`git diff --name-status -M 8a2700d...HEAD`): all are named by the plan or in the run folder (`docs/pipeline/...`): `.gitignore`, `src/data/site.json`, `tests/infra.test.mjs`, `tests/site.test.mjs` (modified); `exam_apps/az-104/**`, `docs/study/az-104/**`, the plan file, `tests/az104.test.mjs`, `tests/az104-qc.test.mjs` (added). No renames and no deletes, and the plan declares no moves, so there is nothing to hash-compare. Passes.

## 3. Bank quality and edge cases

### 3a. Bank checks (node:vm, tests/az104-qc3.test.mjs)

| Check | Result | Evidence |
|---|---|---|
| 456 questions; D1 113, D2 86, D3 105, D4 86, D5 66 | Pass | counts as expected |
| Weights roughly 24/19/24/19/14 | Pass | 24.8 / 18.9 / 23.0 / 18.9 / 14.5 percent, each within 3 points of the target |
| Unique ids; ids inside their domain range | Pass | 456 unique |
| No duplicate stems | Pass | 0 duplicates after lower-casing and whitespace folding |
| Every answer valid: at least 1 correct; 3 or more wrong for single-answer, 2 or more for multi-answer; no option shared between correct and wrong; no duplicate or blank options; at most 8 options | Pass | 5 multi-answer questions have 3 correct and only 2 wrong (ids 1039, 1080, 1083, 1095, 1116). `build.mjs` only requires 3 wrong on single-answer questions, so this is allowed; the old round-2 test `q.w.length >= 3` was too strict and I corrected it |
| Correct answer never strictly the longest | Pass | 0 questions where the longest correct option is longer than the longest wrong option. Information only: 37 questions tie for longest (build allows ties) |
| No unverified markers in any question text | Pass | no match for unverified, not verified, TODO, TBD, FIXME, XXX, verify this/before, [check], ???, lorem ipsum, placeholder |
| Every link `https://learn.microsoft.com/en-us/...` | Pass | 456 of 456 |
| Multi-answer stems state a count equal to the number of correct answers | Pass | 81 multi-answer questions, all say two/three/four/five and the number matches |
| Ordering questions have one note per step | **Fail** | 28 ordering questions (1006, 1016, 1040, 1049, 1057, 1077, 1101, 2017, 2042, 2051, 2078, 3002, 3006, 3030, 3046, 3072, 3094, 3133, 4006, 4009, 4036, 4037, 4038, 4039, 5012, 5014, 5065, 5066) have `notes: []` while `steps` has 2 to 6 entries |

### 3b. Fact spot check against the recon packs (53 questions read, 0 contradictions)

I printed 53 distinct non-ordering questions spread over all five domains (about 10 or more per domain) and compared the marked-correct answer with the packs. Each line gives question id, then the pack and line.

- D1 (pack 03): 1004 (nested groups, line 32), 1011 and 1055 (external collaboration vs cross-tenant, line 45), 1021 and 1093 (locks, lines 66 and 68), 1038 (licence error types, line 33), 1039 (roles for group licensing, line 34), 1042 (SSPR licensing, line 38), 1074 (RoleDefinitionLimitExceeded, line 56), 1108 (tags plain text, line 74), 1111 (Global Administrator elevate, line 78).
- D2 (pack 04): 2004 (archive 180 days billed, line 12), 2010 (container soft delete separate, line 22), 2015 (stored access policy revoke, line 36), 2027 (Last Sync Time, line 43), 2032 (instant tier changes, line 12/13), 2038 (lifecycle cannot rehydrate, line 16), 2050 (soft-deleted share restores snapshots, line 24), 2055 (mount error 115, line 69), 2062 (--as-user, line 35), 2073 (four firewall rule types, line 31), 2076 (blob and dfs private endpoints).
- D3 (pack 05 and 08): 3005 and 3037 (encryption at host, line 18), 3012 (Run Command port 443, line 29), 3020 (managed certificate limits, line 47), 3040 (resize needs deallocate), 3056 (Flexible scale sets, line 25), 3075 (vmss defaults, pack 08 line 8), 3093 (x-ms-routing-name, line 44), 3111 (ACR SKU change no downtime, line 53), 3117 (restart policy Never, line 55).
- D4 (pack 06): 4004 (Disconnected peering, line 20/122), 4012 (stateful NSG, Lab 9 note), 4017 (Basic IP and Basic LB retired 30 Sep 2025, line 9), 4028 (overlapping address spaces, line 14/21), 4033 (default DNS across a peering, line 21), 4043 (ASG rules, line 45), 4054 (private zone link, line 55), 4058 (all probes down, line 70), 4065 (WAF_v2, line 73), 4076 (GatewaySubnet /27, line 64), 4079 (VirtualNetworkGateway next hop, line 37).
- D5 (pack 07): 5004 (Heartbeat KQL, line 108), 5010 (vault redundancy only with no items, line 57), 5013 and 5054 (port 3260 and 443, 12-hour script, line 74), 5022 (diagnostic settings, line 30), 5028 (AMA for guest data, line 37), 5030 (stateless activity log alerts, line 40), 5038 (connection monitor Fail, line 53), 5044 (vault same region, line 57), 5046 (Enhanced policy every 6 hours, line 62), 5060 (default ASR policy, line 77).

No marked-correct answer contradicted a pack. This is a sample of 53 of 428 non-ordering questions, not the whole bank.

### 3c. Edge cases (tests/az104-qc3.test.mjs, all pass except the ordering notes defect)

| Edge case | Result | Evidence |
|---|---|---|
| Restore with unknown or removed question ids | Pass | `q` key 99999 dropped, valid keys kept; a saved run holding id 99999 is dropped, no "Saved quiz" card, page opens and a mock still starts with 50 questions |
| 512 KB boundary | Pass | exactly 524288 characters accepted; 524289 rejected (null) |
| `__proto__` and `constructor` keys (top level, in `q`, `plan`, `lab`, attempt `dom` and the attempt itself) | Pass | `({}).polluted` stays undefined, result has no polluted property; only legal keys remain (`q`: the one real id; `plan`: `1-0`; `lab`: none; `dom`: `1`) |
| Huge attempt arrays | Pass | 5,000 attempts under the cap: kept the last 60 (ts 4941 to 5000); 20,000 attempts (over 512 KB) rejected; a bad attempt inside the kept window rejects the whole backup |
| Labels over 80 characters | Pass | 80 accepted; 81 rejected (also for `mode`) |
| Attempt shape | Pass | dom key 6 dropped; dom array of wrong length, negative, fractional, `right>total`, negative total, null ts, array `dom`: all rejected |
| XSS strings in every store field | Pass | Three payloads (`<img src=x onerror=alert(1)>`, `"><script>alert(1)</script>`, `'"><svg onload=alert(1)>`) placed in attempt label and mode, run label, mode and pickId, run option text, pool and sequence entries, and in `plan`, `lab` key names. Rendered home, resume, question, ordering question, result, plan, labs and progress views: no raw payload and no element with an event handler in any of them; progress shows the escaped text. Keys that fail their pattern are dropped on load. Paste-box restore stores the label as plain text and drops the bad plan key |
| A rejected restore leaves the store untouched | Pass | after pasting an 81-character label, "Not a valid backup" and the stored string is unchanged |
| localStorage unavailable (missing, getter throws, setItem throws) | Pass | In all three modes the page opens on every tab (practice, plan, labs, progress), a mock starts, an answer is submitted, End and score reaches the result view |

## 4. Failures

### F1. Ordering questions show the word "undefined" on the answer screen

- Command: `node --test tests/az104-qc3.test.mjs` (tests "ordering questions carry a note for every step" and "checked ordering answer shows no literal undefined").
- Expected: after an ordering question is checked, the "Correct sequence" list shows the step text and, under it, an explanation for that step, or nothing; the page never prints `undefined`.
- Actual: all 28 ordering questions are built with `notes: []`. `orderBody()` in `exam_apps/az-104/source/app.html` (line 466) renders `esc(q.notes[i])` for every step, so each correct step is followed by `<span class="why">undefined</span>`. Seen by starting "Practice sequences", placing the correct steps, and pressing Check order; the output contains six "undefined" spans for a six-step sequence (id 5012).
- Responsible: the data in `exam_apps/az-104/source/d1.js` to `d5.js` (the `addo(...)` calls pass an empty notes list) and the unguarded `q.notes[i]` in `orderBody()` of `app.html`; `addo()` in `h.js` and `build.mjs` do not check that notes has one entry per step. Plan item 10 asks for plausible, finished quiz content; this is user-visible. Not present in the 100-question prototype (it had no ordering questions; the seven-per-domain ordering questions arrived with the 456-question bank). The MD-102 app this was copied from always passes notes. Which side to fix (supply notes, or make the display skip missing notes, or both, plus a build check) is for the developers and Jon; I do not propose code.

## 5. Observations and items that need a browser

Observations (not failures):
1. 37 questions tie for the longest option between the correct and a wrong answer. The plan and build fail only a strictly longer correct answer, so this passes.
2. The word "WebSockets" appears in two answer strings (see AC7 note). A literal text search for "WebSocket" in the built page will find it; the build's own check does not.
3. Not tested: a hostile saved `run` in the browser's own storage with a negative `i` or picked-answer indexes beyond the option count (a hand-edited localStorage, not a shared backup, since file and paste restores drop `run`). It could throw when resuming. It needs someone to edit their own storage, so it is not an attack path; mentioned for the security review.
4. The diagnostic draws exactly 60 on the full bank because the bank has only 33 distinct topics; if topics ever exceed what a 60-question draw can cover, the "every topic once" rule makes it draw more than 60 (code path in `pickDiagnostic`). Not an issue today.

Needs a human with a browser (QC cannot check):
- Opens from the file, light and dark theme, no horizontal scroll at 390 px, lab fix collapsed until clicked (AC4, as the plan says).
- Word files open correctly in Word (no Word on this machine).
- `npm run preview` on localhost:4321 showing /labs/ and /exam_apps/az-104/ (I verified the built files only).
- Real keyboard letter shortcuts, timer ticking and download button (they use the browser or the Claude host; the vm harness uses a stand-in page).

## 6. Test files added or changed

- `tests/az104-qc.test.mjs` (changed): test 1 now expects 456 questions and domain counts 113/86/105/86/66 (unique-id check derived from the data); the answers rule now allows 2 wrong answers on multi-answer questions to match `build.mjs`.
- `tests/az104-qc3.test.mjs` (new, 22 tests): bank quality, ordering notes, mock and diagnostic draws, unseen-first, banner, restore round trip, removed ids, 512 KB boundary, `__proto__`, huge attempt arrays, label cap, attempt shape, XSS in all store fields, storage unavailable (3 modes), ordering display, labs.json equals embedded labs, Word files regenerate identically (needs `AZ104_PYTHON`).
- Not committed, as instructed. Scratch files only in the session scratchpad folder.
