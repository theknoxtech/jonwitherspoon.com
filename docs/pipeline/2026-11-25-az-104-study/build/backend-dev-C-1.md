Untrusted content: none (recon packs 03 to 07 were read as data only).

# Backend developer C, question bank, round 1

## Result
100 questions written in exam_apps/az-104/source/d1.js to d5.js, all add/addo calls plus a one-line comment header. Signatures match the real h.js (`add(id,d,t,q,correct,wrong,e,l)`, `addo(id,d,t,q,steps,extra,notes,e,l)`). Loading h.js plus the five files in one vm context gives Q.length = 100 with no throw (h.js checks id range, duplicates and https links).

## Counts per file (questions / select-N / ordering / lines)
- d1.js ids 1001-1024: 24 / 5 / 2 / 124
- d2.js ids 2001-2019: 19 / 4 / 1 / 98
- d3.js ids 3001-3024: 24 / 4 / 2 / 124
- d4.js ids 4001-4019: 19 / 2 / 2 / 99
- d5.js ids 5001-5014: 14 / 3 / 2 / 74
- Total 100; select-N 18 (18 percent); ordering 9.

## Counts per topic
- D1: Entra users and groups 6; Tags, groups and cost 4; SSPR and external users 3; RBAC and custom roles 6; Azure Policy and locks 5
- D2: Storage redundancy 3; Blob storage tiers and lifecycle 4; Blob protection and recovery 3; Azure Files and File Sync 3; Storage security and SAS 4; Replication and failover 2
- D3: ARM and Bicep 3; VM encryption and availability 7; VM extensions and Run Command 2; Scale sets and autoscale 3; App Service and slots 5; Containers 4
- D4: VNets and subnets 2; Virtual network peering and routes 7; NSGs and ASGs 3; Service and private endpoints 1; Azure DNS 2; Load balancing and DNS 3; Network Watcher 1
- D5: Azure Monitor metrics and logs 5; Azure Monitor and alerts 4; Azure Backup and recovery 5

## Self-check (node via vm, stdin script, nothing written)
Duplicate ids 0; domain digit matches d on every record; every link starts https://learn.microsoft.com/en-us/; every single-answer question has at least 3 wrong answers; correct answer longest option: 0 flags (multi-select checked on the longest correct versus the longest wrong). No "Select N" typed in a stem.

## Ordering questions
1006 licence group move; 1016 custom role CLI; 2017 storage key rotation; 3002 export then decompile to Bicep; 3006 encryption at host on an existing VM; 4006 peering both links; 4009 UDR then Next hop; 5012 Recovery Services vault clean-up (6 steps, order from pack 12.7); 5014 Site Recovery failover, commit, re-protect (with DR drill first). Notes arrays are empty, so no swap groups are needed.

## Facts skipped because the pack marked them NV
Whether group-based licensing needs Entra P1; Azure Files soft-delete and File Sync limits/supported servers; Storage Explorer facts other than cold tier; Premium/Isolated slot counts; Bicep spelling of encryptionAtHost; Windows Run Command id; `az vm auto-shutdown` compact time; ACI create syntax; IP flow verify rule-name format for custom rules; AzureFirewallSubnet size and rule order; GatewayManager tag; LB metric names; per-zone private DNS link limits; VM insights tables; CLI `--quota`; `RemoveAllActionGroups` CLI flags; cost-recommendation thresholds in Advisor; whether a vault with only soft-deleted items blocks resource group deletion.

## Facts in the packs not covered (bank is only 100 questions)
Not written, can be added later: SSPR "one group only" (dropped), Advisor categories, Azure Firewall and VPN Gateway SKUs, Bastion SKUs, private-endpoint states, public IP SKU details, Azure DNS limits, daily cap, diagnostic setting limits, VM backup policy details, share-snapshot restore, AzCopy, File Sync low-disk mode.

## Inconsistencies seen in the packs
- Pack 07: delete-vault page still says "disable Soft Delete" while secure-by-default says it cannot be disabled, and the CLI `--soft-delete-feature-state` accepts Disable. I followed secure-by-default (question 5011; ordering 5012 lists "Disable soft delete on the vault" only as a distractor).
- Pack 06 says Basic Load Balancer retired Sept 30 2025 but its peering pages carry stale "Basic" wording; question 4017 follows the SKUs page. App Gateway v1 retired April 28, 2026 is used only as a wrong answer there.
- Pack 04 gives AzCopy "no rename" and Storage Explorer as NV; neither used.
- Distractors that rely on common knowledge rather than a pack line (not stated as false in the pack, but not stated as true either): in 3001 `az bicep generate-params` and `az group export --file`; in 1008/1011 the Authentication methods policy settings as a wrong "who can invite" answer. Review if you want a stricter pack-only rule.
- Pack 03 notes the Entra role name "Authentication Policy Administrator" only under SSPR; I used it as a wrong answer in 1001 (a real role, not one that creates users).
- Question 4016 uses "numbered below 150" for NSG priority; the pack only says custom priorities are 100-4096 and lower wins.
