Untrusted content: none

# QC report, round 5 (narrow re-check after SEC-013 fix, commit b977813)

## Summary
PASS. 6 checks passed, 0 failed, 0 not testable here. No test files added or changed; no product files touched (git status clean after all runs).

## Checklist
| # | Item | Test | Result | Evidence |
|---|---|---|---|---|
| 1 | Only Lab 2 text changed in labs.json | manual: `git diff -U0 9b75ea4..HEAD -- docs/study/az-104/labs.json` | Pass | 3 hunks, all inside Lab 2: (a) line 300-302 "Build: prove a denied action" step text now says check identity first, command `az account show`, then a new step plus `az tag update --resource-id ".../resourceGroups/rg-az104-lab02" --operations Merge --tags env=lab`; (b) line 316 verify item now "As Lab User (confirmed with az account show), the tag change on the group is refused with an authorization error."; (c) lines 330-331 break/fix `sym` and `cause` reworded (tag change goes through; cause now also says you may still be signed in as yourself). No cost, price, other lab, or other command hunks. |
| 2 | No `az group delete` outside clean-up; clean-up order intact | manual: parsed labs.json, counted `az group delete` per lab in `cleanup` vs the rest | Pass | Labs 0-11: 1 in clean-up, 0 elsewhere. Lab 12: 2 in clean-up, 0 elsewhere. Lab 2 clean-up still ends with the group delete. Lab 12 clean-up order unchanged: alerts/diagnostics, backup protection disable, soft-delete handling, registered items, vault delete, rg-az104-lab12 delete, then rg-az104-lab12-vault delete. Diff touched nothing in Lab 12. |
| 3 | labs.docx reproducible and matches labs.json; embedded labs equal; build check | manual + tests | Pass | `make_docs.py --out-dir` run twice into separate scratch folders: both labs.docx SHA256 9C37F13F...25042, identical to committed docs/study/az-104/labs.docx; study-plan.docx also identical in both runs and to the repo copy (05B346D8...). Committed docx XML contains `az tag update` and "confirmed with az account show" and no "deleting the group must be refused". `node exam_apps/az-104/source/build.mjs --check` prints "index.html is up to date.", exit 0 (build.mjs lives in source/, not exam_apps/az-104/). Embedded labs == labs.json is asserted by tests/az104-qc3.test.mjs "the labs inside index.html equal docs/study/az-104/labs.json" (passes). |
| 4 | Lab 2 coherent | manual read of Lab 2 in full | Pass | Build: Reader assignment, custom role, then denied-action step. Break: "not denied" case now refers to tag change and az account show. Fix: remove broader assignment (unchanged, still correct). Verify and break rows both say tag change. Nothing references the removed delete step; "If the CLI asks you to confirm a delete" line is gone. Cost line present ("Free ... No compute"). Clean-up present (assignments, custom role, Lab User, group delete). Exam list says Contributor can apply tags, consistent with tag write needing more than Reader. Wording note (not a failure): "must be refused ... with an authorization error" is stated generically, with no quoted error text, so no unverified error text is claimed as fact. The role-assignment-failure break row still carries the "Exact error wording is not verified" caveat. |
| 5 | Test counts | `node --test tests/az104.test.mjs tests/az104-qc.test.mjs tests/az104-qc3.test.mjs tests/az104-qc4.test.mjs tests/site.test.mjs` (AZ104_PYTHON set) | Pass | tests 87, pass 87, fail 0, cancelled 0, skipped 0. |
| 6 | Safety scan of labs.json | manual regex scan | Pass | Emails 0; GUIDs 0 (subscription id is the `<your-subscription-id>` placeholder); secret patterns (password=, secret=, sig=, AccountKey, sv=) 0; every mention of ports 22/3389 is a prohibition or check ("no inbound 22 or 3389 from Any or Internet", "never open 22 to Internet", a 22 rule from an ASG to an ASG); only `--force` hit is a Bicep decompile note (line 895), not an auto-confirm on a delete; no `--yes`/`-y`. |

## Failures
None.

## Test files added or changed
None.
