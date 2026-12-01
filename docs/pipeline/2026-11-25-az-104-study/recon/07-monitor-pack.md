# Recon fact pack 7: Monitor and maintain Azure resources (D5)

Untrusted content: none. Pages fetched 2026-11-25. Outline "as of April 17, 2026" (study guide updated 2026-11-23), weight 10-15%. Monitoring section marked "Minor"; backup section unchanged. Wording: "Interpret metrics", "Configure log settings", "Query and analyze logs", "alert rules, action groups, and alert processing rules", "Monitor Insights for VMs, storage, networks", "Network Watcher and Connection monitor", "Configure and interpret reports and alerts for backups". NV = not verified. URL base https://learn.microsoft.com/en-us/ .

## Key conflict and 2025-2026 changes
- Soft delete cannot be disabled in public Azure regions for Recovery Services vaults (RSV) or Backup vaults, in any client or API version (azure/backup/secure-by-default, updated 2026-11-24). The RSV delete-vault page (azure/backup/backup-azure-delete-vault, updated 2026-01) still has a stale step "disable Soft Delete"; prefer secure-by-default.
- Soft delete now also applies to the vault itself: a vault that is empty or holds only soft-deleted items moves to a soft-deleted state when deleted.
- Log Analytics agent (MMA/OMS) retired 2024-08-31; after 2026-03-02 data upload from it "can stop at any time". Azure Monitor Agent (AMA) with data collection rules (DCRs) replaces it.
- Connection monitor (classic) deprecated and gone; Connection Monitor no longer supports the Log Analytics agent.
- NSG flow logs retire 2027-09-30, new ones cannot be created; use virtual network flow logs.
- "Backup center" and "Business Continuity Center" are now "Resiliency" in the portal (VM backup page wording).
- Alert processing rules were formerly "action rules"; resource type still `Microsoft.AlertsManagement/actionRules`.
- Power BI backup reports on a deprecation path; Backup Reports now use Log Analytics and workbooks. Native custom metrics stay in preview and will not reach GA.

## PART A: quiz facts (Fact | URL)
Metrics (azure/azure-monitor/metrics/data-platform-metrics)
- Platform metrics collected automatically, no ingestion or storage charge; frequency 1 minute unless stated.
- Platform and custom metrics kept 93 days; a single Metrics chart queries at most 30 days at a time. Moving or renaming a resource may lose metric history.
- Metrics are pre-aggregated; dimension names and values case-insensitive. Prometheus metrics kept 18 months, PromQL queries limited to 32 days.

Logs and workspaces
- Default retention 30 days, except `Usage` and `AzureActivity` tables at 90 days (free). Analytics retention up to 730 days; total retention up to 12 years (4,383 days); CLI `--total-retention-time` caps at 2,556 days. Minimum analytics retention 4 days via API or CLI; below 31 days no cost saving; shortening retention applies after 30 days. (azure/azure-monitor/logs/data-retention-configure)
- A deleted workspace is soft-deleted for 14 days and its name stays reserved; `az monitor log-analytics workspace delete --force` deletes permanently. If the workspace was deleted by deleting its resource group, recovery fails with 404 until the resource group is re-created. (azure/azure-monitor/logs/delete-workspace)
- Daily cap: when hit, billable ingestion stops for Analytics and Basic tables; Auxiliary tables exempt; reset hour differs per workspace and cannot be configured; some overage expected and still billed; portal banner plus an event in the `Operation` table; alert query `_LogOperation | where Category =~ "Ingestion" | where Detail contains "OverQuota"`; since 2023-09-18 all billable types capped including Defender for Servers data; minimum cap value NV. (azure/azure-monitor/logs/daily-cap)

KQL (azure/azure-monitor/logs/get-started-queries)
- KQL is case sensitive; default time range last 24 hours; `take` returns arbitrary rows; `top n by col` sorts server-side. Operators `where`, `project`, `extend`, `summarize ... by bin(TimeGenerated,1h)`, `ago(30m)`; `==` case-sensitive, `=~` case-insensitive. Start with a table name, not `search`. `Level` in `SecurityEvent` is a string and needs `toint()`.

Diagnostic settings (azure/azure-monitor/data-collection/diagnostic-settings)
- Max 5 settings per resource; one destination of each type per setting; resource logs NOT collected by default. Storage and Event Hubs destinations must be in the same region as a regional resource; Premium storage not supported; with a firewall allow "trusted Microsoft services". Data appears within 90 minutes. Category groups `allLogs` and `audit`. Delete a resource's settings when deleting or renaming the resource. Activity log needs a subscription-scope setting `az monitor diagnostic-settings subscription create`. Portal blocks choosing the resource itself as destination. Metric category must be `AllMetrics`.

DCR and AMA
- A DCR is control-plane config; a DCR association (DCRA) links one resource to one DCR, many-to-many. AMA retrieves its DCRs after the association exists. DCR-based platform logs and metrics are preview; diagnostic settings remain for other types. The Data Collector API is replaced by the Logs ingestion API (uses a DCR). (azure/azure-monitor/data-collection/data-collection-rule-overview)
- After migration remove the Log Analytics agent to avoid duplicate data; MMA removal tool, DCR Config Generator, Migration Helper workbook; SCOM-only agent exempt; non-Azure machines need Azure Arc. (azure/azure-monitor/agents/azure-monitor-agent-migration)

VM insights (azure/azure-monitor/vm/monitor-vm)
- The fetched (redirected VM overview) page does not describe VM insights itself. Host metrics automatic and free. Guest metrics and logs need AMA plus DCRs. Enabling enhanced monitoring creates baseline recommended alert rules. Guest-metric experiences: OpenTelemetry (recommended) or logs-based (classic). Insights tables and the Dependency agent: NV.

Alert rules (azure/azure-monitor/alerts/alerts-overview)
- Alert instances stored 30 days; user response values New, Acknowledged, Closed; fired alerts read-only. Stateful alerts fire once until resolved; metric alerts resolve after 3 consecutive checks without the condition; all activity log alerts are stateless.
- To create a rule: Read on the target, Write on the rule's resource group, Read on the action group; roles Monitoring Contributor and Monitoring Reader.
- One metric rule can cover many resources only if same type and region; log alerts can span subscriptions and regions.
- Metric alert defaults (CLI): window 5m, frequency 1m, severity 2; severity 0 (critical) to 4. (cli/azure/monitor/metrics/alert)

Action groups (azure/azure-monitor/alerts/action-groups)
- Up to 5 action groups per alert rule, run concurrently in no set order. Email receivers must pass a one-time-passcode (OTP) check within 30 minutes of saving; use Resend if expired. Only email and SMS are rate limited. Email ARM role supports Owner, Contributor, Reader, Monitoring Contributor, Monitoring Reader. An action group with `enabled=false` sends nothing. Service Health alerts need the group's region set to Global. Short name maximum 12 characters (ARM template).

Alert processing rules (azure/azure-monitor/alerts/alerts-processing-rules)
- Scope resources, a resource group or a subscription, in the same subscription as the rule. Actions: Suppress notifications or Apply action groups; suppression wins; suppressed alerts still appear in the alert list. Changes can take up to 30 minutes; do not affect Service Health alerts. Schedule: always, one-time window, or recurring. Filters are ANDed, up to 5 values per filter, ORed.

Network Watcher and connection monitor
- Network Watcher enabled automatically in a region when a VNet is created or updated; 1 instance per region per subscription. Per region per subscription: 100 connection monitors; per monitor 20 test groups, 100 sources and destinations, 20 test configurations. (azure/network-watcher/network-watcher-overview)
- Azure VM sources need the Network Watcher extension; on-premises sources need Azure Arc and AMA; checks TCP, ICMP, HTTP; data to Log Analytics. Test states Pass, Fail, Warning, Indeterminate, Not Running; with no threshold Fail means 100% of checks failed; default Warning thresholds 10% failed checks and 750 ms RTT. Metrics ChecksFailedPercent, RoundTripTimeMs, TestResult. (azure/network-watcher/connection-monitor-overview)
- Diagnostic tools: IP flow verify, NSG diagnostics, Next hop, Effective security rules, Connection troubleshoot, Packet capture, VPN troubleshoot.

Vault types
- RSV default storage GRS; can change to LRS or ZRS only while the vault has no backup items; vault must be in the same region as the VM; RSV name 2-50 characters, starts with a letter, letters, digits and hyphens only. (azure/backup/backup-azure-arm-vms-prepare)
- Backup vaults hold newer workloads (blobs, PostgreSQL, disks); cross-tenant restore preview; immutable vault supported. (azure/backup/backup-vault-overview)

Backup policy (Azure VM)
- Default policy daily, kept 30 days, instant-recovery snapshots 2 days (range 1-5). (backup-azure-arm-vms-prepare)
- Standard policy one backup a day; Enhanced policy every 4, 6, 8, 12 or 24 hours (RPO 4-24 h); options daily or weekly; monthly and yearly are retention only. Daily limit 1 scheduled plus 3 on-demand, hard cap 9 attempts per 24 hours UTC. A shut-down VM gives crash-consistent backups only. Max 9999 recovery points per instance; max 32 data disks; no automatic daylight-saving adjustment; a resource-group lock breaks backups. (azure/backup/backup-support-matrix-iaas)

Soft delete (azure/backup/secure-by-default)
- Retention 14 days default, configurable 14 to 180; 14 days free, extra days billed. Retention in force at the moment of deletion governs. Restore returns the item to "Stop protection with retain data". An item already soft-deleted cannot be re-protected to the same vault (protect in another vault, or undelete and resume). Not supported for operational backups of blobs and Azure Files; operational disk and snapshot backups billed as resources.
- VM item soft delete emails on delete, on day 12, and on final deletion at day 15. (azure/backup/soft-delete-virtual-machines)

Backup reports and alerts
- Reports need vault diagnostic settings sent to Log Analytics; first data up to 24 hours; reports exclude the current partial UTC day (view 2 days after setup); workspace can be in any subscription or region; default retention 30 days. (azure/backup/configure-reports)
- Backup alerts and VM insights guest health alerts have no action-group field, so alert processing rules can add action groups to them. CLI vault alert properties `--job-failure-alerts Enable` and `--classic-alerts` (cli/azure/backup/vault/backup-properties).

Restore VM and files
- Options: create new VM, restore disks, replace existing (VM must still exist). Cross-region needs a GRS vault and does not support replace existing. Marketplace VMs restore only as disks. New-VM restore must be same region. (backup-support-matrix-iaas)
- File recovery: password-protected script or executable valid 12 hours; Unmount disks invalidates it at once; about 10 GB or less at about 1 GB/hour; target OS must match or be compatible; outbound port 3260 (iSCSI) and 443 required; not supported for ADE-encrypted VMs or Storage Spaces, LVM or RAID on the same VM; leaving disks mounted can fail the next backup with "UserErrorUnableToOpenMount". (azure/backup/backup-azure-restore-files-from-vm)

Site Recovery
- Default policy: recovery point retention 1 day; app-consistent snapshots disabled (0 hours); crash-consistent point every 5 minutes (fixed). Replication needs a cache storage account in the source region; Mobility service extension installs automatically; no inbound connectivity; target resources get an "asr" suffix; managed disks required. (azure/site-recovery/azure-to-azure-architecture)
- Failover recovery point choices: Latest processed (lowest RTO), Latest (lowest RPO), Latest app-consistent, Custom (single VM only, no recovery plan). Order Failover, Commit, Re-Protect. Commit deletes all of that VM's recovery points in Site Recovery. Re-Protect needs status "Failover committed". Run a DR drill first. (azure/site-recovery/azure-to-azure-tutorial-failover-failback)

Advisor (azure/advisor/advisor-overview)
- 5 categories: Reliability, Security, Performance, Cost, Operational excellence. Free to Owner, Contributor, Reader. User states Postponed, Dismissed, Completed; recognition after acting can take up to a day. Defender for Cloud recommendations included. Cost-recommendation thresholds (for example VM right-size): NV.

## PART B: Lab 12
Placeholders in angle brackets; no real IDs, keys or emails. CLI verified unless noted; most PowerShell monitor equivalents NV.
Prerequisites: providers `Microsoft.Insights`, `Microsoft.OperationalInsights`, `Microsoft.RecoveryServices` (`Register-AzResourceProvider -ProviderNamespace "Microsoft.RecoveryServices"` shown on the Learn quickstart; others NV). Roles: Log Analytics Contributor, Monitoring Contributor, and a role that can create backups. CLI extensions: `az extension add --name alertsmanagement` (preview); `scheduled-query` auto-installs on first use (CLI 2.54+). A small VM and a storage account in one region and one lab resource group. Put the Recovery Services vault in a separate resource group from the VM.

### 12.1 Workspace and daily cap
- Create `az monitor log-analytics workspace create -g <rg> -n <law> -l <region>` (exact syntax not fetched). Retention `az monitor log-analytics workspace update -g <rg> --workspace-name <law> --retention-time 30` (verified); PowerShell `Set-AzOperationalInsightsWorkspace -ResourceGroupName <rg> -Name <law> -RetentionInDays 30` (verified).
- Cap: portal Log Analytics workspaces > workspace > Usage and estimated costs > Daily Cap > On > GB/day; ARM `dailyQuotaGb` under `WorkspaceCapping`; CLI flag `--quota` NV. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/daily-cap

### 12.2 Diagnostic settings
```bash
az monitor diagnostic-settings create --name lab-diag --resource <resource-id> \
  --logs '[{"category":"AuditEvent","enabled":true}]' \
  --metrics '[{"category":"AllMetrics","enabled":true}]' \
  --workspace <workspace-resource-id>
```
```powershell
$metric = New-AzDiagnosticSettingMetricSettingsObject -Enabled $true -Category AllMetrics
$log = New-AzDiagnosticSettingLogSettingsObject -Enabled $true -CategoryGroup allLogs
New-AzDiagnosticSetting -Name lab-diag -ResourceId <id> -WorkspaceId <workspace-id> -Log $log -Metric $metric
```
`AuditEvent` is the Key Vault example from Learn; substitute your resource's categories or use `allLogs`. A VM has platform metrics only, use `AllMetrics`. Storage blob logs usually attach to the `.../blobServices/default` child resource (NV; check the portal). Portal: resource > Monitoring > Diagnostic settings > Add. https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings

### 12.3 Three KQL queries
```kusto
Usage | where TimeGenerated > ago(1d) | where IsBillable | summarize sum(Quantity) by DataType
Heartbeat | where TimeGenerated > ago(1h) | summarize count() by Computer
AzureActivity | where TimeGenerated > ago(1d) | summarize count() by OperationNameValue | top 10 by count_
```
`Heartbeat` exists only if AMA reports to this workspace.

### 12.4 Action group, metric alert, log alert
```bash
az monitor action-group create -g <rg> -n lab-ag --short-name labag --action email labmail <your-lab-email>
az monitor metrics alert create -n lab-cpu -g <rg> --scopes <vm-id> --condition "avg Percentage CPU > 90" --window-size 5m --evaluation-frequency 1m --action <action-group-id>
az monitor scheduled-query create -g <rg> -n lab-log --scopes <workspace-id> --condition "count 'Q1' > 0" --condition-query Q1="Heartbeat | where TimeGenerated > ago(5m)" --window-size 5m --evaluation-frequency 5m --action-groups <action-group-id>
```
The Learn scheduled-query example uses VM scopes with `resource id _ResourceId`; the workspace-scoped form above is adapted, so test it (`--skip-query-validation` exists). Confirm the email OTP within 30 minutes; test via portal Action group > Test. `--action-groups` and `--action` take IDs. PowerShell equivalents NV. Docs: azure/azure-monitor/alerts/action-groups ; cli/azure/monitor/action-group ; cli/azure/monitor/metrics/alert ; cli/azure/monitor/scheduled-query.

### 12.5 Alert processing rule (suppress during maintenance)
Portal Monitor > Alerts > Alert processing rules > Create > Scope > Rule settings (Suppress notifications) > Scheduling (one-time window).
```bash
az monitor alert-processing-rule create --name lab-maint --rule-type RemoveAllActionGroups --scopes <rg-id> --resource-group <rg> --schedule-start-datetime "2026-12-01 22:00:00" --schedule-end-datetime "2026-12-02 06:00:00" --schedule-time-zone "Pacific Standard Time"
```
Only the `AddActionGroups` rule type and `--scopes`, `--action-groups`, `--resource-group` are shown on Learn; the suppress type `RemoveAllActionGroups` and `--schedule-*` flags are NV (check `az monitor alert-processing-rule create -h`). PowerShell `Set-AzAlertProcessingRule -AlertProcessingRuleType AddActionGroups ...` (`RemoveAllActionGroups` NV); also `Update-AzAlertProcessingRule -Enabled False`, `Remove-AzAlertProcessingRule`. The Learn page shows `alert-processing-rules delete` (plural), a likely doc typo; use `az monitor alert-processing-rule delete`. Trap: allow about 30 minutes for the rule to take effect.

### 12.6 Recovery Services vault, VM backup, restore
```bash
az backup vault create -g <vault-rg> -n <vault> -l <region>
az backup protection enable-for-vm -g <vault-rg> --vault-name <vault> --vm <vm-name-or-id> --policy-name DefaultPolicy
az backup protection backup-now -g <vault-rg> --vault-name <vault> --container-name <vm> --item-name <vm> --backup-management-type AzureIaaSVM --retain-until <dd-mm-yyyy>
az backup job list -g <vault-rg> --vault-name <vault> --output table
```
```powershell
New-AzRecoveryServicesVault -ResourceGroupName <rg> -Name <vault> -Location <region>
Get-AzRecoveryServicesVault -Name <vault> | Set-AzRecoveryServicesVaultContext
$policy = Get-AzRecoveryServicesBackupProtectionPolicy -Name "DefaultPolicy"
Enable-AzRecoveryServicesBackupProtection -ResourceGroupName <vm-rg> -Name <vm> -Policy $policy
$c = Get-AzRecoveryServicesBackupContainer -ContainerType AzureVM -FriendlyName <vm>
$i = Get-AzRecoveryServicesBackupItem -Container $c -WorkloadType AzureVM
Backup-AzRecoveryServicesBackupItem -Item $i
```
Portal: Resiliency > Vault > Recovery Services vault, or the VM's Backup blade > Backup now. First backup can take about 20 minutes; "Last backup status" shows "Warning (Initial backup pending)" until done. A backup counts as restorable only after "Validate backup" succeeds. Restore files: VM > Backup > File Recovery > pick restore point > Download Executable (Windows) or Script (Linux) > copy password > run as admin on a compatible OS > copy files > Unmount disks. Restore VM: vault > Backup items > VM > Restore VM > Create new, Restore disks or Replace existing. Restore CLI and PowerShell commands NV; use the portal. Docs: azure/backup/quick-backup-vm-cli ; azure/backup/quick-backup-vm-powershell ; azure/backup/backup-azure-restore-files-from-vm.

### 12.7 Clean-up order (so the resource group can be deleted)
1. Delete alert rules, alert processing rule, action group and diagnostic settings (delete diagnostic settings before deleting a resource).
2. Click Unmount disks for any open file-recovery session.
3. If multi-user authorization (Resource Guard) is on, get approval first.
4. Stop protection and delete backup data (item enters soft-deleted state):
```bash
az backup protection disable -g <vault-rg> --vault-name <vault> --container-name <vm> --item-name <vm> --backup-management-type AzureIaaSVM --delete-backup-data true --yes
```
```powershell
Disable-AzRecoveryServicesBackupProtection -Item $i -RemoveRecoveryPoints -Force
```
5. Check what is left: `az backup vault list-soft-deleted-containers -g <vault-rg> --name <vault> --backup-management-type AzureIaasVM`.
6. Remove any registered storage accounts, MARS or MABS servers, ASR replicated items, private endpoints.
7. Delete the vault, then the resource group: `az backup vault delete -g <vault-rg> -n <vault> --yes`; `az group delete -n <rg>`; PowerShell `Remove-AzRecoveryServicesVault -Vault (Get-AzRecoveryServicesVault -Name <vault>)`, `Remove-AzResourceGroup -Name <rg>`.
- If the portal route is blocked, Learn offers a generated PowerShell 7 delete-vault script (Vault Overview > Delete > Delete using PowerShell Script) or the ARMClient route. Trap: the Learn CLI quickstart clean-up lacks the `\` line continuations between its three commands; run them as separate lines.
- Soft delete override in the lab: none in public regions. `--soft-delete-feature-state` accepts `AlwaysOn`, `Disable`, `Enable`, `--soft-delete-duration` sets days; PowerShell `Set-AzRecoveryServicesVaultProperty -SoftDeleteFeatureState ... -SoftDeleteRetentionPeriodInDays <n>`; but secure-by-default says it cannot be disabled and the minimum is 14 days.
- How long soft-deleted items block deletion: the delete-vault page says the vault "cannot be deleted as there are backup items in soft deleted state"; items are permanently removed 14 days after deletion by default (up to 180 days if retention was raised before deleting).
- NOT verified (important for lab cost): whether CLI vault delete fails or succeeds when only soft-deleted items remain; whether a soft-deleted vault still blocks deleting its resource group; whether a lab user can force early permanent deletion. Secure-by-default says a vault with only soft-deleted items can itself be soft-deleted. Soft-delete storage for 14 days is free. Test once in a throwaway subscription.

### Break-it scenarios (only text quoted from a Learn page is exact)
| Break | Cause and symptom | Diagnose and fix |
|---|---|---|
| Metric alert never fires | Wrong scope or type; multiple scopes must be same type and region; or threshold or window never matches | Check scope, `az monitor metrics alert show`; `az monitor metrics list-definitions` for the right metric name |
| Alert fires but no email | Action group disabled (`enabled=false`); email receiver unverified (OTP not confirmed within 30 minutes); or an alert processing rule suppresses | `az monitor action-group show`; `az monitor action-group update --enabled true`; Resend OTP; portal Test button; review processing rules (30-minute delay) |
| Log alert silent after cap | Daily cap reached, no new data; portal banner; event in `Operation` table | Run the OverQuota `_LogOperation` query; raise or remove the cap |
| Diagnostic setting yields no data | Storage account in another region, Premium, or its firewall blocks trusted Microsoft services; up to 90 minutes; table appears only when first record arrives | Check destination region and type; wait 90 minutes then 24 hours; toggle off and on |
| Vault delete fails (backup items) | Exact text: "Vault cannot be deleted as there are existing resources within the vault. Please ensure there are no backup items, protected servers, or backup management servers associated with this vault. Unregister the following containers associated with this vault before proceeding for deletion." | Clean-up order above |
| Vault delete fails (soft-deleted items) | Exact text: "Recovery Services vault cannot be deleted as there are backup items in soft deleted state in the vault. The soft deleted items are permanently deleted after 14 days of delete operation. Please try vault deletion after the backup items are permanently deleted and there is no item in soft deleted state left in the vault." | Wait for expiry, or use a separate resource group; text may not match newer vault soft-delete behaviour |
| Backup fails after file recovery | Session left open; error `UserErrorUnableToOpenMount` | Unmount disks in the portal, or run the script with the `clean` parameter on Linux |
| Backup never starts | VM and vault in different regions (VM not listed), or VM agent missing on a custom image | Check VM region against vault; install the VM agent |

## Open items
VM insights, KQL and CLI `--quota` items marked NV should be confirmed before use. The stale "disable soft delete" step on the delete-vault page is the one place Learn contradicts itself; prefer secure-by-default.

## Sources (https://learn.microsoft.com/en-us/...)
credentials/certifications/resources/study-guides/az-104 ; azure/backup/{secure-by-default, backup-azure-delete-vault, soft-delete-virtual-machines, backup-azure-arm-vms-prepare, backup-support-matrix-iaas, backup-azure-restore-files-from-vm, backup-vault-overview, configure-reports, quick-backup-vm-cli, quick-backup-vm-powershell} ; cli/azure/backup/vault ; cli/azure/backup/vault/backup-properties ; powershell/module/az.recoveryservices/set-azrecoveryservicesvaultproperty ; azure/azure-monitor/{metrics/data-platform-metrics, logs/daily-cap, logs/data-retention-configure, logs/delete-workspace, logs/get-started-queries, data-collection/diagnostic-settings, data-collection/data-collection-rule-overview, agents/azure-monitor-agent-migration, vm/monitor-vm, alerts/alerts-overview, alerts/action-groups, alerts/alerts-processing-rules} ; cli/azure/monitor/{metrics/alert, scheduled-query, action-group} ; azure/network-watcher/{network-watcher-overview, connection-monitor-overview} ; azure/site-recovery/{azure-to-azure-architecture, azure-to-azure-tutorial-failover-failback} ; azure/advisor/advisor-overview

Confidence: High for facts and commands marked as read. Medium for the alert processing rule suppress CLI flags. Low for anything marked NV.
