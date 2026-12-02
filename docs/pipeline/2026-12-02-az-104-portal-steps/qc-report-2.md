# QC report 2: az-104 portal steps (after hardening, size Small)

Untrusted content: none.

Branch plan/az-104-portal-steps, base 2e5a4cb. No product code, test, or git change was made by QC. One scratch script outside the repo was used (scratchpad), nothing committed.

## Summary

Counts: 10 criteria, 10 pass (criterion 4 and 7 with caveats, see Findings), 0 fail, 0 not testable. Findings are cosmetic or wording; none breaks a criterion.

Result: PASS (with 3 findings for the orchestrator).

## Checklist (plan section 7)

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | JSON valid, build and --check pass, az104 tests pass | Pass | `AZ104_PYTHON=docs/study/az-104/.venv/Scripts/python node exam_apps/az-104/source/build.mjs --check` prints "index.html is up to date." exit 0. `node --test` on the 7 az104 files: tests 74, pass 74, fail 0, skipped 0. The Word test "make_docs.py output re-opens in python-docx" ran (ok 74), not skipped. |
| 2 | portal step shape and build validation | Pass | Covered by tests/az104-portal.test.mjs (in the 74 passing). labs.json parses; 170 portal steps and 50 brk portal strings, all non-empty strings. |
| 3 | Every cmd run followed by portal step; every brk has portal | Pass | tests/az104-portal.test.mjs sequence test passes (in 74). |
| 4 | Labs tab shows portal steps with "Portal:" label, escaped | Pass (caveat) | app.html line 738 renders `<li class="portal"><b>Portal:</b> esc(...)`, brk line 748 likewise; escaping test passes. Caveat: portal steps are a hint line with no checkbox, not "their own checklist item" as the criterion words it; this matches the build notes and the approved prototype, so not failed. |
| 5 | labs.docx contains portal paragraphs; Word test passes | Pass | python-docx (read only) opens labs.docx: 1236 paragraphs, 228 start with "Portal:". labs.json has 170 steps + 50 brk = 220. 228 vs 220 is explained: 8 existing paragraphs already began "Portal:" (see Findings 1). A lab 12 break-it Portal paragraph (the "Portal: To see it, delete the backup data ..." line) and a lab 5 portal paragraph (Storage account > Data storage > Classic file shares ...) are present. study-plan.docx hash 35ddccfcee858be596b1aa548aa68a77d04b3295 at HEAD and at 2e5a4cb (git hash-object): identical. |
| 6 | Safety scan; rg-az104-lab / East US 2 unchanged; cleanup unchanged | Pass | Scan of all 220 portal strings plus the two edited fixes: 0 non-ASCII; no Allow rule or instruction for 22 or 3389 from Any/Internet (every 22/3389 hit is "never add an allow rule", "Port 22 only inside the VNet", an asg-web-to-asg-app rule, Bastion, or Deny). The Any hits are the lab 11 Allow-Web rule on port 80, a Deny, and outbound rules. All 7 VM-create portal steps say "Public inbound ports: None (the Learn quickstart opens 22 and 80, do not copy that)" and "Public IP None". All 13 `cleanup` arrays equal to base (node snippet: true). |
| 7 | UNCONFIRMED Recon items carry "check the current portal" | Pass | Spot-read hardened items (lab 5 NIC NSG None, lab 7 size, lab 10 route None and next hop, lab 12 soft delete): all say "check the current portal". tests/az104-portal*.test.mjs also cover this. |
| 8 | Existing cmd, prose and brk text byte-for-byte unchanged | Pass, with exactly two approved edits | One-off node snippet: strip portal steps and brk.portal from each lab, deep-compare with `git show 2e5a4cb:docs/study/az-104/labs.json`. Differences: only `lab11.brk.1.fix` and `lab12.brk.5.fix`. Nothing else, and the lab 10 existing text is unchanged. |
| 9 | b- and c- keys and step totals unchanged | Pass | tests/az104-portal-qc.test.mjs key and total comparison against base passes (in 74). Same file count/order confirmed: 13 labs at base and HEAD. |
| 10 | No new external links; all learn.microsoft.com | Pass (caveat) | Compared all http(s) URLs base vs HEAD: one added string, `http://<ip>.` in lab 11 ("browse to http://<ip>"), a placeholder for the load balancer IP, not a link to a site. No new learn or other real URL. |

## Item 3: the two edited existing items

- Lab 12 break-it 5 `fix`. New text: "Undelete the soft-deleted items; the portal cannot disable soft delete in public regions, so deleted backup data stays soft-deleted for 14 days and a vault delete may only soft-delete it (check the current portal); otherwise wait for the 14 days to pass." Rest of the sentence unchanged. It matches recon/05 L12i (line 37: secure-by-default says soft delete cannot be disabled in the portal in any public region; "safe plan: delete backup data, then wait 14 days or delete the vault (which may only soft-delete it)"). It does not tell the learner to disable soft delete. It does not contradict the portal text. It is a minimal, single-clause replacement. Acceptable.
- Lab 11 break-it 1 `fix`. New text adds only "(portal route: associate nsg11 with snet-web)" after "make sure both NICs are in nsg11". It resolves the CLI-vs-portal difference (portal attaches nsg11 to the subnet) and matches the portal text. Minimal edit. Acceptable.

## Item 4: hardening changes judged against Recon

- Lab 5 `-y`: Recon L5b gives `sudo apt update` and `sudo apt install cifs-utils` with no `-y`. The "if apt waits to continue, add -y" note is not in Recon, so strictly it is a general statement, not recon-sourced. It is true general knowledge (Run Command cannot answer a prompt), harmless, and conditional, so I judge it acceptable. But it is worded for the pipeline, not the learner: "which Recon does not mention" (see Finding 2).
- Lab 7 VMSS size: now "Size a small size (the CLI step sets none, so check the current portal for the default)". Recon says the size Standard_B2s is UNCONFIRMED. The new text invents no value and says to check the portal. Acceptable.
- Lab 10 next hop: "Before it, the CLI shows VirtualNetworkPeering; the portal Next hop shows VirtualNetwork with route table ID System Route (Learn's example), check the current portal." Recon line 38 says VirtualNetwork with route table ID "System Route". Matches Recon, hedged with "check the current portal". Acceptable. The existing lab text still says VirtualNetworkPeering (unchanged on purpose).
- Lab 12 break-it 5 fix: matches Recon, see above.
- Lab 12 `cleanup[2]` (report only, unchanged, equal to base) still says, verbatim: "A vault cannot be deleted while it holds protected items, backup data, soft-deleted data or registered storage accounts. The deleted item is now soft-deleted. Undelete it, disable soft delete (portal: the vault's Properties > Security Settings), and delete the backup data again; otherwise it is purged after 14 days. Check what is left: az backup vault list-soft-deleted-containers -g rg-az104-lab12-vault --name <vault-name> --backup-management-type AzureIaasVM. The CLI path covers Azure VM backups only." Per Recon this step is probably obsolete, so the clean-up text now disagrees with the edited break-it fix. Plan section 9 Q3 already lists it as a follow-up.

## Item 6: wider site tests

`node --test tests/infra.test.mjs tests/qc-build-edge.test.mjs tests/qc-static.test.mjs tests/qc-final.test.mjs tests/site.test.mjs tests/devsite.test.mjs`: tests 190, pass 185, fail 4, skipped 0 (plus one test marked TODO that is not counted as failing).

| Failing test | Message | Judgement |
|---|---|---|
| dist hygiene when a build exists (infra) | AssertionError, value `'dist\\search.js'` | Environmental: backslash path vs forward-slash regex. Not caused by this branch. |
| QC edge: a lab folder copies only its top-level .html files | actual `mylab\\extra.html` vs expected `mylab/extra.html` | Environmental: Windows path separator. |
| QC placeholder guard: warns and exits 0 | regex expects `portfolio/index.html`, output has `portfolio\index.html` | Environmental: path separator. |
| QC placeholder guard: FAIL_ON_PLACEHOLDER=1 | same regex mismatch | Environmental. |

None touches az-104. The infra test "lab .html copied to dist byte-for-byte" passes. The git tree is clean after the runs, and no __pycache__ appeared under tests.

## Findings

1. Word paragraph count: 228 "Portal:" paragraphs against 220 expected (170 + 50). Checked: 216 begin "Portal: Portal:" (doubled label) and 12 begin "Portal:" once; of those 12, 4 are new "No portal route" strings (so 220 new in total) and 8 are existing text that already began "Portal:" (for example "Portal: Subscriptions > ... Budgets > Add" in cleanup or fix paragraphs). The new-string count matches; the raw 228 only differs because of the 8 existing paragraphs. Not a failure.
2. Doubled label: every portal string in labs.json already begins "Portal: ", and both make_docs.py (bold "Portal: " label) and app.html (`<b>Portal:</b>`) add another label. The Word file shows "Portal: Portal: Storage account > ..." (seen in lab 5, lab 12). The app output has the same doubling. Cosmetic, but visible on every one of the 220 items; likely missed because the tests check for the prefix only. The learner-facing wording also leaks pipeline jargon in two places: "which Recon does not mention" (lab 5) and "is not in Recon" (lab 8 or nearby, labs.json line 1647). Learners do not know what "Recon" is.
3. Lab 12 clean-up still disagrees with the edited break-it fix (see item 4). Known and logged in the plan as follow-up.

## Not tested

- Real Azure portal behaviour (no live portal access): all portal wording is checked only against Recon, not the live portal.
- No browser rendering check of the Labs tab (text and HTML source only).

## Test files added or changed by QC this round

None. (Existing tests ran; one-off script in the scratchpad only, not in the repo.)

PASS
