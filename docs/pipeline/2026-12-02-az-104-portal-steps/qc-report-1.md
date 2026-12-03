Untrusted content: none

# QC report, round 1: az-104 portal steps (size Small)

Branch plan/az-104-portal-steps, base 2e5a4cb. Date 2026-12-02. Platform: Windows 11.

## 1. Summary

Result: **PASS** with notes. All 10 acceptance criteria pass, except that 5 (Word output) was not run and is not testable here.

- az104 suites (existing 5 files + my new file): 69 tests, 66 pass, 0 fail, 3 skipped (all 3 skips need `AZ104_PYTHON`, which is not set).
- New file `tests/az104-portal-qc.test.mjs`: 19 tests, 19 pass.
- `node exam_apps/az-104/source/build.mjs --check`: "index.html is up to date." exit 0.
- Wider suites (task 4): 190 tests, 184 pass, 5 fail, 1 TODO. None of the 5 failures is a defect in this branch's product code. See section 4.
- Not testable here: Word output (criterion 5), a live portal check of any click path.

## 2. Acceptance criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Valid JSON, build and `--check` pass, az104 tests pass | Pass | `--check` exit 0. `node --test` on the 5 az104 files: 50 tests, 47 pass, 3 skip, 0 fail. With my file: 69 / 66 / 0 / 3. |
| 2 | Portal step shape; build fails on empty or non-string portal, and on brk portal present but empty; portal steps not counted by `labKeys` | Pass | `tests/az104-portal.test.mjs` tests 1 to 3 pass (empty, whitespace, 5, null, array all rejected). My test 9b runs the real `labKeys` from app.html on base and new data and gets identical keys. |
| 3 | Every run of consecutive cmd steps in a Build part is followed by a portal step; every brk has a portal string | Pass | My tests 3a, 3b, 3b2. 170 portal steps in the new file. 50 brk items, all start with "Portal: " or "No portal route" (3 are "No portal route"). Exclusions applied: `az login`, `az account show`, `Get/New/Register/Set/Remove-Az*`, `az bicep`, sudo/nc/getent/ping, KQL table lines. Only 2 cmd runs were excluded in data (lab 0 `Get-AzContext`, lab 2 `az account show`). Whether the portal text covers both "to try it" and the fix: read by hand for the brk items I sampled (lab 3, 9, 12 and others); they say "To cause it ... To diagnose ... To fix". |
| 4 | Labs tab shows each portal step with a "Portal:" label, no checkbox, brk shows a Portal line, all escaped | Pass | My tests 4a, 4b, 4c on the built index.html. The built LABS equals labs.json. Lab 12 renders `<li class="portal"><b>Portal:</b> ...` with no `<input>` or `<label>`, and `>` is rendered as `&gt;`. Lab 12 has one brk Portal line per brk item. Every lab has one checkbox per non-portal step plus cleanup. `tests/az104-portal.test.mjs` test 5 shows `<b>x</b>` is escaped. |
| 5 | `labs.docx` contains portal paragraphs when `AZ104_PYTHON` is set | Not testable here | `AZ104_PYTHON` is empty. The python-docx test is skipped. See section 5. |
| 6 | Safety scan; `rg-az104-lab` and `East US 2` unchanged outside new text; no cleanup changed | Pass | My tests 6f (all of them) and 8e. 22/3389: 29 portal strings mention them. I read each by hand. Every one is "Public inbound ports: None", "never add an allow rule", "never Any or the internet", a Deny rule, a Run Command `nc ... 22` test, an IP flow verify on port 22, or the lab 9 Allow-SSH rule whose source is the group `asg-web`. Lab 11 Allow-Web is port 80 only (existing lab design). No string tells the learner to allow 22 or 3389 from Any or the internet. All 7 portal VM creates (labs 0, 5, 6, 9, 10, 11, 12) say Public inbound ports None, and the Networking step that follows says Public IP None. Resource group numbers all match their own lab. "West US" appears only in lab 3, where the base lab already uses `westus` as the denied region. Cleanup arrays deep-equal base in all 13 labs. |
| 7 | UNCONFIRMED items carry "check the current portal" | Pass | My test 7g prints a table (below). Hand reading: every flagged topic has the phrase in the same string, or in the paired portal step for the same action (see notes). |
| 8 | Existing cmd, prose and brk text byte-for-byte unchanged | Pass | My test 8c: after removing portal steps and `brk.portal`, the new file is deep-equal to the base and `JSON.stringify` is identical, for all 13 labs. Test 8d: the base had no portal content. |
| 9 | Every `b-` and `c-` key maps to the same text as at base; per-lab totals unchanged | Pass | My test 9: all keys in the same order, same text at each key, more than 100 keys. Test 9b: real `labKeys` from app.html. |
| 10 | No new external links; all links learn.microsoft.com | Pass for new links | My test 10: the list of http/https URLs in labs.json is identical to base (no new link of any kind), and portal text has none. Note: the file already had non-learn links at base (for example `https://aka.ms/ssprsetup`, `https://microsoftlearning.github.io/...`) and app.html has a github.com link; these are not from this branch. The only `http://` in portal text is `http://<ip>` in lab 11 (browse to your own load balancer address), which is not a link. |

Also checked: changed-file list (`git diff --name-status -M 2e5a4cb...HEAD`) is labs.json, make_docs.py, index.html, app.html, build.mjs, `tests/az104-portal.test.mjs`, the plan, and the run folder. Every file is named by the plan. No deleted files, no renames, no declared moves.

### 7g spot-check table (from test output, plus hand reading)

| Topic | Portal strings found | Phrase present |
|---|---|---|
| Subnet outbound label | 13 (labs 0, 5, 6, 7, 9, 10, 11, 12) | all |
| NIC network security group None | 8 (labs 0, 5, 6, 9, 10, 11, 12) | all |
| Entra group Reprocess | 1 (lab 1) | yes |
| VM Operator action list | lab 2 | yes. My regex also matched Run Command strings that say "Virtual Machine Contributor"; those are not the VM Operator topic. |
| Blob-level SAS | lab 4, 3 strings | The phrase is in the second of the two paired steps ("A blob-level Generate SAS action is not stated on Learn, check the current portal"), not in the first (the container path). |
| SMB Connect blade | lab 5 | yes (the lab 5 brk[2] hit is the "No portal route" string; not the blade) |
| Cloud-init field label | lab 11 | yes. Lab 12 parts[6] only mentions cloud-init in passing about restore. |
| Heartbeat or Perf tables | lab 12 | yes in the alert step; the following Actions step only repeats "the alert stays silent" |
| Vault soft delete | lab 12 | yes ("Learn pages conflict ... Check the current portal"); no step says to disable soft delete. Lab 5 file-share soft delete is a different feature. |

## 3. Failures

None for the acceptance criteria. Two of my own first-draft tests failed because of test mistakes (a VM-create check that looked at one string instead of the two paired steps, and the lab 3 "West US" deny test). I fixed the tests, not the product.

## 4. Wider suites (task 4)

Command: `node --test tests/qc-build-edge.test.mjs tests/qc-static.test.mjs tests/qc-final.test.mjs tests/site.test.mjs tests/infra.test.mjs tests/devsite.test.mjs`
Result: 190 tests, 184 pass, 5 fail, 1 TODO "not ok" (test 98, marked TODO in the test, not a failure). The numbers differ from the "54, 72, 73" you mentioned; the numbering depends on the file order. Failures:

| Test | File | Message | Cause |
|---|---|---|---|
| 32 "dist hygiene when a build exists" | tests/infra.test.mjs:153 | `AssertionError: 'dist\\search.js'` | Environmental (Windows). `relative()` returns backslashes, but the regex expects `dist/search.js`. Not touched by this branch. |
| 38 "QC edge: a lab folder copies only its top-level .html files" | tests/qc-build-edge.test.mjs:102 | actual `'mylab\\extra.html'`, expected `'mylab/extra.html'` | Environmental (Windows path separator). |
| 56 "QC placeholder guard: warns and exits 0 by default" | tests/qc-build-edge.test.mjs:185 | Output has `portfolio\\index.html`, regex expects `portfolio\/index\.html` | Environmental (Windows path separator in the Astro warning). |
| 57 "QC placeholder guard: FAIL_ON_PLACEHOLDER=1 fails the build" | tests/qc-build-edge.test.mjs:192 | Same: backslash in the page name | Environmental (Windows). |
| 34 "every top-level lab .html is copied to dist byte-for-byte" | tests/infra.test.mjs:179 | `az-104/index.html` (assert.ok false, "not byte-identical") | **Caused by this branch, but only as a stale local build.** `dist/exam_apps/az-104/index.html` is dated Dec 1 and equals the base-commit index.html byte for byte (`git show 2e5a4cb:exam_apps/az-104/index.html` vs dist: identical). This branch changed `exam_apps/az-104/index.html`, so the old `dist/` copy no longer matches. `dist/` is untracked and ignored. A fresh site build would refresh it and this test should pass; I did not rebuild (not allowed) and could not confirm. |
| 98 (TODO) site.json tag containing "\|" | tests/site.test.mjs | marked `# TODO Low` in the test | Known and deliberate; not a failure. |

The Astro site build in tests 56 and 57 itself ran and completed; only the path-separator text differs.

## 5. Word output

`AZ104_PYTHON` is not set, so `labs.docx` was not generated and the python-docx test was skipped. The Word output was NOT run. My reading of `docs/study/az-104/make_docs.py` (diff against base):

- `add_portal(document, text, style)` makes one paragraph, adds a bold run "Portal: ", then calls `add_inline` with the text. `add_steps` calls it for a `{"portal": ...}` step before the old `cmd` branch, so portal steps are never treated as code (the old branch would have raised a KeyError on `step["cmd"]`).
- In `add_lab`, each brk item gets a Portal paragraph (if `pair.get("portal")`) after the Cause line and before the "Fix it" section. The portal text covers both causing and fixing, so it sits in the first section only.
- `add_inline` turns `https://` text into hyperlinks. No portal text contains a link, and `http://<ip>` is not matched by the pattern, so it stays plain text.
- The code looks correct, but I could not confirm it renders.

## 6. Portal text read against the Recon files (task 5)

I read 25 portal strings: labs 0 (steps p0s6, p2s3), 1 (p1s5), 3 (p0s3, p1s4, brk[1]), 5 (p0s7, p2s5, p2s6, p2s12, p4s2, p4s6), 6 (p1s3, p4s4), 8 (p0s7, brk[0]), 9 (p0s11, brk[1]), 10 (p3s8), 11 (p0s3, p0s11, p1s7, p1s14), and 12 (p1s4, p1s7, p4s8, all 6 brk items). I compared each click path, label and value with `recon/01` to `05`. Nearly all match, and the unconfirmed ones say "check the current portal". Findings:

1. **Lab 12, brk[0] (silent/missing alert), text "such as Average Percentage CPU > 90 on an idle VM".** The value 90 is not in recon/05 (`05-lab-12.md` lines 17 to 21, alert rule). The lab's own CLI uses 70. It is an example number the developer made up. Low severity, not misleading. Suggest "such as a threshold the VM never reaches" or use the lab's own value.
2. **Lab 5 p2s12 (Run Command), "sudo apt update && sudo apt install -y cifs-utils".** `recon/02-labs-3-5.md` line 47 gives `sudo apt update` and `sudo apt install cifs-utils` without `-y`. The `-y` flag is an addition (needed because Run Command cannot answer prompts). Low severity, accurate in practice, not in recon.
3. **Lab 11 p1s14 and lab 12 p4s8**: these quote `#cloud-config`, `packages:` and a `Heartbeat | where TimeGenerated > ago(5m)` query. Both quote text that already exists in the base labs.json (the lab's own cloud-init step and `az monitor scheduled-query` step), so they are not invented. My test 15 checks this.

No other invented or misleading text found in the sample. The recon conflict on vault soft delete is reported honestly in lab 12 text ("Learn pages conflict ... Check the current portal") and no step tells the learner to disable soft delete. Items I checked and found in recon: lab 0/5/8 resource group create ("Go to resource group", recon/01 line 15), auto-shutdown (recon/01 C5), Preview features EncryptionAtHost (recon/03 line 6), policy assignment (recon/02 line 8), subnet outbound (recon/01 C3), Entra user and global location (recon/01 line 39), 14-day soft delete and Delete Backup Data (recon/05 lines 33 to 37), Classic file shares (recon/02 lines 5, 44, 50).

## 7. What I could not test

- Word output (criterion 5): `AZ104_PYTHON` not set, nothing run.
- No click path was checked in a live portal (plan lists this as an extra, not built).
- Wider test 34 after a fresh site build (I may not rebuild).
- A browser view of the Labs tab (layout and the `li.portal` CSS look); I tested the rendered HTML only.
- Whether each portal string is factually right today; I can only compare against the Recon files.

## 8. Test files added or changed

- Added: `tests/az104-portal-qc.test.mjs` (19 tests, node:test; reads the base copy only through `git show 2e5a4cb:...`, read-only).
- No other file changed. `git status` shows only that file untracked.

PASS
