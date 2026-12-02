# Step B1 report (developer): portal routes for labs 0 to 4

Untrusted content: none.

## Labs done and counts
Edited only `docs/study/az-104/labs.json` (labs 0-4) plus the rebuilt `exam_apps/az-104/index.html`. Existing steps, cmd, cleanup, verify, prereq, exam and brk sym/cause/fix are unchanged: after stripping the new portal steps and brk.portal keys, the file equals the base version (checked).

| Lab | Portal steps added | brk portal strings |
|---|---|---|
| 0 | 7 | 4 |
| 1 | 6 | 3 |
| 2 | 8 | 4 |
| 3 | 10 | 2 |
| 4 | 12 | 4 |
| Total | 43 | 17 |

Placement notes: portal steps sit right after each run of cmd steps. Labs 1-4 pre-flight (`az account show` + `Get-AzContext`) got a Subscriptions portal step because their prose gives no portal route; lab 0 pre-flight (az login, account show) got none because its prose already names Subscriptions; `az account set -h` got a Settings > Directories + subscriptions step. Lab 2 part 3 `az account show` (single cmd) got none (excluded; prose already says private window sign-in). Lab 3 pre-flight run (group create + provider register) has two portal steps. Lab 3 part 2 has two portal steps after the storage create (policy assignment recap, then the create); the assignment recap sits after the CLI step because the rule is "after the run".

## "No portal route"
- Lab 0 brk 1 (no budget email, "wait a day"): waiting a day and checking spam happen outside the portal.
No other place.

## "check the current portal" and the Recon item it maps to
- Subscriptions step (labs 1-4) and lab 0 Settings step: C1 "Subscription equals all" filter not named.
- Lab 0 subnet outbound (vnet step): C3 label of Default outbound access / private subnet checkbox and enabling value. Intent written in words (do not make it a private subnet, leave Default outbound access enabled).
- Lab 0 VM networking: C4 NIC network security group None option unconfirmed; text also says never add an allow rule for 22 or 3389. Public inbound ports None and Public IP None are stated plainly (confirmed).
- Lab 0 brk 0: error text unconfirmed (existing text says so); brk 3: L0b "Standard BS Family" label and East US 2 filter, and the quota-increase button (not in Recon).
- Lab 1 user create: L1a "Usage location" label (Settings on Properties tab); object ID location (not in Recon, two steps); group object ID location (not in Recon).
- Lab 1 brk 0: Remove button name for group member (not in Recon). brk 1: L1d usage location label and per-group Group > Licenses > Reprocess path. brk 2: L1c trial note and where to start a trial.
- Lab 2 custom role: L2b "Start from JSON" file choosing (not in Recon) and VM Operator list (the Learn portal article shows only Billing Reader Plus; step says to copy the CLI-article example as the existing prose does). Tag step: L2d error text. brk 0: L2a/L2c error wording (not quoted). brk 1: L2c role-still-assigned error text. brk 3: editing an existing custom role click path (not in Recon).
- Lab 3: provider register click path (not in Recon); L3b Parameters tab for the single policy, and whether the block shows at validation or deployment; error text (not quoted); L3d Tags click path (Recon: no portal steps on the tag page); L3e editing enforcement mode on an existing assignment.
- Lab 4: ZRS in East US 2 (said "confirm in the dropdown", not tagged with the phrase, per Recon wording); L4c Archive tier (separate page); L4e overwritten-blob restore (two places); L4f blob-level Generate SAS (container route used); L4g existing-account blade wording and the Add your client IP checkbox; brk 2 revoke delegation keys has no portal click path in Recon.

Not tagged with the phrase because Recon marks them CONFIRMED: C2, C5 (used), L2a, L3a, L3c, L4a/b/c/d paths, L4e enable and list.

## Checks run
- Scratchpad check script `C:\Users\jon\AppData\Local\Temp\claude\D--Personal-Src-jonwitherspoon-com\67599a2a-3085-4194-a953-ccf166f796a4\scratchpad\check.mjs` (every run of consecutive cmd steps, excluding az login, az account show, Get-Az*, New-Az*, az bicep, is followed by a portal step; every brk has a portal string; every portal string starts "Portal: " or "No portal route:"). Red first (45 failures), then after the edit: `OK` with items per lab {0:11, 1:9, 2:12, 3:12, 4:16}.
- `JSON.parse` of labs.json: ok. `node exam_apps/az-104/source/build.mjs`: built (456 questions, LONG 0, nolink 0); `--check`: "index.html is up to date."
- `node --test tests/az104.test.mjs tests/az104-portal.test.mjs`: 14 tests, 13 pass, 0 fail, 1 skipped (the Word test, AZ104_PYTHON unset).
- Word count: every string is about 90 words or fewer; the longest brk portals (lab 3 brk 0, lab 4 brk 1) are around 90-100 words because a brk item holds cause, diagnosis and fix in one string.
- Safety scan on my text: only mention of 22/3389 is "never add an allow rule for 22 or 3389" and "the Learn quickstart opens 22 and 80, do not copy that". Names stay rg-az104-labNN and East US 2 (West US appears only as the region the deny policy must refuse, matching the CLI step).
- Full repo suite not run; step A already reported 5 unrelated failures (qc-build-edge, secrets scan on the recon file).

## Could not do / notes
- Clean-up steps not touched (out of scope).
- Lab 3 deny step: Recon does not confirm the Parameters tab for the single Allowed locations policy; written as "should offer ... unconfirmed".
- `git status` shows only `labs.json` and `exam_apps/az-104/index.html` modified. No git writes, no deletes.
