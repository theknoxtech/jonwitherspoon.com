# Step B3 report (developer): portal routes for labs 9 to 12

Untrusted content: none.

## Labs done and counts
Edited only `docs/study/az-104/labs.json` (labs 9-12) plus the rebuilt `exam_apps/az-104/index.html`. After stripping portal steps and `brk.portal` keys, the whole file equals the base commit 2e5a4cb (checked with a script, all 13 labs). Labs 0-8 are unchanged by this step.

| Lab | Portal steps added | brk portal strings |
|---|---|---|
| 9 | 14 | 3 |
| 10 | 16 | 4 |
| 11 | 16 | 4 |
| 12 | 27 | 8 |
| Total | 73 | 19 |

Placement: a portal step follows each run of cmd steps (Subscriptions step after the `az account show` + `Get-AzContext` run; resource group step after `az group create`; one auto-shutdown step after the run of auto-shutdown commands, covering both VMs). Runs that build several things have several consecutive portal steps (vnet, subnet outbound, ASG/NSG, VM basics, VM networking). Extra steps sit after prose steps with no cmd: lab 9 ASG membership and private IP (after prose 3 and 4 of part 2); lab 12 restore and file recovery (after prose 5 and 6 of part 6). Lab 12 part 3 (KQL) has two portal steps after the three query lines (open Logs and run; send the Activity log to the workspace), and no step per query. Lab 11 part 3 (Application Gateway, no cmd) has two read-only portal steps at the end.

## "No portal route"
None. Every cmd run and every break-it item got a real portal route, with unconfirmed parts flagged.
Not given a portal step (excluded by rule): `az login`/`az account show`/`Get-AzContext` beyond the Subscriptions step; the nc, getent and ping lines are covered inside the Run command steps. The `az vm run-command invoke` lines (lab 9 nc, lab 10 getent/ping) DO have a portal step (Run command > RunShellScript), as B2 did, because the command itself is Azure CLI.

## "check the current portal" mapped to Recon
- All Subscriptions steps (9-12): C1 "Subscription equals all" filter.
- Subnet outbound steps (9, 10, 11, 12 and break-its 9 brk 1, 10 brk 3): C3 / L9a label and enabling value of Default outbound access; intent written in words, opposite-of-CLI stated.
- VM networking (9, 10, 11, 12): C4 NIC network security group None unconfirmed; Public inbound ports None and Public IP None stated plainly.
- Lab 9: L9c ASG button wording differs between tutorials; private IP on VM Overview unconfirmed (NIC pages confirmed); L9d Effective security rules on a NIC with a subnet-level NSG (brk 0); L9e regions that lack Bastion Developer (brk 2, not in Recon).
- Lab 10: L10b forwarded-traffic option label, Disconnected demo unreliable and Learn pages conflict (brk 1); L10d next hop type None not shown in Learn's portal steps; L10e before-UDR next hop value (see judgement calls); L10f Connection troubleshoot tab not read directly (brk 2) and route delete / unassociate buttons (brk 2, not in Recon); L10a address space blade (brk 0, not in Recon); brk 3 location of an NSG outbound 443 change (not in Recon).
- Lab 11: L11a cloud-init field label (Advanced tab text box) and NIC NSG None; L11b backend pool VM add method and probe protocol/port/interval fields; L11e cost warning and autoscaling/WAF fields (Application Gateway read only, stops before Create); brk 1 delete control for a rule; brk 2 custom data label and NAT gateway portal steps (not in Recon); brk 3 probe blade and port field.
- Lab 12: L12b diagnostic setting on a VM (Learn uses a key vault in screenshots) and Heartbeat/Perf rows not promised, Azure Monitor Agent outbound for a VM with no public IP not covered; L12c/L12b step: Heartbeat rows (KQL second step); L12d notification type dropdown label; L12e check-every-1-minute not named (Recon names 5), Percentage CPU not named on Learn, log alert setup from Learn's daily-cap example only; L12f scheduling option names; L12g DefaultPolicy name not on page; L12h VM > Operations > Backup > Restore VM path and no-public-IP outbound for file recovery; L12i conflicting Learn pages on soft delete and vault delete (brk 5); brk 0 alert rule list location; brk 1 where a disabled action group shows; brk 2 portal banner for the daily cap (not in Recon); brk 3 diagnostic setting toggle; brk 6 error code in portal text; brk 7 VM list and VM agent location (not in Recon).

## Safety traps
- 22 and 3389 appear only in "never/do not allow" sentences, the Learn quickstart warning, Bastion "inside the VNet only", and as the Run command nc target, IP flow verify and Connection troubleshoot ports. Lab 9 Allow-SSH rule is source ASG asg-web to destination ASG asg-app; the lab 9 break-it adds a Deny on 22 (source asg-web, destination asg-app, priority 100, same as the CLI). Lab 11 Allow-Web is port 80 only.
- Lab 9 Bastion Developer: same VNet only, port 22 reachable inside the VNet only. Lab 10 brk (and lab 9 brk 2): Developer does not support peering, so use Run command.
- Lab 10 peering Disconnected: marked unreliable and conflicting, check the current portal. Route next hop None flagged as not in Learn's portal steps.
- Lab 11: nginx cloud-init not written; the step says to paste the contents of cloud-init.txt as described in the existing CLI step text, with the field label flagged. Health probe: TCP port 80 intent stated, fields flagged. Application Gateway: read only, stops before Create, says it bills hourly, cost warning flagged.
- Lab 12: Resiliency flow used; no step tells the learner to disable soft delete (brk 5 only reports that Learn pages conflict and gives the safe plan: wait 14 days or delete the vault, which may only soft-delete it). Heartbeat/Perf rows and the log alert firing are not promised. File recovery says to use a separate machine with internet. Backup-created resource group mentioned for clean-up. Clean-up steps untouched.
- Names stay rg-az104-labNN (lab 12 also rg-az104-lab12-vault), East US 2.

## Checks run
- Scratchpad `check.mjs` on labs 9-12 before the edit: FAIL 49 (red). After: labs 0-12 `OK` (items per lab 9:17, 10:20, 11:20, 12:35; earlier labs unchanged).
- `JSON.parse` ok; file rewritten with `JSON.stringify(..., null, 2) + "\n"`; plain ASCII confirmed.
- Strip check against `git show 2e5a4cb:docs/study/az-104/labs.json`: equal across all 13 labs.
- `node exam_apps/az-104/source/build.mjs`: built (456 questions, LONG 0, nolink 0); `--check`: "index.html is up to date."
- `node --test tests/az104.test.mjs tests/az104-portal.test.mjs`: 14 tests, 13 pass, 0 fail, 1 skipped (Word test, AZ104_PYTHON unset).
- Full repo suite not run (step A noted 5 unrelated failures).
- `git status`: only `labs.json` and `index.html` modified (plus this report).
- Length: every portal string is 90 words or fewer except two break-it strings that hold cause, diagnosis and fix in one (lab 9 brk 0, 97 words; lab 12 brk 0, 96 words).

## Judgement calls
- Lab 11 NSG: the CLI attaches nsg11 to each VM NIC, but Recon only confirms the subnet association, and the NIC NSG None option is unconfirmed. The portal route associates nsg11 with snet-web (covers both NICs) and says so; flagged.
- Lab 10 next hop: Recon says before the UDR the next hop is VirtualNetwork with route table ID "System Route"; the existing lab text says VirtualNetworkPeering. The portal step states both and flags it; consider fixing the lab text later (not changed).
- Lab 12 metric alert: CLI wants a check every 1 minute; Recon names only 5 minutes, so flagged.
- Lab 12 log alert: used Learn's "Table rows, Count, greater than 0, every 5 minutes" setup mirroring the CLI condition, flagged as from a similar example.
- Lab 9/10/11/12 VM steps: written once with "repeat for vm-app/vm-b/vm-lb2" instead of duplicating.
- Lab 11 vm-lb1/vm-lb2 portal route relies on the subnet association rather than a NIC NSG.
- Lab 12 vault Policy: says Standard sub type (once a day, 30 days) because DefaultPolicy is not on the page.

## Not done
Clean-up steps and any edit to existing text, labs 0-8. Existing lab 12 brk 5 fix text still says to disable soft delete under Security Settings; that is the plan's Extras item (not touched). No git writes, no deletes.
