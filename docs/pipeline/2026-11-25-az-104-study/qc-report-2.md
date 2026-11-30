Untrusted content: none

# QC report, round 2 (narrow re-check after fix 757eee6)

Branch plan/az-104-study, commit 757eee6. Plan: docs/plans/proposed/2026-11-25-az-104-study.md.

## 1. Summary

**Pass.** 9 checks passed, 0 failed, 0 not testable here. Two observations for the orchestrator (not failures, see section 3).

Full run: `node --test tests/az104.test.mjs tests/az104-qc.test.mjs tests/site.test.mjs` with AZ104_PYTHON set gave tests 58, pass 58, fail 0, skipped 0 (the docx read-back tests ran, not skipped).

## 2. Checklist

| Item | Test | Result | Evidence |
|---|---|---|---|
| Every `az vm create` has `--nsg-rule NONE` and blank public IP | tests/az104-qc.test.mjs "every az vm create has --nsg-rule NONE and a blank public IP" | Pass | 10 commands found (labs 0, 5, 6, 9 x2, 10 x2, 11 x2, 12), all comply. Red check: the same rule on the pre-fix labs.json (3331e26) reports 10 of 10 commands lacking `--nsg-rule NONE`, so the test would have failed before the fix. |
| `az vmss create` has blank public IP and `--lb ""` | "every az vmss create has a blank public IP and a blank load balancer" | Pass | Lab 7 command has `--lb "" --public-ip-address ""`. |
| No lab step opens 22/3389 from Any/Internet/* | "no lab command opens 22 or 3389 from Any, Internet or *" | Pass | Scans every `az network nsg rule create` command (Allow, port 22/3389/*): the only one (Lab 9 Allow-SSH-web-to-app) uses `--source-asgs`. Prose check also passes. |
| Lab 12 clean-up order in labs.json | "Lab 12 clean-up order in labs.json" | Pass | Order: stop protection and delete backup data (step 2), undelete and disable soft delete (3), delete vault (5), delete rg-az104-lab12 (6), delete rg-az104-lab12-vault (7). Vault delete precedes both group deletes. |
| Same order in labs.docx (python-docx) | "Lab 12 clean-up order in labs.docx (python-docx read-back)" | Pass | Paragraphs 997 (stop protection), 998 (undelete/soft delete), 1000 (delete vault), 1001, 1002 (groups), in order. |
| labs.docx matches labs.json; generated twice identical | manual: `make_docs.py --out-dir` twice | Pass | SHA256 of both fresh labs.docx and the committed one: 7100EFD52644D709F8E8CDA567066578CFBFECBF0A561ACDD986D8D841E08CC8 (all three equal). |
| Embedded labs in exam_apps/az-104/index.html match labs.json | manual: `node exam_apps/az-104/source/build.mjs --check` | Pass | "index.html is up to date.", exit 0. |
| Test counts | `node --test tests/az104.test.mjs tests/az104-qc.test.mjs tests/site.test.mjs` | Pass | tests 58, pass 58, fail 0, skipped 0. |
| Cost lines no longer say "no rate listed in the research" except intentional | manual: scan `cost` of all 13 labs | Pass with note | Priced items now carry "list price, East US 2, checked 2026-11-30" (Labs 4, 5, 8, 11, 12). Standard Load Balancer says "No Standard Load Balancer rate was verified" (intentional). The phrase remains in 6 labs, see section 3. |
| Changed files vs plan (fix commit) | `git diff --name-status -M 757eee6~1..757eee6` | Pass | Changed: labs.docx, labs.json, exam_apps/az-104/index.html (all plan files), plus pipeline run-folder files build/backend-dev-B-1.md and recon/08-lab-safety-and-prices.md (exempt). No deletes, no renames. |

## 3. Failures and observations

No failures. Observations:

1. `az vmss create` (Lab 7) carries no `--nsg-rule NONE`. This is consistent with the stated fix (vmss gets `--lb ""` and a blank public IP); the vmss command has no load balancer or public IP, so no inbound path exists. I tested vmss against those two flags, not `--nsg-rule`. If you want `--nsg-rule NONE` there too, that is a product change for the developers (and the flag may not exist for vmss; check `az vmss create -h`).
2. The phrase "listed in the research" remains in the cost lines of labs 0 (budget and auto-shutdown), 1 (SSPR / Entra P1 price), 3 (policy, locks, tags), 7 (autoscale), 9 (NSG/ASG/vnet), 10 (peering, private DNS, route table). Most are free or unpriced features, so this may be intended; it is wording that points at an internal "research" document a learner cannot see. The request said only the Standard Load Balancer should stay unverified, so the orchestrator should decide whether these are acceptable. Lab 10 peering in particular has a data-transfer charge and is not priced.
3. Lab 5 and Lab 7 cost lines still say the S1 plan and the ZRS rates were not checked; these are stated honestly in the text.

## 4. Test files added or changed

- tests/az104-qc.test.mjs: added `spawnSync` import and 5 tests (vm create rule, vmss create rule, no 22/3389 from Any/Internet/*, Lab 12 order in JSON, Lab 12 order in docx via python-docx when AZ104_PYTHON is set). Uncommitted.
- Temp scratch files only otherwise (outside the repo: scratchpad red.mjs, temp qc2a/qc2b folders).
