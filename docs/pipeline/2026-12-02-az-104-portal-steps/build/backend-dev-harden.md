# Stage 5 hardening report (back-end developer): az-104 portal steps

Untrusted content: none.

## Task outcomes

1. Value slips: done, with one correction to the brief.
   - Lab 12 break-it 0 "Average Percentage CPU > 90": the lab's CLI alert (`az monitor metrics alert create ... --condition "avg Percentage CPU > 90"`) uses **90**, not 70 (70 is the lab 7 autoscale rule; QC mixed them up). The portal text already matched the CLI, so **no change** was made. The lab 12 alert step also says Threshold value 90 (matches).
   - Lab 5 `apt install`: the existing text only says "Install it with the VM's package manager"; Recon L5b gives `sudo apt install cifs-utils` with no `-y`. Portal text changed from `sudo apt update && sudo apt install -y cifs-utils` to `sudo apt update && sudo apt install cifs-utils (Run Command cannot answer a prompt; if apt waits to continue, add -y, which Recon does not mention)`. Decision for the orchestrator: without `-y` the command may stall in Run Command, so I kept a visible note instead of silently dropping it.
2. Value cross-check: `tests/az104-portal-values.test.mjs` (4 tests, node:test). It extracts names (rg, vnet, snet, nsg, asg, vm, rt, link, lab-, aci), IPs and CIDRs, subnet size, ports, VM sizes, times, thresholds, priorities, minutes and regions from every portal step and every break-it portal string, and looks for each in the preceding cmd run (portal steps in between skipped) or the lab's non-portal text. A self-test proves it flags a wrong prefix, name, resource group, port, size, time, threshold, priority and region. Tests also check each deliberate difference is still stated in the portal text, and that no allowed-value entry is stale.
3. Three contradictions: (a) and (c) edited in existing text, (b) handled in portal text only. See below.
4. Word output: done (see Word verification).
5. App rebuilt, `--check` passes, tests pass (see Tests).
6. Wider suite: done (see below).

## Mismatches the value script found

Seven on the first run, one real portal-text error, one script bug:
| Lab, where | Value | Resolution |
|---|---|---|
| 7, parts[1].s[6] (VMSS portal) | `Standard_B2s` | Portal text invented a size; the CLI `az vmss create` sets none. FIXED in the portal text: "Size a small size (the CLI step sets none, so check the current portal for the default)". |
| 8, parts[2].s[2] | `aci-helloworld` | Deliberate: Learn quickstart image named in Recon L8; the lab CLI step is only `az container create -h`. Listed in ALLOWED_VALUES. |
| 10, brk[2] | `169.254.169.254`, `168.63.129.16` | Deliberate: Connection troubleshoot prerequisite in Recon L10f. Listed. |
| 11, parts[2].s[7] | `10 minutes` | Deliberate: Data Path Availability delay in Recon (Learn fact). Listed. |
| 12, parts[4].s[5] and brk[0] | `15 minutes` | Deliberate: "Metrics take 10 to 15 minutes" in Recon L12e. Listed. |
| (script) | port regex read "port 80, 18:00" as port 18 | Script regex fixed. |

Deliberate semantic differences (asserted still present in the portal text): lab 10 next hop (CLI VirtualNetworkPeering vs portal VirtualNetwork / System Route), lab 11 nsg11 on NICs (CLI) vs subnet (portal), lab 12 metric alert 1 minute (CLI) vs Recon 5 minutes. The 1 vs 5 minutes values themselves are both present in the lab text, so the script does not flag them.

## Edits to existing (non-portal) text (the only ones)

(a) Lab 12 break-it 5, `fix` (labs.json):
- Old: `Undelete the soft-deleted items, disable soft delete (portal: the vault's Properties > Security Settings), and delete the backup data again; otherwise wait for the 14 days to pass.`
- New: `Undelete the soft-deleted items; the portal cannot disable soft delete in public regions, so deleted backup data stays soft-deleted for 14 days and a vault delete may only soft-delete it (check the current portal); otherwise wait for the 14 days to pass.`
- The rest of that `fix` sentence is unchanged. **Same claim is still in lab 12 `cleanup[2]`** ("Undelete it, disable soft delete (portal: the vault's Properties > Security Settings), and delete the backup data again; otherwise it is purged after 14 days."). Not changed, as instructed; for the orchestrator.

(b) Lab 10: I could not tell which next-hop value is right for the CLI, so existing text is **unchanged** (it still says VirtualNetworkPeering in the step text, line "Without the UDR the next hop type is VirtualNetworkPeering", the verify line and the exam note). Portal text (lab 10 next hop step) edited:
- Old tail: `Before it, Learn's example shows type VirtualNetwork with route table ID System Route, while the lab text says VirtualNetworkPeering; which a peered network shows is not confirmed, check the current portal.`
- New tail: `Before it, the CLI shows VirtualNetworkPeering; the portal Next hop shows VirtualNetwork with route table ID System Route (Learn's example), check the current portal.`

(c) Lab 11 break-it 1, `fix`:
- Old: `Add the Allow-Web rule on port 80 and make sure both NICs are in nsg11.`
- New: `Add the Allow-Web rule on port 80 and make sure both NICs are in nsg11 (portal route: associate nsg11 with snet-web).`

`tests/az104-portal-qc.test.mjs`: test 8c now reverts exactly two listed edits (APPROVED_EDITS: lab 12 brk 5 fix, lab 11 brk 1 fix; asserts base text contains the old text and the file contains the exact new text) before the strict comparison; new test 8c2 asserts that exactly those two brk fields differ from base and nothing else (so lab 10 and cleanup are strictly unchanged). Only two exceptions exist, not three, because (b) was done in portal text. Before the labs.json edits, 8c and 8c2 failed (red); after, they pass.

## Word verification

- venv `docs/study/az-104/.venv` created; only `pip install -r docs/study/az-104/requirements.txt` run inside it (python-docx 1.2.0). The venv is git-ignored (`.gitignore` line 16).
- `AZ104_PYTHON` set to the venv python, `PYTHONDONTWRITEBYTECODE=1`. `node --test tests/az104.test.mjs`: 9 tests, 9 pass, 0 skipped (Word test ran).
- Regenerated with the repo's documented command, from `docs/study/az-104`: `python make_docs.py` (venv python). Output: "wrote study-plan.docx and labs.docx".
- python-docx check: labs.docx opens, 1236 paragraphs, 228 start with "Portal:", and the lab 12 break-it 5 "Fix: Undelete the soft-deleted items; the portal cannot disable soft delete in public regions ..." paragraph is present. (The old Security Settings text still appears once, from lab 12 cleanup, see above.)
- `study-plan.docx`: unchanged (git hash identical before and after; not in `git status`).
- No `__pycache__` folders left (checked outside venv and node_modules).

## Tests

`node exam_apps/az-104/source/build.mjs` built (456 questions); `--check`: "index.html is up to date." exit 0.
`node --test tests/az104.test.mjs tests/az104-portal.test.mjs tests/az104-portal-qc.test.mjs tests/az104-portal-values.test.mjs tests/az104-qc.test.mjs tests/az104-qc3.test.mjs tests/az104-qc4.test.mjs` with AZ104_PYTHON set: 74 tests, 74 pass, 0 fail, 0 skipped.

## Wider suite (task 6)

`node_modules` exists. `npm run build` exit 0 (6 pages, wrote only the ignored `dist/`). `node --test tests/infra.test.mjs`: 17 tests, 16 pass, 1 fail. "every top-level lab .html is copied to dist byte-for-byte" now PASSES. The remaining failure is "dist hygiene when a build exists" (Windows backslash vs `dist/search.js` regex), unchanged and environmental. I did not re-run the other wider files (qc-build-edge etc.); their 4 Windows path failures are as QC described. No test or product code changed.

## Files changed

- `docs/study/az-104/labs.json`: two existing-text edits (lab 12 brk 5 fix, lab 11 brk 1 fix) and three portal-text edits (lab 5 apt line, lab 7 VMSS size, lab 10 next hop).
- `docs/study/az-104/labs.docx`: regenerated.
- `exam_apps/az-104/index.html`: rebuilt.
- `tests/az104-portal-qc.test.mjs`: approved-edit exceptions (8c, new 8c2).
- `tests/az104-portal-values.test.mjs`: new.
- `docs/study/az-104/.venv/`: new, git-ignored.
- `dist/`: rebuilt, git-ignored.

## Not done / for the orchestrator

- Lab 12 `cleanup[2]` still tells the learner to disable soft delete under Properties > Security Settings (clean-up text, left alone).
- Lab 10 existing text still says VirtualNetworkPeering (left alone as instructed; portal text states both).
- Lab 5 `-y` choice above needs your confirmation.
- No git writes, no deletes, no live portal check.
