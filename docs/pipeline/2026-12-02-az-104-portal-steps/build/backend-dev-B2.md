# Step B2 report (developer): portal routes for labs 5 to 8

Untrusted content: none.

## Labs done and counts
Edited only `docs/study/az-104/labs.json` (labs 5-8) plus the rebuilt `exam_apps/az-104/index.html`. After stripping portal steps and `brk.portal` keys, the whole file equals HEAD (checked, all 13 labs); labs 0-4 and 9-12 are identical to HEAD.

| Lab | Portal steps added | brk portal strings |
|---|---|---|
| 5 | 14 | 4 |
| 6 | 16 | 4 |
| 7 | 13 | 3 |
| 8 | 11 | 3 |
| Total | 54 | 14 |

Placement notes: Portal steps follow each run of cmd steps. Pre-flight `az account show` + `Get-AzContext` got the same Subscriptions step as labs 1-4. Run Command + `sudo mount` in lab 5 is one run, so its portal steps follow the mount line. Where a run builds several things (vnet, subnet outbound, VM) it has several consecutive portal steps (vnet, outbound, VM basics, VM networking), as B1 did in lab 0. Lab 6 part 4 has an extra Bastion portal step after the existing prose step 1 (no cmd there); see judgement calls.

## "No portal route"
- Lab 6 part 3: `az bicep decompile` (portal route is Export template, ARM Template download only per Recon L6c; Bicep conversion CLI only).
- Lab 5 brk 2 (mount error 115): newer client OS or image is not a portal setting.
- Lab 7 brk 0 (invalid Run Command id): the portal Run command blade offers a list (RunShellScript, ifconfig), so no id to mistype; carries "check the current portal".
Not given a portal step (excluded by rule): `az login`/`az account show`/`Get-AzContext` runs beyond the Subscriptions step, the `sudo mount` line itself (covered by the Run Command step), `az bicep`.

## "check the current portal" mapped to Recon
- All Subscriptions steps (labs 5-8): C1 "Subscription equals all" filter.
- Subnet outbound (labs 5, 6, 7): C3 label and enabling value of Default outbound access; intent written in words.
- VM networking (labs 5, 6): C4 NIC network security group None unconfirmed; Public inbound ports None and Public IP None stated plainly; never allow 22 or 3389.
- Lab 5: L5b SMB Connect blade; L5e account networking/key-auth blade for an existing account (brk 1); L5d what the portal asks when deleting a share with snapshots (brk 3, not in Recon).
- Lab 6: L6a EncryptionAtHost may not be listed under Preview features (step and brk 2); L6b size support / size picker filter (list-skus step), Overview JSON view; L6a DevTestLab link; L6c Automation menu group and Load file; L6f "Not available" reason text and quota increase button (brk 0, 1); SKU access request location (brk 1, not in Recon).
- Lab 7: L7a size, image, scaling labels, "None" load balancer and no public IP option (VMSS create steps); L7b cool down (not set in the CLI, Recon shows Learn's 5); L7c Scale set > Instances > instance > Run command path; L7e/L6f B family label and East US 2 filter; brk 1 agent status location; brk 2 quota increase button.
- Lab 8: L8a Create a resource path, S1 choice; L8c Networking type and ports fields; L8d target port 80 (not stated by Learn for the quickstart image); L8e OperationalInsights requirement; brk 0 un-register path (not in Recon); brk 2 changing an existing app image, acrPull role path (not in Recon).

## Safety traps
- Lab 5 brk 0 port 445: route first creates an NSG and associates it (NSG > Settings > Subnets > + Associate, vnet05/snet-vm), then adds the outbound Deny rule; says to open no inbound port.
- Lab 5 file share: Classic file shares, Pay-as-you-go billing, access tier, Backup cleared; existing CLI text untouched.
- Lab 6 Bastion: port 22 reachable inside the VNet only, never from the internet/Any/*.
- Lab 6 EncryptionAtHost: flagged, CLI is the documented route.
- Lab 7 scale set: intent stated (no public IP per instance, no load balancer, Flexible, 2 instances, B2s, Ubuntu 22.04), unconfirmed labels flagged, no inbound 22/3389 from Any.
- Lab 8 ACI: private networking, not the quickstart public DNS name label; Networking type flagged. Container Apps: ingress on App Configuration tab, external ingress matching the CLI step, internet exposure stated; Scale tab per Recon.
- Names rg-az104-labNN, East US 2; clean-up not touched. Safety scan of the new text: 22/3389 appear only in "never/do not allow" or Bastion "inside the VNet only" sentences.

## Checks run
- Scratchpad `check.mjs` (extended: exclusion list now includes `^sudo mount`, takes a lab range argument). Red first on labs 5-8: FAIL 45. After edit: labs 5-8 `OK` (items {5:18, 6:20, 7:16, 8:14}); labs 0-4 `OK` (no regression).
- `JSON.parse` ok; file rewritten with `JSON.stringify(..., null, 2) + "\n"` (round-trips the original format, verified).
- `node exam_apps/az-104/source/build.mjs`: built (456 questions, LONG 0, nolink 0); `--check`: "index.html is up to date."
- `node --test tests/az104.test.mjs tests/az104-portal.test.mjs`: 14 tests, 13 pass, 0 fail, 1 skipped (Word test, AZ104_PYTHON unset).
- Full repo suite not run (step A already noted 5 unrelated failures).
- Length: every portal step is 90 words or fewer except lab 5 brk 0 (94 words, one string holds cause, diagnosis and fix). Plain ASCII checked.

## Judgement calls
- Lab 6 Bastion portal step placed after prose step 1 (no cmd); the existing prose step 0 already mentions the Bastion path but I added the SSH key fields and the port 22 inside-VNet-only wording. Move or drop if you want strictly cmd-adjacent only.
- Lab 5 SMB: gave the manual cifs-utils install and credentials route (Recon L5b) and said the Connect blade is unconfirmed.
- Lab 6 auto-shutdown step also carries the DevTestLab registration note (existing prose step 6 covers the CLI side).
- Lab 7 autoscale: used the lab's CLI values (70/30, increase 3, decrease 1, 5 minutes, min 2 max 4 default 2) rather than Learn's example values.
- Lab 8 Container Apps ingress: followed the existing CLI step (external, port 80).

## Not done
Clean-up steps, labs 0-4 and 9-12, and any edit to existing text. No git writes, no deletes. `git status` shows only `labs.json` and `index.html` modified (plus this report).
