// Domain 5: Monitor and maintain Azure resources (ids 5001-5066)
add(5001, D5, "Azure Monitor metrics and logs", "For how long does Azure Monitor keep platform metrics?",
  ["93 days"],
  ["30 days", "90 days", "180 days"],
  "Platform and custom metrics are kept for 93 days, and a single Metrics chart can query at most 30 days at a time.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/data-platform-metrics");
add(5002, D5, "Azure Monitor metrics and logs", "A Log Analytics workspace uses the default retention. Which two tables keep data for 90 days at no extra cost?",
  ["Usage", "AzureActivity"],
  ["Heartbeat", "SecurityEvent", "Perf"],
  "Default retention is 30 days, except the Usage and AzureActivity tables, which keep 90 days free.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure");
add(5003, D5, "Azure Monitor metrics and logs", "You need the resource logs of a Key Vault in a Log Analytics workspace. What should you do?",
  ["Create a diagnostic setting on the Key Vault"],
  ["Nothing, because resource logs are collected by default", "Install the Azure Monitor Agent on the vault", "Create a metric alert rule on the vault"],
  "Resource logs are not collected by default. A diagnostic setting sends them to a workspace, storage account or event hub.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings");
add(5004, D5, "Azure Monitor metrics and logs", "Which KQL query counts the heartbeats of each computer in the last hour?",
  ["Heartbeat | where TimeGenerated > ago(1h) | summarize count() by Computer"],
  ["Heartbeat | where TimeGenerated < ago(1h) | summarize count() by Computer", "Heartbeat | project TimeGenerated, ago(1h) | summarize count() Computer", "Heartbeat | take 1h | where Computer == count() | summarize by Computer"],
  "A query starts with a table name. Use where with ago() to limit the time, and summarize with by to group the rows.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries");
add(5005, D5, "Azure Monitor metrics and logs", "Contoso must collect guest OS logs from its VMs now that the Log Analytics agent is retired. What should it use?",
  ["Azure Monitor Agent with data collection rules"],
  ["The Dependency agent with a diagnostic setting", "The Network Watcher extension with a data collection rule", "Azure Arc with a Service Health alert"],
  "The Azure Monitor Agent, configured through data collection rules, replaces the retired Log Analytics agent for guest data.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-migration");
add(5006, D5, "Azure Monitor and alerts", "An alert fires but the email receiver in the action group never gets a message. The receiver was never verified within 30 minutes of saving. What should you do?",
  ["Use Resend to send a new verification email"],
  ["Recreate the alert rule with a lower severity", "Set the action group region to Global", "Add a second email receiver with the same address"],
  "Email receivers must pass a one-time passcode check within 30 minutes of saving. If it expires, use Resend.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups");
add(5007, D5, "Azure Monitor and alerts", "Contoso patches servers every Saturday night and wants no alert notifications during that window, while alerts are still recorded. What should you create?",
  ["An alert processing rule with a suppression schedule"],
  ["A diagnostic setting that sends the alerts to a storage account", "An action group with the enabled setting changed to false on Saturday", "A metric alert whose severity is lowered to 4 for Saturdays"],
  "A suppression rule stops notifications but suppressed alerts still appear in the alert list. Changes can take up to 30 minutes.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules");
add(5008, D5, "Azure Monitor and alerts", "Which two permissions are needed to create an alert rule?",
  ["Read on the target resource", "Write on the rule's resource group"],
  ["Write permission on every target resource", "Delete on the action group and its receivers", "Global Administrator in the Entra ID tenant"],
  "You need Read on the target, Write on the rule's resource group, and Read on the action group.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview");
add(5009, D5, "Azure Monitor and alerts", "A connection monitor uses an Azure VM as its source. What must be installed on the source VM?",
  ["The Network Watcher extension"],
  ["The Dependency agent on the destination", "An Azure Arc agent on the source VM", "An Azure Bastion client extension"],
  "Azure VM sources need the Network Watcher extension. On-premises sources need Azure Arc and the Azure Monitor Agent.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview");
add(5010, D5, "Azure Backup and recovery", "A Recovery Services vault already protects a VM. An admin wants to change its storage replication from GRS to LRS. What is the result?",
  ["It is not possible while the vault has backup items"],
  ["It works, and existing recovery points are converted", "It works only for vaults in a paired region", "It works after the VM is deallocated"],
  "A vault defaults to GRS. You can change the storage redundancy only while the vault has no backup items.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare");
add(5011, D5, "Azure Backup and recovery", "An admin wants to turn off soft delete on a Recovery Services vault in a public Azure region before deleting it. What is the result?",
  ["It cannot be turned off in public Azure regions"],
  ["It can be turned off in the vault properties", "It can be turned off only by a Global Administrator", "It can be turned off with an older API version"],
  "Soft delete cannot be disabled in public regions in any client or API version. The default retention is 14 days.",
  "https://learn.microsoft.com/en-us/azure/backup/secure-by-default");
addo(5012, D5, "Azure Backup and recovery", "You need to delete a Recovery Services vault that protects a VM, and then its resource group. Put the steps in the correct order.",
  ["Delete the alert rules and diagnostic settings", "Unmount disks for any open file recovery session", "Stop protection and delete the backup data", "Remove remaining items such as private endpoints", "Delete the vault", "Delete the resource group"],
  ["Disable soft delete on the vault", "Rotate the VM disk keys"],
  [],
  "The vault must be empty of backup items and registered servers before it can be deleted. Deleted backup data stays in a soft-deleted state first.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault");
add(5013, D5, "Azure Backup and recovery", "To recover files from a VM backup, the recovery script runs on a machine in your network. Which two outbound ports must be open?",
  ["443", "3260"],
  ["445", "22", "3389"],
  "The file recovery script mounts the recovery point over iSCSI, so outbound port 3260 and port 443 are required.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm");
addo(5014, D5, "Azure Backup and recovery", "You are using Azure Site Recovery to move a VM to its secondary region and then protect it there. Put the steps in the correct order.",
  ["Run a disaster recovery drill", "Fail over the VM", "Commit the failover", "Re-protect the VM"],
  ["Delete the replication policy", "Enable soft delete on the cache storage account"],
  [],
  "Commit deletes the recovery points of the VM, and re-protect needs the status Failover committed.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback");
add(5015, D5, "Azure Monitor metrics and logs", "Which statement about Azure platform metrics is correct?",
  ["They are collected automatically at no ingestion or storage charge"],
  ["They need a diagnostic setting before any data is stored in the metrics database", "They are billed per gigabyte once they are older than 30 days in the metrics store", "They are collected only after the Azure Monitor Agent is installed on the resource"],
  "Platform metrics are collected automatically, usually once a minute, with no ingestion or storage charge. No diagnostic setting or agent is needed to see them in Metrics.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/data-platform-metrics");
add(5016, D5, "Azure Monitor metrics and logs", "A team wants to keep Log Analytics data available for interactive queries for as long as possible. What is the maximum analytics retention of a table?",
  ["730 days"],
  ["365 days", "2,556 days", "4,383 days"],
  "Analytics retention goes up to 730 days. Total retention, which includes the long-term part, can reach 12 years (4,383 days), but long-term data is not kept for interactive queries.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure");
add(5017, D5, "Azure Monitor metrics and logs", "An admin deleted a Log Analytics workspace directly yesterday and now needs it back. What is true?",
  ["It can be recovered, because it is soft-deleted for 14 days"],
  ["It cannot be recovered, because deleted workspaces are removed at once", "It can be recovered, but only within the first 24 hours after deletion", "It can be recovered only after a support request to restore the data"],
  "A deleted workspace is soft-deleted for 14 days and its name stays reserved during that time. If it was deleted by deleting its resource group, recovery fails until that group is created again.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/delete-workspace");
add(5018, D5, "Azure Monitor metrics and logs", "A Log Analytics workspace reaches its daily cap. What happens next?",
  ["Billable ingestion stops for Analytics and Basic tables until the reset hour"],
  ["Ingestion continues but the data is kept for only 7 days instead of 30", "Ingestion stops for every table, including Auxiliary tables, until midnight UTC", "All queries on the workspace are blocked until an admin raises the cap"],
  "When the cap is hit, billable ingestion stops for Analytics and Basic tables, and Auxiliary tables are exempt. The reset hour differs per workspace and cannot be configured. Querying still works.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/daily-cap");
add(5019, D5, "Azure Monitor metrics and logs", "Heartbeat rows store a computer name as WEB01. Which filter also matches it when you type web01?",
  ["Computer =~ 'web01'"],
  ["Computer == 'web01'", "Computer = 'web01'", "Computer equals 'web01'"],
  "KQL is case sensitive. The == operator is case sensitive and =~ is case insensitive. A single = and the word equals are not comparison operators in KQL.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries");
add(5020, D5, "Azure Monitor metrics and logs", "Which query counts the Perf rows of the last 30 minutes in 5-minute buckets?",
  ["Perf | where TimeGenerated > ago(30m) | summarize count() by bin(TimeGenerated, 5m)"],
  ["Perf | where TimeGenerated > ago(5m) | summarize count() by bin(TimeGenerated, 30m) | take 6", "Perf | project TimeGenerated, ago(30m) | summarize count() 5m by TimeGenerated | take 30", "search Perf | where ago(30m) | summarize count() by TimeGenerated, 5m | project bin"],
  "Start with the table, filter the time with where and ago(), then summarize by bin(TimeGenerated, 5m). The window goes in ago() and the bucket size goes in bin(), so the first wrong option swaps them.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries");
add(5021, D5, "Azure Monitor metrics and logs", "A query on SecurityEvent uses where Level > 2, but Level is stored as a string. How should you fix it?",
  ["Convert it with toint(Level)"],
  ["Compare it with the =~ operator", "Wrap it in ago(Level)", "Add take 2 after the where"],
  "The Level column in SecurityEvent is a string, so numeric comparisons need it converted with toint(). =~ is a case-insensitive text match, ago() builds a time, and take returns arbitrary rows.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries");
add(5022, D5, "Azure Monitor metrics and logs", "Which two rules apply to diagnostic settings?",
  ["A resource can have at most five diagnostic settings", "One setting has at most one destination of each type"],
  ["A setting can send to up to five Log Analytics workspaces at once", "Resource logs are collected by default once a setting exists", "A resource can be chosen as its own destination in the portal"],
  "Each resource allows five settings and each setting one destination of each type. Resource logs are not collected without a setting, and the portal blocks choosing the resource itself as destination.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings");
add(5023, D5, "Azure Monitor metrics and logs", "Resource logs of a vault in West Europe are sent to a storage account, but no data arrives. What should you check first?",
  ["Whether the storage account is in the same region as the resource"],
  ["Whether the storage account uses Premium performance for faster writes", "Whether the diagnostic setting selects the AllLogs metric category", "Whether the storage account is in a different subscription from the vault"],
  "Storage and event hub destinations must be in the same region as a regional resource, and Premium storage is not supported. AllMetrics is the metric category, and data can take up to 90 minutes to appear.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings");
add(5024, D5, "Azure Monitor metrics and logs", "You want the subscription activity log in a Log Analytics workspace. What do you create?",
  ["A diagnostic setting at subscription scope"],
  ["A diagnostic setting on each resource group", "A data collection rule on each virtual machine", "A metric alert rule at subscription scope"],
  "The activity log is a subscription-level log, so it needs a diagnostic setting created at subscription scope. Resource groups and VMs do not own it, and an alert rule does not collect data.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings");
add(5025, D5, "Azure Monitor metrics and logs", "Which value selects every resource log category of a resource in a diagnostic setting?",
  ["The allLogs group"],
  ["The AllMetrics category", "The audit category group", "The AllEvents category"],
  "The category groups allLogs and audit group the log categories, and allLogs covers all of them. AllMetrics is the metric category, and audit covers only audit-type logs.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings");
add(5026, D5, "Azure Monitor metrics and logs", "What links a virtual machine to a data collection rule so that the Azure Monitor Agent receives it?",
  ["A data collection rule association"],
  ["A diagnostic setting on the virtual machine", "An action group with a webhook receiver", "A connection monitor test group"],
  "A rule only takes effect once an association links a resource to it, and the agent retrieves its rules after the association exists. Diagnostic settings, action groups and test groups do not link agents to rules.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview");
add(5027, D5, "Azure Monitor metrics and logs", "A VM was migrated to the Azure Monitor Agent and a data collection rule. What should you do to avoid duplicate data?",
  ["Remove the Log Analytics agent"],
  ["Keep both agents on the VM", "Delete the data collection rule", "Remove the Azure Monitor Agent"],
  "After migration the old Log Analytics agent should be removed so the same data is not collected twice. Keeping both agents duplicates data, and removing the rule or the new agent stops collection.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-migration");
add(5028, D5, "Azure Monitor metrics and logs", "Which two kinds of VM data need the Azure Monitor Agent with data collection rules?",
  ["Guest OS metrics", "Guest OS logs"],
  ["Platform host metrics", "Activity log entries", "Azure Advisor recommendations"],
  "Host metrics are collected automatically and free. Guest metrics and logs need the Azure Monitor Agent and data collection rules. The activity log needs a subscription diagnostic setting.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/monitor-vm");
add(5029, D5, "Azure Monitor and alerts", "Contoso needs one alert rule that runs a query over VMs in two regions and two subscriptions. Which rule type fits?",
  ["A log alert rule"],
  ["A metric alert rule", "An activity log alert rule", "A Service Health alert rule"],
  "One metric rule can cover many resources only when they have the same type and region. Log alert rules can span subscriptions and regions.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview");
add(5030, D5, "Azure Monitor and alerts", "Which statement about alert state is correct?",
  ["All activity log alerts are stateless"],
  ["Metric alerts resolve after one check without the condition", "A stateful alert fires again at every evaluation until it is closed", "Stateful alerts can be created only from log queries"],
  "Stateful alerts fire once until they are resolved. Metric alerts resolve after three consecutive checks without the condition, and all activity log alerts are stateless.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview");
add(5031, D5, "Azure Monitor and alerts", "Which two are user response values for an alert instance?",
  ["Acknowledged", "Closed"],
  ["Suppressed by a rule", "Dismissed", "Postponed"],
  "The user response values are New, Acknowledged and Closed. Dismissed and Postponed are states of Advisor recommendations, and a suppression is something a processing rule does to notifications.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview");
add(5032, D5, "Azure Monitor and alerts", "How many action groups can a single alert rule trigger, and how do they run?",
  ["Up to five, run at the same time"],
  ["Only one, run when the alert fires", "Up to ten, run in the order listed", "Up to three, run one after the other"],
  "A rule can use up to five action groups, which run concurrently in no set order.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups");
add(5033, D5, "Azure Monitor and alerts", "An alert fires and its action group sends nothing at all, although the email receiver was verified. What is the most likely cause?",
  ["The action group is disabled"],
  ["The alert rule uses a stateless evaluation", "The action group region is set to Global", "The workspace retention is below 31 days"],
  "An action group with enabled set to false sends nothing. Region Global is a normal setting, and state or workspace retention does not stop notifications.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups");
add(5034, D5, "Azure Monitor and alerts", "Which action group setting is required for Service Health alerts?",
  ["The region is set to Global"],
  ["The region matches the subscription home region", "The short name is the same as the alert rule name", "The email receiver uses the Owner role"],
  "Service Health alerts need the action group region set to Global.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups");
add(5035, D5, "Azure Monitor and alerts", "A suppression alert processing rule covers a whole subscription for the weekend. Which alerts can still notify?",
  ["Service Health alerts"],
  ["Metric alerts on the VMs", "Log alerts on the workspace", "Alerts that come from Azure Backup"],
  "Alert processing rules do not affect Service Health alerts. Metric, log and backup alerts in scope are suppressed, and they still appear in the alert list.",
  "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules");
add(5036, D5, "Azure Monitor and alerts", "Azure Backup alerts have no action group field. How do you send them to the operations team by email?",
  ["Add an action group with an alert processing rule"],
  ["Edit the backup policy to include an action group", "Create a diagnostic setting that targets an action group", "Give the team the Backup Reader role on the vault"],
  "Backup alerts have no action group field, so an alert processing rule that applies an action group is the way to add one. Policies and roles do not send notifications.",
  "https://learn.microsoft.com/en-us/azure/backup/configure-reports");
add(5037, D5, "Azure Monitor and alerts", "When is Network Watcher enabled automatically in a region?",
  ["When a virtual network is created or updated there"],
  ["When a storage account is created there", "When a diagnostic setting is created there", "Only when an admin enables it in each resource group"],
  "Network Watcher is enabled automatically in a region when a virtual network is created or updated. There is one instance per region per subscription.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview");
add(5038, D5, "Azure Monitor and alerts", "A connection monitor test has no thresholds set and shows the state Fail. What does that mean?",
  ["All of the checks failed"],
  ["More than 10 percent of the checks failed", "The round trip time went above 750 ms", "The test is created but has not started"],
  "With no threshold set, Fail means 100 percent of the checks failed. Ten percent failed checks and 750 ms are the default Warning thresholds, and Not Running means the test has not started.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview");
add(5039, D5, "Azure Monitor and alerts", "Which three protocols can a connection monitor use for its checks?",
  ["TCP", "ICMP", "HTTP"],
  ["SMTP", "FTP", "SNMP"],
  "A connection monitor checks with TCP, ICMP or HTTP and stores its data in Log Analytics.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview");
add(5040, D5, "Azure Monitor and alerts", "An on-premises server must be a source in a connection monitor. What does it need?",
  ["Azure Arc and the Azure Monitor Agent"],
  ["The Network Watcher extension only", "The Dependency agent and the Log Analytics agent", "A VPN gateway and a packet capture session"],
  "On-premises sources need Azure Arc and the Azure Monitor Agent. The extension is for Azure VM sources, and Connection Monitor no longer supports the Log Analytics agent.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview");
add(5041, D5, "Azure Monitor and alerts", "Which two are Azure Advisor recommendation categories?",
  ["Cost", "Reliability"],
  ["Compliance", "Governance", "Connectivity"],
  "Advisor has five categories: Reliability, Security, Performance, Cost and Operational excellence.",
  "https://learn.microsoft.com/en-us/azure/advisor/advisor-overview");
add(5042, D5, "Azure Monitor and alerts", "Which three states can a user set on an Azure Advisor recommendation?",
  ["Postponed", "Dismissed", "Completed"],
  ["Acknowledged", "Closed", "Deferred"],
  "The user states in Advisor are Postponed, Dismissed and Completed. Acknowledged and Closed are alert states in Azure Monitor.",
  "https://learn.microsoft.com/en-us/azure/advisor/advisor-overview");
add(5043, D5, "Azure Backup and recovery", "Which vault holds backups of Azure virtual machines?",
  ["A Recovery Services vault"],
  ["A Backup vault", "A Data Protection vault in each region", "A Resource Guard in the same subscription"],
  "Azure VM backups go to a Recovery Services vault. A Backup vault holds the newer workloads such as blobs, PostgreSQL and disks, and a Resource Guard only adds multi-user authorization.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview");
add(5044, D5, "Azure Backup and recovery", "A VM in West US is not listed when you enable backup from a vault in East US. What is the cause?",
  ["The vault must be in the same region as the VM"],
  ["The VM must be deallocated before it is listed", "The vault must use geo-redundant storage first", "The vault must be in a different resource group than the VM"],
  "A vault must be in the same region as the VM it protects. Redundancy and resource group do not change that.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare");
add(5045, D5, "Azure Backup and recovery", "Which two statements about cross-region restore for VM backups are correct?",
  ["The vault uses geo-redundant storage", "Replace existing is not supported"],
  ["The source VM must be deallocated first", "The original VM is always replaced", "The vault must use zone-redundant storage"],
  "Cross-region restore needs a vault with geo-redundant storage and does not support replace existing. It does not require a deallocated VM and does not replace the original.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas");
add(5046, D5, "Azure Backup and recovery", "A VM needs a backup every 6 hours. What kind of policy do you use?",
  ["An Enhanced policy"],
  ["A Standard policy with a daily and weekly schedule", "The Default policy with five days of instant restore", "A Standard policy with the frequency set to 6 hours"],
  "A Standard policy runs one backup a day. An Enhanced policy backs up every 4, 6, 8, 12 or 24 hours.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas");
add(5047, D5, "Azure Backup and recovery", "Which backup frequencies can you schedule in a VM backup policy?",
  ["Daily or weekly"],
  ["Monthly or yearly", "Hourly only", "Weekly or monthly"],
  "A policy schedule is daily or weekly. Monthly and yearly are retention settings only.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas");
add(5048, D5, "Azure Backup and recovery", "A VM is shut down when its scheduled backup runs. What type of recovery point is created?",
  ["A crash-consistent recovery point"],
  ["An application-consistent recovery point", "A file-system consistent recovery point", "No recovery point, the job is skipped"],
  "A VM that is shut down gives crash-consistent backups only.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas");
add(5049, D5, "Azure Backup and recovery", "Which change is known to break scheduled VM backups?",
  ["A lock on the resource group of the VM"],
  ["Moving the VM to another subnet in the same virtual network", "Adding a tag to the VM and to its resource group", "Changing the VM size to another size in the same series"],
  "A resource group lock breaks backups. Subnet changes, tags and size changes are not listed as blockers.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas");
add(5050, D5, "Azure Backup and recovery", "How many days can the instant recovery snapshot retention of a VM backup policy be set to?",
  ["1 to 5 days"],
  ["1 to 30 days", "7 to 35 days", "14 to 180 days"],
  "The default policy keeps instant recovery snapshots for 2 days and the range is 1 to 5 days. The 14 to 180 day range belongs to soft delete.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare");
add(5051, D5, "Azure Backup and recovery", "What range can you configure for the soft delete retention of a vault?",
  ["14 to 180 days"],
  ["1 to 14 days", "7 to 90 days", "30 to 365 days"],
  "Soft delete keeps data 14 days by default and can be set from 14 to 180 days. The first 14 days are free and extra days are billed.",
  "https://learn.microsoft.com/en-us/azure/backup/secure-by-default");
add(5052, D5, "Azure Backup and recovery", "Soft delete retention is 14 days when a VM backup item is deleted. Later you change the retention to 60 days. Which period applies to that item?",
  ["14 days, the setting in force when it was deleted"],
  ["60 days, because the new value applies to all items", "The longer of the two values, 60 days, for new and old items", "Retention restarts each time the setting changes"],
  "The retention in force at the moment of deletion governs the item.",
  "https://learn.microsoft.com/en-us/azure/backup/secure-by-default");
add(5053, D5, "Azure Backup and recovery", "You restore a soft-deleted VM backup item. In which state does it return?",
  ["Stop protection with retain data"],
  ["Protection enabled with the old policy", "Protection paused until the next schedule", "Soft deleted with a new 14-day period"],
  "A restored soft-deleted item returns in the Stop protection with retain data state. An item that is still soft deleted cannot be re-protected in the same vault.",
  "https://learn.microsoft.com/en-us/azure/backup/secure-by-default");
add(5054, D5, "Azure Backup and recovery", "How long is the password-protected file recovery script valid after you download it?",
  ["12 hours"],
  ["1 hour", "24 hours", "7 days"],
  "The script or executable is valid for 12 hours. Unmounting the disks invalidates it at once.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm");
add(5055, D5, "Azure Backup and recovery", "Which two things prevent file recovery from a VM backup?",
  ["The VM is encrypted with Azure Disk Encryption", "LVM or RAID is used inside the VM"],
  ["The VM runs Windows instead of Linux", "The VM is in another resource group than the vault", "The vault uses geo-redundant storage"],
  "File recovery is not supported for Azure Disk Encryption VMs or for Storage Spaces, LVM or RAID on the same VM. Windows VMs are supported with an executable.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm");
add(5056, D5, "Azure Backup and recovery", "What can happen if you leave the disks mounted after a file recovery?",
  ["The next backup might fail"],
  ["The recovery point is deleted from the vault right away", "The VM is moved to the Stop protection state", "The vault storage replication changes to locally redundant"],
  "Disks left mounted can make the next backup fail with the error UserErrorUnableToOpenMount. Use Unmount disks when you finish.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm");
add(5057, D5, "Azure Backup and recovery", "Backup Reports must be set up for a vault. What is required?",
  ["A vault diagnostic setting to Log Analytics"],
  ["A data collection rule on every protected VM", "A Power BI workspace linked to the vault", "A storage account in the vault region"],
  "Backup Reports use Log Analytics and workbooks, fed by a diagnostic setting on the vault. The workspace can be in any subscription or region.",
  "https://learn.microsoft.com/en-us/azure/backup/configure-reports");
add(5058, D5, "Azure Backup and recovery", "A team configures Backup Reports and sees no data on the same day. What explains it?",
  ["The first data can take up to 24 hours to arrive"],
  ["Reports need a week of backup history before they show data", "The workspace must be in the same region as the vault", "Reports are refreshed only once a month from Power BI"],
  "First data can take up to 24 hours, and the reports leave out the current partial UTC day, so you see data about 2 days after setup. The workspace may be in any region.",
  "https://learn.microsoft.com/en-us/azure/backup/configure-reports");
add(5059, D5, "Azure Backup and recovery", "A VM replicates with the default Azure Site Recovery policy. How often is a crash-consistent recovery point created?",
  ["Every 5 minutes"],
  ["Every 60 minutes", "Every 4 hours", "Every 24 hours"],
  "Under the default policy a crash-consistent point is created every 5 minutes (fixed). Recovery points are kept 1 day, and app-consistent snapshots are disabled.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-architecture");
add(5060, D5, "Azure Backup and recovery", "Which two statements are true of the default Azure Site Recovery replication policy?",
  ["Recovery points are kept for 1 day", "App-consistent snapshots are disabled"],
  ["Recovery points are kept for 7 days", "App-consistent snapshots run every hour", "Crash-consistent points are made every hour"],
  "The default policy keeps recovery points 1 day and has app-consistent snapshots turned off (0 hours). Crash-consistent points come every 5 minutes.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-architecture");
add(5061, D5, "Azure Backup and recovery", "Which failover recovery point choice gives the lowest RPO, meaning the least data loss?",
  ["Latest"],
  ["Latest processed", "Latest app-consistent", "Custom"],
  "Latest has the lowest RPO. Latest processed has the lowest RTO because nothing needs processing first.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback");
add(5062, D5, "Azure Backup and recovery", "Which recovery point choice is available only when you fail over a single VM, not a recovery plan?",
  ["Custom"],
  ["Latest", "Latest processed", "Latest app-consistent"],
  "Custom works for a single VM only and cannot be used with a recovery plan.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback");
add(5063, D5, "Azure Backup and recovery", "What is the effect of committing a failover in Azure Site Recovery?",
  ["All recovery points of that VM are deleted"],
  ["The VM is protected again in the original region", "The replication policy is deleted from the vault", "The cache storage account is deleted automatically"],
  "Commit deletes all recovery points of that VM in Site Recovery. Re-protect is a separate step that needs the status Failover committed.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback");
add(5064, D5, "Azure Backup and recovery", "Which status must a VM have before you can re-protect it?",
  ["Failover committed"],
  ["Failover in progress", "Replication healthy", "Test failover complete"],
  "Re-protect needs the status Failover committed. The order is Failover, Commit, Re-protect.",
  "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback");
addo(5065, D5, "Azure Backup and recovery", "You must restore single files from a VM backup. Put the steps in the correct order.",
  ["Select the restore point on the File Recovery page", "Download the executable or script", "Copy the password shown in the portal", "Run the file on a compatible machine as administrator", "Copy the files you need", "Unmount the disks"],
  ["Restore the entire VM to a new VM", "Delete the recovery point after copying"],
  [],
  "The script is password protected and valid for 12 hours. Unmounting the disks at the end invalidates it and avoids a failed next backup.",
  "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm");
addo(5066, D5, "Azure Backup and recovery", "You want Backup Reports for a vault. Put the steps in the correct order.",
  ["Create a Log Analytics workspace", "Create a diagnostic setting on the vault that sends data to the workspace", "Wait for the first data, which can take up to 24 hours", "Open Backup Reports, which start about 2 days after setup"],
  ["Create a Power BI workspace for the vault", "Install the Dependency agent on the vault"],
  [],
  "Reports use Log Analytics and workbooks, so the vault diagnostic setting comes first. The current partial UTC day is left out of the reports.",
  "https://learn.microsoft.com/en-us/azure/backup/configure-reports");
