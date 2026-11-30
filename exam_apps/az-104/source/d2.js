// Domain 2: Implement and manage storage (ids 2001-2019)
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
