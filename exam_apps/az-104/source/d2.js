// Domain 2: Implement and manage storage (ids 2001-2086)
add(2001, D2, "Storage redundancy", "Contoso needs a storage account that copies data synchronously across three or more availability zones in one region. Which redundancy option should you choose?",
  ["Zone-redundant storage (ZRS)"],
  ["Locally redundant storage (LRS)", "Geo-redundant storage (GRS)", "Read-access geo-redundant storage (RA-GRS)"],
  "ZRS writes synchronously to three or more zones in the primary region. LRS keeps copies in one datacenter, and GRS adds an asynchronous copy in another region.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2002, D2, "Storage redundancy", "How is data stored in a geo-zone-redundant (GZRS) storage account?",
  ["As ZRS in the primary region and LRS in the secondary region"],
  ["As LRS in the primary region and ZRS in the secondary region", "As ZRS in both the primary region and the secondary region", "As LRS in both the primary region and the secondary region"],
  "GZRS is ZRS in the primary region plus an asynchronous copy that is LRS in the paired secondary region. GRS is the same idea with LRS in both.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2003, D2, "Storage redundancy", "Contoso plans to move rarely used blobs to the archive tier. Which redundancy option can the storage account use?",
  ["GRS"],
  ["ZRS", "GZRS", "RA-GZRS"],
  "The archive tier is not supported on accounts that use ZRS, GZRS or RA-GZRS. LRS and GRS accounts support it.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2004, D2, "Blob storage tiers and lifecycle", "A blob is moved to the archive tier and deleted after 120 days. How is the early-deletion fee calculated?",
  ["You are billed as if the blob stayed for 180 days"],
  ["You are billed only for the 120 days stored in archive","You are billed as if the blob stayed for 90 days", "You are billed as if the blob stayed for 30 days"],
  "Archive has a 180-day minimum. Deleting earlier charges a prorated early-deletion fee for the remaining days.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2005, D2, "Blob storage tiers and lifecycle", "Which two statements about minimum storage durations for access tiers are true?",
  ["The cool tier has a 30-day minimum", "The archive tier has a 180-day minimum"],
  ["The cold tier has a 30-day minimum", "The cool tier has a 90-day minimum", "The archive tier has a 90-day minimum period"],
  "The minimums are 30 days for cool, 90 days for cold and 180 days for archive. Early deletion is charged for the remaining time.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2006, D2, "Blob storage tiers and lifecycle", "You create a lifecycle management policy to move blobs to cool. Ten minutes later no blob has moved. What is the most likely reason?",
  ["Policies run once a day and changes can take up to 24 hours"],
  ["Lifecycle policies apply only to blobs that are already archived", "Lifecycle policies need the storage account keys rotated first", "Lifecycle policies run only when a blob is read by an app"],
  "The policy engine runs once a day, so a new or changed policy can take up to 24 hours to take effect.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
add(2007, D2, "Blob storage tiers and lifecycle", "A lifecycle rule must move blobs to cool when they were last accessed 30 days ago. What must you enable first?",
  ["Access tracking on the storage account"],
  ["Change feed on the storage account", "Blob versioning on the storage account", "Blob soft delete on the storage account"],
  "Last-access-time conditions only work when last access tracking is enabled on the account.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-configure");
add(2008, D2, "Blob protection and recovery", "Blob versioning is on. An engineer needs to delete a previous version of a blob. Which built-in role includes the needed permission?",
  ["Storage Blob Data Owner"],
  ["Storage Blob Data Contributor", "Storage Blob Data Reader", "Storage Account Contributor"],
  "Deleting a previous version needs the deleteBlobVersion action. Storage Blob Data Owner has it, but Data Contributor does not.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview");
add(2009, D2, "Blob protection and recovery", "Versioning is enabled and a blob was overwritten by mistake. You need to bring back the earlier content. What should you do?",
  ["Copy the previous version over the base blob"],
  ["Run Undelete Blob to promote the previous version", "Disable versioning to revert to the last version", "Restore the blob from a file share snapshot"],
  "Restoring a version means copying it over the base blob. Undelete does not promote any version.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview");
add(2010, D2, "Blob protection and recovery", "Blob soft delete is on with 14 days of retention. A user deletes a whole container. Can the container be restored with blob soft delete?",
  ["No, because container soft delete is a separate setting"],
  ["Yes, by running Undelete Blob on the deleted container again", "Yes, by promoting the container's versions", "Yes, because blob soft delete covers its containers"],
  "Blob soft delete cannot restore a deleted container. Container soft delete must be enabled on its own, and versioning does not protect containers either.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview");
add(2011, D2, "Azure Files and File Sync", "Which statement about soft delete for Azure Files is true?",
  ["It protects the whole share, not single files"],
  ["It protects single files inside the share as well", "It is switched off by default for new accounts", "Its retention range is only 1 to 30 days"],
  "Share soft delete is on by default for new accounts, with 1 to 365 days of retention. For single files use share snapshots or backup.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion");
add(2012, D2, "Azure Files and File Sync", "Which two statements about Azure Files share snapshots are true?",
  ["A share can have up to 200 snapshots", "Snapshots are incremental and read-only"],
  ["Snapshots count toward the share size", "Snapshots survive deletion of the share", "Snapshots are read-write copies"],
  "Share snapshots are incremental and read-only, with up to 200 per share. Deleting a share deletes its snapshots.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files");
add(2013, D2, "Azure Files and File Sync", "A server volume of 200 GiB uses Azure File Sync cloud tiering with a volume free space policy of 20 percent. How much free space does the policy keep?",
  ["40 GiB"],
  ["20 GiB", "60 GiB", "160 GiB"],
  "The volume free space policy is per volume. Twenty percent of 200 GiB is 40 GiB kept free by tiering cold files.",
  "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-cloud-tiering-overview");
add(2014, D2, "Storage security and SAS", "You created a private endpoint for the blob service of a storage account, but clients can still reach it over the public endpoint. What should you do?",
  ["Set the storage firewall default action to deny"],
  ["Delete the privatelink DNS zone from the VNet", "Create a second private endpoint for the dfs service", "Enable a service endpoint on the subnet"],
  "A private endpoint does not close the public endpoint. The storage firewall governs public access, so set it to deny.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints");
add(2015, D2, "Storage security and SAS", "You issued a service SAS tied to a stored access policy and now need to revoke it without rotating account keys. What should you do?",
  ["Delete the policy or set its expiry in the past"],
  ["Run az storage account revoke-delegation-keys for it", "Regenerate key2 and move every app over to it", "Disable blob versioning on the whole account"],
  "Revoking the stored access policy invalidates the SAS tied to it. Revoking delegation keys only affects user delegation SAS.",
  "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy");
add(2016, D2, "Storage security and SAS", "You rotate both access keys of a storage account. Which two kinds of shared access signature stop working?",
  ["Service SAS", "Account SAS"],
  ["User delegation SAS", "A SAS signed through Entra ID", "A SAS created with azcopy login"],
  "Service and account SAS are signed with the account keys, so rotation invalidates them. User delegation SAS is signed with Entra credentials.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage");
addo(2017, D2, "Storage security and SAS", "You need to rotate storage account keys with no downtime for the apps that use them. Put the steps in the correct order.",
  ["Switch the apps to use key2", "Regenerate key1", "Switch the apps to use key1", "Regenerate key2"],
  ["Disable Shared Key access", "Delete the storage account"],
  [],
  "Apps always use a key that is not being regenerated. Rotate one key, move the apps, then rotate the other.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage");
add(2018, D2, "Replication and failover", "You plan object replication between two storage accounts. Which two features must be enabled?",
  ["Change feed on the source account", "Blob versioning on both accounts"],
  ["Hierarchical namespace on both accounts", "Blob soft delete on the destination", "Last access tracking on the source"],
  "Object replication needs change feed on the source and versioning on both accounts. Hierarchical namespace accounts are not supported.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview");
add(2019, D2, "Replication and failover", "A GRS storage account goes through an unplanned customer-managed failover. What is the redundancy of the account afterwards?",
  ["LRS in the new primary region"],
  ["GRS back to the original region", "GZRS in the new primary region", "RA-GRS in both regions"],
  "After an unplanned failover the account becomes LRS and the old primary data is deleted. A planned failover keeps geo-redundancy.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
// Second batch (ids 2020 onward): facts from recon pack 04
add(2020, D2, "Storage redundancy", "A GRS storage account (not read-access) has data in its paired region. Can an app read from the secondary region before any failover?",
  ["No, the secondary is not readable until a failover"],
  ["Yes, through the -secondary endpoint with the same keys", "Yes, but only with a SAS that was created on the secondary", "Yes, read-only, by pointing a client at the paired region"],
  "Only RA-GRS and RA-GZRS expose a readable secondary endpoint. With plain GRS or GZRS the secondary copy is used only after a failover.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2021, D2, "Storage redundancy", "An RA-GRS account is named contosodata. How does an app read the blob data in the secondary region during an outage in the primary?",
  ["Use the contosodata-secondary blob endpoint with the same keys"],
  ["Use the primary endpoint after a DNS change to the secondary", "Create a new account in the paired region and copy the data", "Use the contosodata endpoint with a separate set of secondary keys"],
  "RA-GRS and RA-GZRS add a read-only secondary endpoint that has -secondary added to the account name. The account keys are the same for both endpoints.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2022, D2, "Storage redundancy", "A team will keep Azure Files shares and needs read access to the data in a second region at all times. Which option is not available for Azure Files?",
  ["Read-access geo-redundant storage (RA-GRS)"],
  ["LRS, which keeps three copies in one datacenter", "ZRS, which spreads copies across availability zones", "GRS, which copies data to the paired region"],
  "Azure Files does not support the read-access redundancy options RA-GRS and RA-GZRS. A readable secondary endpoint is not offered for file shares.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2023, D2, "Storage redundancy", "Which two redundancy options can managed disks use?",
  ["Locally redundant storage (LRS)", "Zone-redundant storage (ZRS)"],
  ["GRS, with the copy in the paired region", "GZRS, with zones in the primary region", "RA-GRS, with a readable secondary"],
  "Managed disks support only locally redundant and zone-redundant storage. The geo-redundant options are for storage accounts.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2024, D2, "Storage redundancy", "A GRS account is created in a region. Can the administrator choose which region holds the secondary copy?",
  ["No, the paired region is fixed for the primary region"],
  ["Yes, any region in the same geography at creation time", "Yes, but only after the account is upgraded to GZRS", "Yes, by choosing the region of the first private endpoint"],
  "Geo-redundant storage always copies to the paired region of the primary region. The pairing is fixed and cannot be changed by the customer.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy");
add(2025, D2, "Replication and failover", "Which three types of storage account failover exist?",
  ["Customer-managed planned", "Customer-managed unplanned", "Microsoft-managed"],
  ["Partner-managed failover through a CSP", "Container-level failover per blob container", "Subscription-level failback of all accounts"],
  "Failover can be started by the customer, either planned or unplanned, or by Microsoft in a regional disaster. It always works on the whole account, not on containers.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
add(2026, D2, "Replication and failover", "A GZRS account completes a customer-managed planned failover. What is its redundancy afterwards?",
  ["GRS, as geo-redundancy is kept"],
  ["LRS in the new primary region", "ZRS in the new primary region", "GZRS in the original primary region"],
  "A planned failover keeps geo-redundancy, and GZRS becomes GRS. Only an unplanned failover leaves the account as LRS.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
add(2027, D2, "Replication and failover", "You are about to start an unplanned failover and want to estimate the data that could be lost. What should you check first?",
  ["The Last Sync Time of the account"],
  ["The soft delete retention period of the account", "The change feed retention in days on the account", "The newest version ID of the most used blob"],
  "Last Sync Time shows the point up to which data was copied to the secondary. Anything written after that time may be lost in an unplanned failover.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
add(2028, D2, "Replication and failover", "Which type of account cannot use customer-managed failover?",
  ["A premium block blob account"],
  ["A general-purpose v2 account that uses GZRS", "A general-purpose v2 account that uses GRS", "A general-purpose v2 account that uses RA-GRS"],
  "Premium block blob accounts cannot fail over. Standard geo-redundant general-purpose v2 accounts can.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
add(2029, D2, "Replication and failover", "You want to run a planned failover on an account. Which feature in use on the account blocks it?",
  ["Object replication on the account"],
  ["A stored access policy on a container", "A SAS token that has an IP restriction", "A share snapshot on an Azure Files share"],
  "Planned failover is not supported while change feed, object replication or point-in-time restore is in use.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
add(2030, D2, "Replication and failover", "A storage account holds the cloud endpoint of an Azure File Sync sync group. Can you start a customer-managed failover on it?",
  ["No, Azure File Sync does not support it for that account"],
  ["Yes, and the sync group follows the account automatically", "Yes, but only as a planned failover and not as unplanned", "Yes, after the server endpoints are all set to offline"],
  "Azure File Sync does not support customer-managed account failover. Do not fail over a storage account that holds a cloud endpoint.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance");
add(2031, D2, "Blob storage tiers and lifecycle", "Which access tier cannot be set as the default tier of a storage account?",
  ["Archive tier, never a default"],
  ["Hot, which is the usual default", "Cool, set at account level", "Cold, set at account level"],
  "The default account tier can be hot, cool or cold. Archive cannot be the default tier.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2032, D2, "Blob storage tiers and lifecycle", "Which tier change takes effect instantly, with no rehydration?",
  ["Hot to cool, in the same account"],
  ["Archive to hot, in the same account", "Rehydrating an archived blob to cool", "Moving a blob out of archive to cold"],
  "Cool or cold to hot, and hot to cool, are instant changes. A blob in archive is offline and must be rehydrated first.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2033, D2, "Blob storage tiers and lifecycle", "A blob is in the archive tier. Which statement about rehydrating it is correct?",
  ["It can take up to 15 hours to finish"],
  ["It is instant, as with cool to hot", "It takes up to 15 minutes for any size", "It happens automatically when the blob is read"],
  "Archive data is offline. Rehydration moves it back to an online tier and can take up to 15 hours.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2034, D2, "Blob storage tiers and lifecycle", "A blob in the cold tier is deleted after 40 days. For how many days of storage is the account billed?",
  ["90 days"],
  ["40 days, as the blob was stored", "30 days, the minimum for cool", "180 days, the minimum for archive"],
  "Cold has a 90-day minimum, and early deletion is billed for the remaining days, so the total is 90 days.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2035, D2, "Blob storage tiers and lifecycle", "A lifecycle rule must cover every blob in a container except the ones under the logs/ prefix. How should the filter be written?",
  ["Filters only include, so list the prefixes you want to cover"],
  ["Add an exclude filter for the logs/ prefix to the rule", "Put the logs/ prefix in a second rule set to skip", "Set the logs/ blobs to the hot tier with a blob index tag value"],
  "Lifecycle filters are include-only. There is no exclude filter, so you name the prefixes or blob index tags the rule applies to.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
add(2036, D2, "Blob storage tiers and lifecycle", "Blob soft delete is on with 14 days of retention. A lifecycle rule deletes blobs older than a year. What does the delete do?",
  ["It soft-deletes the blobs for the retention period"],
  ["It removes the blobs permanently and at once", "It moves the blobs to the archive tier first", "It is skipped for as long as blob soft delete is turned on"],
  "With soft delete enabled, a lifecycle delete only soft-deletes the blob. The data is removed after the retention period ends.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
add(2037, D2, "Blob storage tiers and lifecycle", "A lifecycle rule deletes blobs that are protected by an immutability policy. What happens to those blobs?",
  ["The delete action does not work on immutable blobs"],
  ["The policy is removed so that the delete can finish", "The blobs are deleted because lifecycle has priority", "The blobs are moved to archive in place of deletion"],
  "Delete does not work on immutable blobs. Immutability wins over the lifecycle rule.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
add(2038, D2, "Blob storage tiers and lifecycle", "Can a lifecycle management policy rehydrate archived blobs when an app reads them?",
  ["No, lifecycle policies cannot rehydrate archived blobs"],
  ["Yes, if last access tracking is enabled", "Yes, with an action that sets the tier to hot", "Yes, if the blob has a blob index tag set for rehydration"],
  "Lifecycle management cannot rehydrate archived blobs.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
add(2039, D2, "Blob storage tiers and lifecycle", "What does it cost to use lifecycle management policies?",
  ["The policy is free, but Set Blob Tier operations are billed"],
  ["A fixed monthly fee for each policy rule in the account", "A fee per GB of blob data that the rule scans each day", "Nothing at all, as the tier changes are also free of charge here"],
  "Policies are free to use. You pay for the operations that they run, such as Set Blob Tier calls.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-configure");
add(2040, D2, "Blob storage tiers and lifecycle", "You must add one rule to an existing lifecycle policy. How is the policy updated?",
  ["Write the whole policy again, with the old rules and the new one"],
  ["Send only the new rule, which is appended to the policy", "Send only the new rule, which the service merges in", "Send only the new rule, which replaces the oldest rule in the policy"],
  "A lifecycle policy must be written in full, so an update includes every rule that should stay.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
add(2041, D2, "Blob storage tiers and lifecycle", "Which three account types can use lifecycle management policies?",
  ["General-purpose v2", "Premium block blob", "Legacy Blob Storage"],
  ["Premium page blob accounts", "Premium file share accounts", "Table-only accounts"],
  "Lifecycle management applies to block and append blobs in general-purpose v2, premium block blob and legacy Blob Storage accounts.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview");
addo(2042, D2, "Blob storage tiers and lifecycle", "A rule must move blobs to cool 30 days after they were last read. Put the steps in the correct order.",
  ["Enable last access tracking on the account", "Create the lifecycle rule with a last access condition", "Wait up to 24 hours for the policy to run"],
  ["Rotate the account keys", "Enable the change feed"],
  [],
  "Last access conditions only work when tracking is on. Policies run once a day, so a new rule can take up to 24 hours to act.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-configure");
add(2043, D2, "Blob protection and recovery", "An account has a hierarchical namespace for Data Lake Storage. Which feature cannot be used on it?",
  ["Blob versioning"],
  ["Azure role-based access control for data", "A private endpoint for the dfs service", "The hot access tier as the account default"],
  "Blob versioning is not supported on accounts that have a hierarchical namespace.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview");
add(2044, D2, "Blob protection and recovery", "An admin disables blob versioning on an account. What happens to the versions that already exist?",
  ["They stay in place, and no new versions are made"],
  ["They are deleted when the setting is saved", "They are deleted after the soft delete period", "They are all promoted to become the current blob when it is saved"],
  "Disabling versioning stops new versions but leaves the existing versions in the account.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview");
add(2045, D2, "Blob protection and recovery", "An admin cannot disable versioning on a source account. What is the most likely cause?",
  ["An object replication policy exists on the account"],
  ["Blob soft delete is turned on for the account", "A lifecycle policy exists for the account too", "The account has more than 1,000 versions on one of its blobs"],
  "Versioning cannot be disabled while object replication policies exist, because replication depends on versions.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview");
add(2046, D2, "Blob protection and recovery", "Which signed resource value in a SAS token targets a blob version?",
  ["bv"],
  ["bs", "b", "c"],
  "The signed resource value bv targets a blob version.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview");
add(2047, D2, "Blob protection and recovery", "Blob soft delete was turned on for an account without a hierarchical namespace. Now Data Lake tools that use the dfs endpoint fail with EndpointUnsupportedAccountFeatures. Why?",
  ["Soft delete on a flat namespace account blocks the dfs endpoint"],
  ["The dfs endpoint needs a private endpoint to be created", "The retention period was set to less than 7 days", "Versioning must be switched on before the dfs endpoint can be used"],
  "Enabling blob soft delete on an account with a flat namespace blocks the DFS endpoint and also blocks an upgrade to a hierarchical namespace.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview");
add(2048, D2, "Blob protection and recovery", "A delete of a base blob that has snapshots fails. What must the request include?",
  ["The x-ms-delete-snapshots header set to include or only"],
  ["The x-ms-lease-action header set to release it now", "The x-ms-access-tier header set to the hot tier now", "The x-ms-blob-type header set to the block blob type value"],
  "A base blob with snapshots cannot be deleted by itself. The delete must say what to do with the snapshots, either include them or delete only them.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/snapshots-overview");
add(2049, D2, "Azure Files and File Sync", "What is the default soft delete retention for a new Azure Files share?",
  ["7 days"],
  ["14 days", "30 days", "90 days"],
  "Share soft delete is on for new accounts with a default retention of 7 days. It can be set from 1 to 365 days.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion");
add(2050, D2, "Azure Files and File Sync", "A soft-deleted share that had snapshots is undeleted. What is restored?",
  ["The share and its snapshots"],
  ["Only the share, without any snapshots", "Only the snapshots, which become shares", "The share, with all snapshots made read-write"],
  "Restoring a soft-deleted share brings back the share together with its snapshots.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion");
addo(2051, D2, "Azure Files and File Sync", "You must remove a soft-deleted file share at once, before its retention ends. Put the steps in the correct order.",
  ["Undelete the share", "Disable soft delete on the account", "Delete the share"],
  ["Rotate the account keys", "Create a share snapshot"],
  [],
  "A soft-deleted share cannot be purged early directly. Undelete it, turn soft delete off, then delete it so that it is removed for good.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion");
add(2052, D2, "Azure Files and File Sync", "A user has a share-level role through identity-based access but still gets access denied inside the share. What else is needed?",
  ["Directory and file level permissions"],
  ["A SAS token for the file share", "The storage account access key", "A private endpoint for the file service"],
  "Identity-based access needs both share-level permission and directory or file permission. A role at the share level alone is not enough.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview");
add(2053, D2, "Azure Files and File Sync", "An account already uses AD DS for identity-based access to Azure Files. Can Entra Kerberos be turned on in addition?",
  ["No, only one identity source per account is allowed"],
  ["Yes, and the two sources are merged for each user", "Yes, when the shares are all in a premium account", "Yes, if each identity source is assigned to its own share"],
  "A storage account can use only one identity source for Azure Files. The options are AD DS, Entra Domain Services and Entra Kerberos.",
  "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview");
add(2054, D2, "Azure Files and File Sync", "A home worker cannot mount an Azure Files share. Test-NetConnection to port 445 shows TcpTestSucceeded as False. Which two actions give access?",
  ["Connect through a VPN or a private endpoint", "Use Storage Explorer, which uses port 443"],
  ["Rotate the storage account keys on a regular schedule", "Enable soft delete on the file share for 14 days", "Raise the provisioned quota of the file share"],
  "SMB uses port 445, which many ISPs block. A VPN or private endpoint avoids it, and Storage Explorer or REST uses port 443.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/azure-storage/files/connectivity/files-troubleshoot-smb-connectivity");
add(2055, D2, "Azure Files and File Sync", "A Linux client fails to mount an Azure Files share with mount error(115). What is the cause?",
  ["The client does not support SMB 3.x encryption"],
  ["The share name in the command is wrong", "The storage firewall has no rule for the client", "The account key was rotated since the last mount"],
  "Mount error(115) means that the client lacks SMB 3.x encryption support. A wrong share name and denied access give other messages.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/azure-storage/files/connectivity/files-troubleshoot-smb-connectivity");
add(2056, D2, "Azure Files and File Sync", "Which two policies does Azure File Sync cloud tiering offer?",
  ["Volume free space policy", "Date policy"],
  ["File size policy for the largest files", "Share quota policy for each endpoint", "Last writer policy for each sync group"],
  "Cloud tiering uses a volume free space policy and a date policy.",
  "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-cloud-tiering-overview");
add(2057, D2, "Azure Files and File Sync", "How does a tiered file appear on the server volume?",
  ["As a reparse point with a size on disk of zero"],
  ["As a full copy that is marked read-only", "As a shortcut file with a copy of the first 1 MB", "As a symbolic link to the share snapshot"],
  "A tiered file stays in the namespace as a reparse point. Its data is in Azure Files, so its size on disk is zero.",
  "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-cloud-tiering-overview");
add(2058, D2, "Azure Files and File Sync", "A 1 TiB volume has a free space policy of 5 percent. The low-disk mode threshold is the lowest of 10 percent of the volume, the free space policy and 20 GiB. What is the threshold?",
  ["20 GiB"],
  ["51.2 GiB", "102.4 GiB", "10 GiB"],
  "Ten percent of 1 TiB is 102.4 GiB and 5 percent is 51.2 GiB. The lowest of those and 20 GiB is 20 GiB.",
  "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-cloud-tiering-overview");
add(2059, D2, "Storage security and SAS", "Which type of shared access signature does Microsoft recommend, because it is signed with Microsoft Entra credentials and not with an account key?",
  ["User delegation SAS"],
  ["Service SAS signed with the first account key", "Account SAS that covers several storage services", "Service SAS tied to a stored access policy"],
  "A user delegation SAS is secured by Entra credentials and is the recommended type. Service and account SAS are signed with the account key.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview");
add(2060, D2, "Storage security and SAS", "A SAS token is created with a start time of now, and requests that use it fail with 403 for a few minutes. How should the start time be set to avoid this?",
  ["Omit it, or set it at least 15 minutes in the past"],
  ["Set it exactly to the time of creation in UTC", "Set it at least 15 minutes in the future", "Set it to the expiry time minus one hour, or later"],
  "Clock skew between the creator and the service can make a SAS that starts now invalid. Leave the start time out or set it at least 15 minutes back.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview");
add(2061, D2, "Storage security and SAS", "What is the longest time that a user delegation key can be valid?",
  ["7 days"],
  ["24 hours", "30 days", "365 days"],
  "A user delegation key is valid for at most 7 days, so a user delegation SAS cannot outlive it.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli");
add(2062, D2, "Storage security and SAS", "An admin runs az storage blob generate-sas with --auth-mode login but leaves out --as-user. What kind of SAS is created?",
  ["A SAS that is signed with the account key"],
  ["A user delegation SAS that is signed with Entra ID", "A SAS that is limited to read access only", "A SAS that is tied to a stored access policy"],
  "Without --as-user, the command creates a SAS that is signed with the account key. Add --as-user to get a user delegation SAS.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli");
add(2063, D2, "Storage security and SAS", "A user must be able to request a user delegation key. Which built-in role includes the needed permission?",
  ["Storage Blob Data Contributor"],
  ["Reader at the subscription level", "Monitoring Reader on the resource group", "Billing Reader at the subscription level"],
  "Requesting a user delegation key needs the generateUserDelegationKey permission, which Storage Blob Data Contributor includes. Reader roles have no data actions.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli");
add(2064, D2, "Storage security and SAS", "An admin tries to create a sixth stored access policy on a blob container. What happens?",
  ["The request fails with a 400 error, as the limit is 5"],
  ["The oldest policy is removed and the new one is added", "The policy is created and the container is set to read-only", "The policy is created after the account is set to premium"],
  "A container, share, queue or table can have at most five stored access policies. A sixth returns a 400 error.",
  "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy");
add(2065, D2, "Storage security and SAS", "You edit a stored access policy, and a SAS that uses it returns 403 for a short time. What is the likely explanation?",
  ["Policy changes can take up to 30 seconds to apply"],
  ["The account keys must be regenerated after an edit", "A policy edit always invalidates every SAS for good", "The policy needs a new ID for each edit to apply"],
  "Changes to a stored access policy can take up to 30 seconds to take effect, and a SAS may return 403 in that time.",
  "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy");
add(2066, D2, "Storage security and SAS", "Which two kinds of SAS cannot be tied to a stored access policy?",
  ["User delegation SAS", "Account SAS"],
  ["Service SAS for a blob container", "Service SAS for an Azure Files share", "Service SAS for a storage queue"],
  "Stored access policies work only with service SAS. User delegation and account SAS do not support them.",
  "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy");
add(2067, D2, "Storage security and SAS", "Which three actions revoke a service SAS that is tied to a stored access policy?",
  ["Delete the policy", "Rename the ID of the policy", "Set its expiry time in the past"],
  ["Regenerate the user delegation key", "Disable anonymous access on the account", "Enable blob versioning on the account"],
  "A SAS tied to a stored access policy stops working when the policy is deleted, renamed or expired. The other actions do not affect it.",
  "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy");
add(2068, D2, "Storage security and SAS", "Contoso sets a key expiration policy on a storage account. What does it do?",
  ["It only shows a reminder that the keys are due for rotation"],
  ["It rotates the keys automatically on the due date", "It blocks every request that uses an expired key", "It deletes any keys that are older than the number of days set"],
  "A key expiration policy is only a reminder, and it needs both keys to have been rotated once first. It never rotates or disables keys.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage");
add(2069, D2, "Storage security and SAS", "Contoso wants Conditional Access to control all access to blob data. What must be done to the account?",
  ["Disable Shared Key authorization"],
  ["Enable a key expiration policy of 30 days", "Regenerate both access keys every week", "Create a stored access policy on every container"],
  "Requests that use Shared Key or a SAS signed with the account key bypass Conditional Access. Disabling Shared Key forces Entra ID access.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage");
add(2070, D2, "Storage security and SAS", "Which service endpoint lets subnets in any region reach a storage account through a virtual network rule?",
  ["Microsoft.Storage.Global"],
  ["Microsoft.Storage.AllRegions", "Microsoft.Storage.CrossRegion", "Microsoft.Storage.Regional.Global"],
  "Microsoft.Storage works for subnets in the same region as the account. Microsoft.Storage.Global works for subnets in any region, and a subnet can have only one of the two.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security");
add(2071, D2, "Storage security and SAS", "A VM subnet starts using a Microsoft.Storage service endpoint. An IP rule that allowed the VM's public IP address stops working. Why?",
  ["Traffic from the subnet now uses a private source address"],
  ["IP rules are removed when a service endpoint is created", "Service endpoints block traffic from public addresses", "The IP rule must be moved over to the dfs endpoint instead"],
  "Once a service endpoint is on, the subnet traffic reaches storage with a private source IP. IP rules for the old public addresses no longer match, so add a virtual network rule.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security");
add(2072, D2, "Storage security and SAS", "A user outside the allowed IP ranges holds a valid SAS that has an IP restriction for the user's own address. The storage firewall denies that address. What happens?",
  ["The request is denied, as a SAS does not bypass firewall rules"],
  ["The request is allowed, because the SAS has an IP restriction", "The request is allowed once the SAS start time has passed by 15 minutes", "The request is allowed if the SAS is a user delegation SAS"],
  "A SAS, even with an IP restriction, does not bypass the storage firewall. Both the firewall rules and the SAS must allow the request.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security");
add(2073, D2, "Storage security and SAS", "Which three kinds of network rule can be set on the storage firewall?",
  ["Virtual network rules", "IP address rules", "Resource instance rules"],
  ["Network security group tag rules", "Application security group rules", "DNS name rules for clients"],
  "The firewall supports virtual network rules, IP rules, resource instance rules and a trusted service exception. NSG tags, ASGs and DNS names are not firewall rule types.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security");
add(2074, D2, "Blob storage tiers and lifecycle", "An admin wants a snapshot of a blob that is in the archive tier. What is true?",
  ["A snapshot of an archived blob is not possible"],
  ["The snapshot is created and is also archived as well", "The snapshot is created and is billed at the hot rate", "The snapshot moves the base blob back to the hot tier"],
  "Snapshots of archived blobs are not possible. Rehydrate the blob to an online tier first.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2075, D2, "Storage security and SAS", "Contoso wants private access to both the blob and the file services of one account. How many private endpoints are needed?",
  ["Two, one for each service"],
  ["One, which covers all of the services", "One for the account, plus one for each share", "Two, but only when the account is GRS"],
  "A private endpoint is created per storage sub-resource: blob, dfs, file, queue, table and web.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints");
add(2076, D2, "Storage security and SAS", "A Data Lake Storage account must be reachable privately by tools that use both the blob and dfs endpoints. What should you create?",
  ["Private endpoints for both the blob and dfs sub-resources"],
  ["A single private endpoint for the dfs sub-resource", "A single private endpoint for the web sub-resource", "A private endpoint for the dfs sub-resource and a service SAS"],
  "Tools can use either endpoint on a Data Lake Storage account, so create a private endpoint for dfs and one for blob.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints");
add(2077, D2, "Storage security and SAS", "Clients in a VNet use a private endpoint for a storage account. Which connection string do they use?",
  ["The same connection string as before"],
  ["A new connection string that has the private IP address", "A new connection string with the privatelink name", "A connection string that is created for each endpoint"],
  "Clients keep using the normal connection string. The privatelink DNS zone resolves the usual account name to the private IP address.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints");
addo(2078, D2, "Storage security and SAS", "An admin must create a user delegation SAS with the Azure CLI. Put the steps in the correct order.",
  ["Assign Storage Blob Data Contributor to the admin", "Wait a few minutes for the role to apply", "Run generate-sas with --auth-mode login and --as-user"],
  ["Regenerate the account key", "Create a stored access policy"],
  [],
  "The admin needs a data role first, and a new role can take a few minutes to apply. Then generate-sas with --as-user signs the SAS with Entra credentials, not with an account key.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli");
add(2079, D2, "Replication and failover", "A write to a blob in the destination container of an object replication policy fails with 409 Conflict. Why?",
  ["The destination container is write-locked by replication"],
  ["The destination account has no change feed enabled on it yet", "The blob in the source container is still locked", "The destination account is using the archive tier"],
  "The destination container of a replication policy is write-locked. Reads and deletes are still allowed.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview");
add(2080, D2, "Replication and failover", "An object replication policy is created on a container that already holds 10,000 blobs. By default, what happens to those blobs?",
  ["They are skipped, and only new blobs are replicated"],
  ["They are all copied to the destination at once", "They are copied only when they are next read", "They are copied only if they are in the hot access tier"],
  "By default, blobs that exist before the policy was created are skipped. Only blobs written after that are replicated.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview");
add(2081, D2, "Storage security and SAS", "A user owns a storage account, runs azcopy login and then azcopy copy to upload a file to a container. The copy fails with 403. What is the cause?",
  ["The Owner role has no data access, so a data role is needed"],
  ["AzCopy v10 cannot use Microsoft Entra ID to sign in", "The upload needs the Reader role on the whole resource group", "The user must first rotate the storage account keys"],
  "Ownership of the account does not grant access to data. Assign a data role such as Storage Blob Data Contributor, or use a SAS in the URL.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10");
add(2082, D2, "Storage security and SAS", "Which two ways can AzCopy v10 use to authorize access to blob storage?",
  ["Microsoft Entra ID through azcopy login", "A SAS token added to the URL"],
  ["A Windows domain account without any sign-in", "The account name and a numeric PIN", "A public key that is stored on the client"],
  "AzCopy v10 authorizes with Entra ID, using azcopy login, or with a SAS token in the URL.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10");
add(2083, D2, "Storage security and SAS", "Which AzCopy v10 command renames a blob in place?",
  ["None, as AzCopy has no rename command"],
  ["azcopy set-properties with the new name", "azcopy sync with the new name as target", "azcopy make with the name of the blob"],
  "AzCopy offers commands such as copy, sync, remove, make and set-properties, but no rename.",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10");
add(2084, D2, "Blob storage tiers and lifecycle", "Which Azure Storage Explorer version or later is needed to work with the cold access tier?",
  ["1.29.0"],
  ["1.10.0", "1.25.0", "2.0.0"],
  "Support for the cold tier needs Storage Explorer 1.29.0 or later.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/azure-storage/files/connectivity/files-troubleshoot-smb-connectivity");
add(2085, D2, "Blob protection and recovery", "Which two statements about blob soft delete are true?",
  ["Retention is 1 to 365 days", "Undelete Blob restores all snapshots or versions at once"],
  ["It can restore a deleted container as well as the blobs in it", "Soft-deleted data is not billed during the retention period", "Retention is fixed at 7 days and cannot be changed later on"],
  "Blob soft delete retention is 1 to 365 days and can be changed at any time. Undelete Blob restores everything that was soft-deleted for the blob. Containers need their own soft delete setting, and soft-deleted data is billed at the normal rate.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview");
add(2086, D2, "Blob storage tiers and lifecycle", "Contoso wants to move blobs in a premium block blob account to the cool tier to save cost. What is true?",
  ["Premium block blob accounts cannot tier blobs"],
  ["Premium accounts can use cool but not archive", "Premium accounts can use archive but not cool", "Premium accounts can tier when versioning is on"],
  "Blobs in a premium block blob account cannot be moved between access tiers.",
  "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview");
add(2087, D2, "Storage accounts", "Which two default limits apply to storage accounts?",
  ["250 storage accounts per region per subscription", "5 PiB of capacity for one account"],
  ["1,000 storage accounts per region per subscription, with no way to raise it", "5 TiB of capacity for one account, raised only by moving to a premium account", "20 storage accounts per subscription across all regions"],
  "By default a subscription can hold 250 storage accounts with standard endpoints per region (1,000 by request), and one account holds 5 PiB. Containers, blobs, shares, tables and queues are not limited in number.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
add(2088, D2, "Storage accounts", "A deployment script creates a storage account named Contoso-Data01 and fails with AccountNameInvalid. Which rules must the name meet?",
  ["3 to 24 characters, lowercase letters and digits only, unique across all of Azure"],
  ["3 to 63 characters, lowercase letters, digits and hyphens, unique within the storage account's resource group", "1 to 24 characters, letters of any case and digits, unique within the subscription", "3 to 24 characters, lowercase letters, digits and hyphens, unique within the region"],
  "Storage account names are 3 to 24 characters of lowercase letters and digits, and must be unique across Azure. Hyphens and uppercase letters are not allowed. Container and share names follow different rules (3 to 63 characters, with hyphens).",
  "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview");
