Untrusted content: none. (The Recon pack and repo files were read as data only.)

# Backend dev report: D5 growth (d5.js)

## Done
- Extended `exam_apps/az-104/source/d5.js` from 14 to 66 questions (ids 5001-5066, contiguous, no duplicates). Questions 5001-5014 are unchanged. Only the header comment on line 1 changed (now says ids 5001-5066).
- All new facts come from recon/07-monitor-pack.md. Nothing marked NV was used. No question depends on whether soft delete can be disabled (pack 07 and 08 disagree). The only soft delete questions use the retention range, the billing split, the retention-at-deletion rule, and the restored state, and 5011 stays as it was.

## Counts
- Total 66 (14 old, 52 new).
- By topic label (the existing three labels were kept): Azure Monitor metrics and logs 19, Azure Monitor and alerts 18 (includes Network Watcher, connection monitor, Advisor), Azure Backup and recovery 29 (includes Site Recovery).
- Select-N (more than one correct answer): 12, which is 18.2 percent (3 old, 9 new: 5022, 5028, 5031, 5039, 5041, 5042, 5045, 5055, 5060).
- Ordering (addo): 4 (2 old, 2 new: 5065 file recovery steps, 5066 Backup Reports setup).
- Coverage: metrics vs logs, retention, workspace soft delete, daily cap, KQL (case, bin, toint), diagnostic settings (limits, region, category groups, activity log scope), DCR association, AMA migration and guest data, alert types and state, action groups (limit, disabled, Global for Service Health), processing rules (Service Health exempt, adding action groups to Backup alerts), Network Watcher, connection monitor (states, protocols, on-premises sources), Advisor (categories, user states), vault types, vault region, cross-region restore, Standard vs Enhanced policy, schedule frequency, crash-consistent backups, resource group lock, instant recovery range, soft delete (range, billing, governing retention, restored state), file recovery (validity, blockers, mounted disks), Backup Reports, Site Recovery (default policy, RPO choices, Custom, commit, re-protect).

## Tests
Check script (outside the repo): C:\Users\jon\AppData\Local\Temp\claude\D--Personal-Src-jonwitherspoon-com\592bdf46-b930-43e4-a187-84724f565544\scratchpad\check-d5.mjs. It loads h.js plus d5.js in a node:vm context and checks: no throw, ids unique and in 5001-5999, domain 5, https://learn.microsoft.com/en-us/ link, no "Select N" in a stem, correct answer not the longest, at least 3 wrong answers on single-answer questions, no duplicate options, minimum 40 questions.
- Red first: before writing, it failed (count 14 below 40). After the content was added, it failed on a real defect (4 "LONG correct" answers, which I fixed). A deliberate defect (an over-long correct answer in a copy of the file) also failed correctly with "5059 LONG correct".
- Green: `node check-d5.mjs` printed PASS, count 66, last id 5066, exit 0.
- I did not run build.mjs or the repo test suite, as instructed. The build has not been run on this file, so the build output has not been re-checked.

## Files changed
- D:\Personal Src\jonwitherspoon.com\exam_apps\az-104\source\d5.js (52 new questions, header comment updated)
- D:\Personal Src\jonwitherspoon.com\docs\pipeline\2026-11-25-az-104-study\build\backend-dev-D5-2.md (this report)

## Facts skipped
- Anything marked NV: VM insights tables and Dependency agent, cost-recommendation thresholds, daily cap minimum value, CLI `--quota`, suppress-rule CLI flags.
- Soft delete disable/override and any "does vault delete succeed with only soft-deleted items" question (pack 07 vs 08 conflict).
- Network Watcher diagnostic tools (IP flow verify, NSG diagnostics, Next hop, and so on): the pack lists only the names, not what each tool does.
- Service Health and Resource Health: the pack has no facts beyond "needs action group region Global" and "processing rules do not affect Service Health alerts" (both used).
- Backup vault details (immutability, cross-tenant restore) and MARS/MABS: only one sentence in the pack.
- Restore option rules beyond marketplace and replace-existing: the pack's "new-VM restore must be same region" conflicts in meaning with cross-region restore, so I only asked about GRS and replace existing.
- Ordering question for the lab alert/action-group setup: the pack does not fix the order of OTP confirmation vs alert rule creation.

## Notes for the full-stack developer
- 5036 links to the Backup Reports page, because the pack puts the "backup alerts have no action group field" fact under "Backup reports and alerts" with that URL as its source. A different Learn page may fit better if Recon finds one.
- I added no new topic labels (Network Watcher, Advisor and Site Recovery sit under the existing three) to avoid affecting any topic filter in the app.

## Recon requests
1. Network Watcher diagnostic tools: "What does each Network Watcher tool do and when would an admin pick it: IP flow verify, NSG diagnostics, Next hop, Effective security rules, Connection troubleshoot, Packet capture, VPN troubleshoot? Give one verified sentence per tool with the Learn URL." (Needed for scenario questions that pick the right tool; the pack lists names only.)
2. Service Health and Resource Health: "Which of these are the alert types and scopes for Azure Service Health (service issues, planned maintenance, health advisories, security advisories) and how does Resource Health differ? Which one shows a single VM's availability? Learn URLs." (Pack has almost nothing; the outline expects it.)
3. VM insights: "What does VM insights show (Performance, Map/dependencies) and which agents and tables does it need today (Azure Monitor Agent, Dependency agent, InsightsMetrics, VMConnection)? Is the Map feature still dependent on the Dependency agent?" (Pack marks these NV.)
4. Storage and network insights: "What are Storage insights and Network insights (Azure Monitor) and what does each give an admin? Learn URLs." (Outline says "Insights for VMs, storage, networks"; pack covers VMs only.)
5. Backup policy and restore: "For Azure VM backup, which restore options are available for cross-region restore (secondary region restore): restore disks, create new VM, file recovery? Are they all supported? Also what are the Standard vs Enhanced policy rules for instant restore days and for Trusted launch / Ultra disks?" (To write safe cross-region and policy questions.)
6. Backup vault vs Recovery Services vault: "Which workloads does each vault type back up (Azure VMs, SQL in VM, Azure Files, blobs, disks, PostgreSQL, Kubernetes, MARS, MABS/DPM)? Learn URL for the comparison." (Pack lists only the new workloads for the Backup vault.)
7. Soft delete reconciliation (pack 07 vs 08): "Can soft delete be turned off on a Recovery Services vault in a public region today? Does a vault holding only soft-deleted items block vault deletion and resource group deletion?" (Left out of the bank until settled.)
8. Metrics alerts: "What are the three metric alert rule types (static threshold, dynamic threshold, multi-resource), and what are the dynamic threshold sensitivity options? What is the metric alert evaluation frequency/window allowed values?" (Pack gives only CLI defaults.)
9. Azure Monitor Logs: "Which table holds Azure resource logs sent by a diagnostic setting in resource-specific mode vs Azure diagnostics mode (AzureDiagnostics)? And which Log Analytics workspace permission models (access control mode) exist?" (Needed for log-settings questions.)
