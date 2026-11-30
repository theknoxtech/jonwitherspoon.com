// Domain 5: Monitor and maintain Azure resources (ids 5001-5014)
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
