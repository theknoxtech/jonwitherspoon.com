// Domain 3: Deploy and manage Azure compute resources (ids 3001-3133)
add(3001, D3, "ARM and Bicep", "You exported a resource group to main.json and now need a Bicep file. Which command should you run?",
  ["az bicep decompile --file main.json"],
  ["az bicep generate-params --file main.json", "az group export --file main.json", "az bicep upgrade --file main.json"],
  "Decompile converts an ARM template to Bicep and writes main.bicep next to the JSON. Build goes the other way, from Bicep to JSON.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
addo(3002, D3, "ARM and Bicep", "You need to turn an existing resource group into a Bicep file using the Azure CLI. Put the steps in the correct order.",
  ["Run az group export and save the output as main.json", "Run az bicep decompile --file main.json", "Review main.bicep and fix any problems"],
  ["Run az bicep build on main.bicep", "Run az group delete for the resource group"],
  [],
  "Decompile is best effort and can fail or need manual fixes, so always review the Bicep file before deploying it.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
add(3003, D3, "ARM and Bicep", "An ARM template has a parameter named Security.Authentication.AAD.Tenant. What is its name after you decompile it to Bicep?",
  ["Security_Authentication_AAD_Tenant"],
  ["SecurityAuthenticationAADTenant", "Security-Authentication-AAD-Tenant", "security.authentication.aad.tenant"],
  "Bicep identifiers cannot contain periods, so decompile replaces each period in a parameter name with an underscore.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
add(3004, D3, "VM encryption and availability", "A VM once had Azure Disk Encryption, which was later removed. Contoso now wants encryption at host on that VM. What is the result?",
  ["It is not possible, as the VM had Azure Disk Encryption"],
  ["It works after you deallocate the VM and start it again", "It works only if the VM has a premium data disk attached", "It works after you register the feature on the subscription again"],
  "Encryption at host cannot be enabled on a VM or scale set that currently has, or ever had, Azure Disk Encryption.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli");
add(3005, D3, "VM encryption and availability", "Which two items does encryption at host cover that default server-side encryption does not?",
  ["Temporary disks", "OS and data disk caches"],
  ["Backups in a Recovery Services vault", "Snapshots copied to another region", "Azure Files shares in the same account"],
  "Encryption at host encrypts temp disks, ephemeral OS disks and disk caches on the host. It does not use VM CPU.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
addo(3006, D3, "VM encryption and availability", "You need to turn on encryption at host for an existing VM using the Azure CLI. Put the steps in the correct order.",
  ["Register the EncryptionAtHost feature", "Check until the feature shows Registered", "Deallocate the VM", "Update the VM with securityProfile.encryptionAtHost set to true"],
  ["Delete the OS disk", "Enable Azure Disk Encryption"],
  [],
  "The feature must be registered first. An existing VM has to be deallocated before encryption at host can be changed.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli");
add(3007, D3, "VM encryption and availability", "Contoso wants to use its own keys for managed disk encryption. Which two resources are required?",
  ["A disk encryption set", "A Key Vault with purge protection enabled"],
  ["A dedicated host group in the same region", "A Log Analytics workspace in the same region", "An Azure Bastion host in the same VNet"],
  "Customer-managed keys need a disk encryption set and a Key Vault with purge protection. If the key is disabled, deleted or expired, the VMs using it shut down.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
add(3008, D3, "VM encryption and availability", "You resize a running Windows VM to a size that has no temporary disk, but the current size has one. What is the result?",
  ["It is not supported for Windows across the temp-disk line"],
  ["It works, and the VM restarts so that the new size is applied", "It works, and the contents of the temp disk are kept as is", "It works only after you take a snapshot of the OS disk first"],
  "Windows VMs can resize only from temp-disk to temp-disk or from no-temp-disk to no-temp-disk. Linux can cross.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
add(3009, D3, "VM encryption and availability", "What are the maximum numbers of fault domains and update domains in an availability set?",
  ["3 fault domains and 20 update domains"],
  ["2 fault domains and 20 update domains", "3 fault domains and 10 update domains", "5 fault domains and 20 update domains"],
  "An availability set has at most 3 fault domains and 20 update domains, fixed after creation. Two or more VMs in it give a 99.95 percent SLA.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview");
add(3010, D3, "VM encryption and availability", "Contoso puts two VMs in one availability set. What SLA does Azure offer for them?",
  ["99.95 percent"],
  ["99.9 percent", "99.99 percent", "99.5 percent"],
  "Two or more VMs in an availability set are covered by a 99.95 percent SLA. The set itself costs nothing extra.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview");
add(3011, D3, "VM extensions and Run Command", "You use Run Command to run a script that prints a lot of text. How much of the output is returned?",
  ["The last 4,096 bytes"],
  ["The first 4,096 bytes", "The last 4 MB", "The full output"],
  "Action Run Command returns only the last 4,096 bytes and runs up to 90 minutes. Managed Run Command can send large output to a blob.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");
add(3012, D3, "VM extensions and Run Command", "Which two things does Run Command need to work and return its output?",
  ["A working VM agent", "Outbound access on port 443"],
  ["Inbound SSH or RDP access", "An Azure Bastion host", "A public IP address on the VM"],
  "Run Command uses the VM agent and returns results over outbound port 443. It does not need inbound ports or Bastion.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");
add(3013, D3, "Scale sets and autoscale", "You create a scale set with the Azure CLI and do not specify an orchestration mode. Which mode do you get?",
  ["Flexible"],
  ["Uniform", "Availability", "Manual"],
  "Since November 2023, scale sets created with the CLI or PowerShell default to Flexible orchestration.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli");
add(3014, D3, "Scale sets and autoscale", "An autoscale rule scales a scale set in. Which instances are removed first?",
  ["Those with the highest instance IDs first"],
  ["Those with the lowest instance IDs first", "Those with the oldest creation time first", "Those picked at random from each zone"],
  "Scale-in removes the highest instance IDs first, while balancing evenly across zones or availability sets.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-autoscale-cli");
add(3015, D3, "Scale sets and autoscale", "You need to set a scale set to exactly 5 instances right now, without any autoscale rule. Which command should you run?",
  ["az vmss scale --new-capacity 5"],
  ["az monitor autoscale rule create --scale out 5", "az vmss update --set sku.name=5", "az vmss list-instances --count 5"],
  "Manual scaling changes the capacity of the scale set. Autoscale rules react to metrics instead of setting a fixed count.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview");
add(3016, D3, "App Service and slots", "A web app runs on a Basic App Service plan. You need to add a staging deployment slot. What should you do?",
  ["Scale up the plan to Standard or higher"],
  ["Scale out the plan to three instances", "Enable Always On for the app", "Add a second Basic plan in the same region"],
  "Deployment slots need the Standard, Premium or Isolated tier. Scaling out adds instances but does not change the tier.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3017, D3, "App Service and slots", "You swap a staging slot into production. Which two things stay with the slot instead of moving with the app?",
  ["Custom domains", "Scale settings"],
  ["App settings not marked as slot settings", "Framework version", "WebSockets setting"],
  "Custom domains, scale settings, publishing endpoints and managed identities stay with the slot. Framework version and WebSockets are swapped.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3018, D3, "App Service and slots", "A connection string must keep pointing to a test database while the staging slot is swapped into production. What should you do?",
  ["Mark it as a Deployment slot setting"],
  ["Store it as a normal app setting value", "Enable auto swap on the staging slot", "Use swap with preview first"],
  "Settings marked as Deployment slot settings stay with the slot. Unmarked app settings and connection strings move with the app.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3019, D3, "App Service and slots", "Which statement about App Service automatic backups is true?",
  ["They run hourly, are kept for 30 days and can be up to 30 GB"],
  ["They run daily, are kept for 7 days and can be up to 10 GB each", "They run every 2 hours, and the storage account is required", "They run weekly, are kept for 90 days and can be downloaded"],
  "Automatic backups run hourly, are kept 30 days and need no storage account. Custom backups have a 10 GB limit and a configurable schedule.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-backup");
add(3020, D3, "App Service and slots", "Which statement about the free App Service managed certificate is true?",
  ["It cannot be a wildcard certificate"],
  ["It can be exported as a PFX file", "It is available on the Free and Shared tiers", "It works with private DNS zones"],
  "The free managed certificate needs the Basic tier or higher. It cannot be a wildcard or exported, and it does not support private DNS.",
  "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate");
add(3021, D3, "Containers", "Contoso needs geo-replication for a container registry. Which Azure Container Registry SKU should it use?",
  ["Premium"],
  ["Basic", "Standard", "Standard with webhooks"],
  "Geo-replication, private link, content trust and customer-managed keys are Premium-only features.",
  "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus");
add(3022, D3, "Containers", "A team needs more copies of an Azure Container Instances workload to handle load. What should you do?",
  ["Create additional container groups"],
  ["Raise the replica count on the container group", "Add an autoscale rule to the container group", "Scale up the App Service plan"],
  "A container group cannot be scaled. You create more container groups to get more capacity.",
  "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-faq");
add(3023, D3, "Containers", "A container app on the Consumption plan is set to 1.0 vCPU. How much memory does it get?",
  ["2.0 Gi"],
  ["1.0 Gi", "4.0 Gi", "0.5 Gi"],
  "On the Consumption plan the memory is always twice the vCPU, for example 0.25 vCPU with 0.5 Gi up to 4.0 vCPU with 8.0 Gi.",
  "https://learn.microsoft.com/en-us/azure/container-apps/containers");
add(3024, D3, "Containers", "What are the default minimum and maximum replica counts for a Container Apps scale rule?",
  ["0 minimum and 10 maximum"],
  ["1 minimum and 10 maximum", "0 minimum and 100 maximum", "1 minimum and 30 maximum"],
  "The minimum defaults to 0, so the app can scale to zero, and the maximum defaults to 10. The hard maximum is 1,000.",
  "https://learn.microsoft.com/en-us/azure/container-apps/scale-app");
// Second batch (ids 3025 onward)

// ARM and Bicep
add(3025, D3, "ARM and Bicep", "A main.bicep file already exists next to main.json. You run decompile again and want the new output to replace it. Which parameter should you add?",
  ["--force"],
  ["--overwrite-existing", "--replace-output", "--update-bicep-file"],
  "The --force parameter makes decompile overwrite an existing file. The other names are not decompile parameters.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
add(3026, D3, "ARM and Bicep", "Decompiling a large ARM template to Bicep fails with errors. What explains this?",
  ["Decompile is best effort, so some templates cannot be converted"],
  ["The template must first be deployed once before it can be decompiled to Bicep", "Decompile works only for templates that were created by az group export", "Decompile needs the resource group to be empty before it converts a template"],
  "Decompile is best effort, with no guaranteed mapping from JSON to Bicep, so you review the result and fix problems by hand. It has no deployment or empty-group requirement.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
add(3027, D3, "ARM and Bicep", "You use PowerShell and need a JSON template of an existing resource group. Which cmdlet should you run?",
  ["Export-AzResourceGroup"],
  ["Save-AzResourceGroupTemplate", "Get-AzResourceGroupTemplateFile", "Out-AzResourceGroupDeployment"],
  "Export-AzResourceGroup writes the group to a template file such as main.json. You then convert that file with bicep decompile.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
add(3029, D3, "ARM and Bicep", "Which two methods give you a template of an existing resource group that you can then decompile?",
  ["Run az group export --name RG and save the output", "Use the export option in the Azure portal"],
  ["Run az bicep upgrade on the resource group", "Run az bicep generate-params on the resource group", "Run az group lock create on the resource group"],
  "az group export and the portal export both produce a JSON template. The bicep upgrade and generate-params commands work on files, not on a resource group.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");
addo(3030, D3, "ARM and Bicep", "You use PowerShell to turn an existing resource group into Bicep. Put the steps in the correct order.",
  ["Run Export-AzResourceGroup with -Path ./main.json", "Run bicep decompile main.json", "Review main.bicep and fix any problems"],
  ["Run az bicep upgrade on main.json", "Run Remove-AzResourceGroup for the resource group"],
  [],
  "Export gives the JSON, decompile converts it, and the result is best effort, so you review it before you deploy it.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile");

// Encryption, disks
add(3031, D3, "VM encryption and availability", "Before you can turn on encryption at host, you register a feature on the subscription. Which namespace and feature name are used?",
  ["Microsoft.Compute and EncryptionAtHost"],
  ["Microsoft.Storage and EncryptionAtHost", "Microsoft.Compute and HostBasedEncryption", "Microsoft.Security and EncryptionAtHost"],
  "You run az feature register with the Microsoft.Compute namespace and the EncryptionAtHost name, then wait until the state shows Registered.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli");
add(3032, D3, "VM encryption and availability", "Which two statements about turning encryption at host on or off are true?",
  ["On a scale set, only VMs created afterward are encrypted", "Turning it off on a VM requires the VM to be deallocated"],
  ["On a scale set, all running instances are encrypted after a restart", "Turning it off on a VM requires Azure Disk Encryption to be enabled first", "On a scale set, you must delete the instances before changing the setting"],
  "Enabling it on a scale set affects only VMs created afterward. Changing it on a VM, including turning it off, needs the VM to be deallocated.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli");
add(3034, D3, "VM encryption and availability", "A VM already uses encryption at host. Contoso also wants to turn on Azure Disk Encryption for its disks. What is the result?",
  ["It is not possible, because ADE cannot be enabled with encryption at host"],
  ["It works if you deallocate the VM first and then enable ADE on the disks", "It works, and both encrypt the disks one after the other with no conflict", "It works only for data disks, while the OS disk keeps encryption at host"],
  "Azure Disk Encryption cannot be enabled on disks that have encryption at host, and the reverse is also true.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli");
add(3035, D3, "VM encryption and availability", "Not every VM size supports encryption at host. Which capability do you look for in the output of az vm list-skus?",
  ["EncryptionAtHostSupported"],
  ["HostEncryptionAvailable", "PremiumIO with value True", "EphemeralOSDiskSupported"],
  "The EncryptionAtHostSupported capability, with the value True, shows which sizes in a region support encryption at host.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
add(3036, D3, "VM encryption and availability", "You create a managed disk and change no encryption settings. How is its data encrypted at rest?",
  ["With server-side encryption and platform-managed keys"],
  ["With Azure Disk Encryption that uses BitLocker or dm-crypt", "With a disk encryption set that uses a key in Key Vault", "It is not encrypted until encryption at host is enabled"],
  "Every managed disk gets server-side encryption with platform-managed AES-256 keys by default, at no extra cost. Customer-managed keys and ADE are optional.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
add(3037, D3, "VM encryption and availability", "A team worries that encrypting disks will take CPU time from its VM. Which statement about encryption at host is true?",
  ["It does not use VM CPU, because the host encrypts the data"],
  ["It uses about 5 percent of the VM CPU, which is the cost of encrypting the temp disk", "It uses VM CPU only for the OS disk, while data disks are encrypted by the host", "It uses VM CPU only when customer-managed keys are used for the disks"],
  "Encryption at host does its work on the host and sends encrypted data to Storage, so it does not use the VM CPU.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
add(3038, D3, "VM encryption and availability", "The Key Vault key used by a disk encryption set expires. What happens to the VMs that use the disks?",
  ["They shut down"],
  ["They keep running and use the previous key", "They keep running, but writes to the disks fail", "They are moved to platform-managed keys automatically"],
  "If a customer-managed key is disabled, deleted or expired, the VMs that use it shut down. This is why purge protection is required on the vault.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
add(3039, D3, "VM encryption and availability", "Contoso wants to move a disk that is encrypted with a customer-managed key. Which statement is true?",
  ["It moves resource groups only when its VM is deallocated, and not subscriptions"],
  ["It can move to another resource group or subscription at any time, because the key stays in Key Vault", "It can move to another subscription only if the disk encryption set moves in the same operation", "It cannot move at all until you convert it back to a disk with platform-managed keys"],
  "A customer-managed-key disk can change resource group only when its VM is deallocated, and it cannot move between subscriptions.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption");
add(3040, D3, "VM encryption and availability", "You resize a running VM to a size that is not available on the hardware cluster that hosts it. What must happen?",
  ["The VM must be deallocated before it can be resized"],
  ["The resize is refused, and you must create a new VM from a snapshot", "The resize is applied live, and the VM keeps running during the move", "The resize waits for the next maintenance window and then applies itself"],
  "Resizing a running VM restarts it. If the new size is not on the current hardware cluster, the VM must be deallocated first.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
add(3042, D3, "VM encryption and availability", "You deallocate a VM so that you can resize it. What happens to its dynamic IP addresses and its disks?",
  ["Dynamic IP addresses are released, and the disks are not affected"],
  ["Dynamic IP addresses are kept, and the disks are detached from the VM", "Both are released, and the disks must be attached again after the resize", "Dynamic IP addresses are kept, and the temp disk is copied to the OS disk"],
  "Deallocating releases dynamic IP addresses. The attached disks are not affected.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
add(3043, D3, "VM encryption and availability", "A VM uses a SCSI disk controller. You try to resize it to a size that uses remote NVMe disks. What is the result?",
  ["It is not supported, as SCSI cannot resize to remote NVMe"],
  ["It works after you deallocate the VM and start it again", "It works after you convert the OS disk to Premium SSD first", "It works only for Linux VMs, because Windows VMs always use SCSI"],
  "A VM that uses SCSI cannot be resized to a size that uses remote NVMe.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
add(3044, D3, "VM encryption and availability", "A VM needs Premium SSD disks. Which size name should you choose?",
  ["Standard_E4s_v3"],
  ["Standard_E4_v3", "Standard_E4-premium_v3", "Standard_Premium_E4_v3"],
  "For Premium storage you choose the size with the s in its name, such as Standard_E4s_v3. Standard_E4_v3 does not support Premium storage.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
add(3045, D3, "VM encryption and availability", "A Linux VM has a temp disk. You resize it to a size with no temp disk. What is the result?",
  ["It is supported, because Linux VMs can resize across the temp-disk line"],
  ["It is not supported, because the temp-disk setting is fixed at creation", "It is supported only after you detach every data disk from the VM", "It is supported only if you also convert the VM to a Windows image"],
  "Only Windows VMs are limited to temp-disk to temp-disk or no-temp-disk to no-temp-disk. Linux VMs can cross.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
addo(3046, D3, "VM encryption and availability", "You need to resize a VM with the Azure CLI and want to avoid a failed request. Put the steps in the correct order.",
  ["Run az vm list-vm-resize-options to see the reachable sizes", "Run az vm deallocate", "Run az vm resize with the new size", "Run az vm start"],
  ["Run az vm delete and recreate the VM", "Run az vm convert to change the disk type"],
  [],
  "List the options first, deallocate so that any size is reachable, resize, then start the VM again.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm");
add(3048, D3, "VM encryption and availability", "A VM deployment fails with OperationNotAllowed and the text 'exceeding quota limits of Core'. Which three actions can fix it?",
  ["Choose a smaller VM size", "Deploy to another region", "Request a quota increase under Usage + quotas"],
  ["Register the Microsoft.DevTestLab resource provider", "Enable encryption at host on the subscription", "Switch the OS disk from Standard HDD to Premium SSD"],
  "The regional core limit was reached. You use fewer cores, use a region with room, or ask for more quota. Provider registration, host encryption and disk type do not change the core count.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-resource-quota");
add(3049, D3, "VM encryption and availability", "Which command shows the current vCPU use and limits, such as Total Regional vCPUs, in a region?",
  ["az vm list-usage --location eastus -o table"],
  ["az vm list-skus --location eastus --all -o table", "az vm list-vm-resize-options -g RG -n VM", "az provider show --namespace Microsoft.Compute -o table"],
  "az vm list-usage shows each quota row, including Total Regional vCPUs and the vCPU limit for each VM family. In PowerShell the equivalent is Get-AzVMUsage.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-resource-quota");
add(3050, D3, "VM encryption and availability", "az vm create fails with SkuNotAvailable for the requested size. Which command helps you find restrictions on the size in a region?",
  ["az vm list-skus --location centralus --size Standard_D --all -o table"],
  ["az vm list-usage --location centralus -o table", "az vm list-vm-resize-options --resource-group RG --name VM --output table", "az feature show --namespace Microsoft.Compute --name SkuAccess"],
  "list-skus with --all shows the Restrictions column, where NotAvailableForSubscription means the subscription cannot use the size there. You then change the size, region or zone, or file a SKU access request.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-sku-not-available");
add(3051, D3, "VM encryption and availability", "A deployment fails because the number of resources of one type in a resource group is over a limit. Which error code is expected?",
  ["ResourceQuotaExceeded"],
  ["OperationNotAllowed", "SkuNotAvailable", "MissingSubscriptionRegistration"],
  "ResourceQuotaExceeded is the per-resource-group count error. OperationNotAllowed is the regional core limit, SkuNotAvailable is a size that cannot be used, and MissingSubscriptionRegistration is an unregistered provider.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-resource-quota");
add(3052, D3, "VM encryption and availability", "az vm auto-shutdown fails because a resource provider is not registered. Which provider must be registered?",
  ["Microsoft.DevTestLab"],
  ["Microsoft.Automation", "Microsoft.Scheduler", "Microsoft.Compute"],
  "Auto-shutdown relies on the Microsoft.DevTestLab provider. Microsoft.Compute is already needed for any VM.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/auto-shutdown-vm");
add(3054, D3, "VM encryption and availability", "Which two statements about availability sets are true?",
  ["Only VMs with managed disks can join a managed (Aligned) set", "Stopping VM1 before deploying VM2 can put both on one fault domain"],
  ["The number of fault domains can be raised after the set is created", "Each VM in the set is billed an extra fee for the availability set", "A set can have up to 5 fault domains and 20 update domains"],
  "A managed (Aligned) set takes only VMs with managed disks, and deallocating VM1 before VM2 is placed can leave both on one fault domain. The set has at most 3 fault domains, fixed at creation, and costs nothing extra.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview");
add(3056, D3, "VM encryption and availability", "Which option does Microsoft recommend instead of an availability set for a new highly available workload?",
  ["Scale sets with Flexible orchestration"],
  ["Scale sets with Uniform orchestration in one zone", "A proximity placement group with one VM", "A single VM with Premium SSD disks"],
  "The availability set page recommends Flexible orchestration scale sets, and it says availability zones are more resilient than availability sets.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview");

// Run Command
add(3057, D3, "VM extensions and Run Command", "You use az vm run-command invoke on a Linux VM to run a shell script. Which command ID should you use?",
  ["RunShellScript"],
  ["RunBashScriptCommand", "ExecuteShellScript", "InvokeShellScript"],
  "RunShellScript runs a script on Linux. ifconfig is the other built-in Linux ID. The other names are not command IDs.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");
add(3058, D3, "VM extensions and Run Command", "A Run Command call fails with 'The entity was not found in this Azure location'. What is the most likely cause?",
  ["The command ID is not valid for the VM"],
  ["The VM is in a different resource group than the caller", "The script ran longer than the 4,096 byte limit", "The caller is missing the Reader role on the subscription"],
  "An invalid command ID gives this message. Use a valid ID such as RunShellScript on Linux.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");
add(3059, D3, "VM extensions and Run Command", "Which permission must a user have to run Run Command, and which built-in role includes it?",
  ["runCommands/write, included in Virtual Machine Contributor"],
  ["Microsoft.Compute/virtualMachines/read, in Reader on the resource group", "Microsoft.Compute/virtualMachines/extensions/delete, in Contributor only", "Microsoft.Compute/virtualMachines/start/action, in Virtual Machine User Login"],
  "Run Command needs Microsoft.Compute/virtualMachines/runCommands/write, which Virtual Machine Contributor includes. Reader cannot run scripts.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");
add(3060, D3, "VM extensions and Run Command", "Contoso needs a Run Command script that can run longer than 90 minutes and send large output to a blob. Which feature fits?",
  ["Managed Run Command"],
  ["Action Run Command", "The VM serial console", "Azure Bastion native client"],
  "Managed Run Command is its own ARM resource with a custom timeout and output to a blob. Action Run Command stops at 90 minutes and returns only the last 4,096 bytes.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/run-command-overview");
add(3061, D3, "VM extensions and Run Command", "Which two things can Managed Run Command do that action Run Command cannot?",
  ["Run scripts in parallel", "Support scale sets"],
  ["Run only from the Azure portal", "Run without any VM agent on the VM", "Return output only in the portal blade"],
  "Managed Run Command is a separate resource type with a custom timeout, parallel runs, large output to a blob and scale set support. It is not in the portal, and it is not run without an agent.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/run-command-overview");
add(3063, D3, "VM extensions and Run Command", "Which two limits apply to action Run Command?",
  ["It runs only one script at a time", "A running script cannot be cancelled"],
  ["Scripts can ask for input while they run", "Output is returned up to 4 MB in size", "A script can run for up to 24 hours"],
  "Action Run Command runs one script at a time, cannot be cancelled, does not allow interactive scripts, returns the last 4,096 bytes and stops at 90 minutes.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");
add(3064, D3, "VM extensions and Run Command", "A Run Command call returns no output, and the VM and agent are healthy. Outbound traffic to the internet is filtered by an NSG. What should you allow?",
  ["Outbound port 443 to the AzureCloud service tag"],
  ["Inbound port 22 or 3389 from the AzureCloud service tag", "Outbound port 80 to the Internet service tag", "Inbound port 443 from your own public IP address"],
  "Run Command returns its results over outbound port 443. Blocking it means the script may run but you get no output. It needs no inbound ports.",
  "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command");

// Scale sets and autoscale
add(3065, D3, "Scale sets and autoscale", "What is the maximum number of autoscale rules for one scale set?",
  ["20"],
  ["10", "50", "100"],
  "A scale set can have up to 20 autoscale rules, and autoscale needs a scaling profile.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview");
add(3067, D3, "Scale sets and autoscale", "Which two metrics are host metrics that an autoscale rule can use?",
  ["Percentage CPU", "Network In"],
  ["Application Gateway healthy host count", "Storage account egress", "Key Vault request count"],
  "Host metrics are Percentage CPU, Network In and Out, and the disk bytes and operations metrics. The others belong to other resources.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview");
add(3068, D3, "Scale sets and autoscale", "Contoso knows that load rises every weekday morning. Which autoscale rule type scales ahead of it?",
  ["A schedule-based rule"],
  ["A metric rule on Percentage CPU only", "A manual change of sku.capacity", "A rule that scales in on Network Out"],
  "Autoscale rules can be schedule-based. A metric rule reacts only after the load has already arrived.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview");
add(3070, D3, "Scale sets and autoscale", "In az monitor autoscale create with --min-count 2 --max-count 10 --count 2, what does --count set?",
  ["The default instance count of the profile"],
  ["The number of instances added for each rule", "The number of zones used by the scale set", "The cooldown time in minutes"],
  "--count is the default count. The number added or removed by a rule is set on the rule with --scale out or --scale in.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-autoscale-cli");
add(3071, D3, "Scale sets and autoscale", "What does the rule created with --condition \"Percentage CPU > 70 avg 5m\" and --scale out 3 do?",
  ["It adds 3 instances when the 5-minute average CPU is over 70 percent"],
  ["It sets the scale set to exactly 3 instances when CPU is over 70 percent", "It removes 3 instances when the average CPU is under 70 percent for 5 minutes", "It adds 3 instances after CPU has been over 70 percent for 5 hours"],
  "--scale out 3 adds three instances each time the condition is met. Setting an exact count is a manual scale or a different action.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-autoscale-cli");
addo(3072, D3, "Scale sets and autoscale", "You need a scale set that adds instances when CPU is high and removes them when CPU is low. Put the steps in the correct order.",
  ["Run az vmss create with --orchestration-mode Flexible", "Run az monitor autoscale create with the min, max and default counts", "Run az monitor autoscale rule create for the scale-out condition", "Run az monitor autoscale rule create for the scale-in condition"],
  ["Run az vmss scale with --new-capacity 10", "Run az vm resize on each instance"],
  [],
  "The scale set must exist before the profile, and the profile must exist before rules. az vmss scale is a manual change, not an autoscale step.",
  "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/tutorial-autoscale-cli");
add(3073, D3, "Scale sets and autoscale", "Autoscale is set to a maximum of 10 instances, but scale-out stops at 4 with the error 'exceeding quota limits of Core'. What is the cause?",
  ["The regional vCPU quota was reached"],
  ["The scale-in rule fires at the same time as the scale-out rule", "The autoscale profile has a minimum count above the maximum", "The scale set is in Uniform mode, which cannot scale beyond 4"],
  "A scale-out fails once the subscription's regional vCPU quota is used up, so the autoscale maximum is never reached. Request more quota or use a smaller size.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-resource-quota");
add(3075, D3, "Scale sets and autoscale", "You run az vmss create and accept the defaults for networking. What does it create for traffic?",
  ["A Standard load balancer and a public IP address"],
  ["An Application Gateway and a private IP address", "A Basic load balancer and no public IP address", "No load balancer, and a public IP on every instance"],
  "By default az vmss create makes a Standard load balancer and a public IP. Pass an empty string to --lb or --public-ip-address to avoid either.",
  "https://learn.microsoft.com/en-us/cli/azure/vmss");
add(3077, D3, "VM encryption and availability", "You create a Linux VM with az vm create and set no NSG options. Which inbound access does the default NSG rule open?",
  ["Port 22 for SSH from any source"],
  ["Port 22 only from your current public IP address", "No ports, since the default NSG denies inbound traffic", "Ports 80 and 443 from any source"],
  "By default az vm create opens 22 on Linux and 3389 on Windows to any source, which exposes the VM to the internet. Use --nsg-rule NONE to avoid this.",
  "https://learn.microsoft.com/en-us/cli/azure/vm");
add(3078, D3, "VM encryption and availability", "You want az vm create to build the NSG but add no rule that opens a port. Which parameter value should you use?",
  ["--nsg-rule NONE"],
  ["--nsg-rule DENY", "--nsg-rule CLOSED", "--nsg-rule DEFAULT"],
  "--nsg-rule NONE keeps the NSG with only its default rules, which deny inbound traffic from the internet.",
  "https://learn.microsoft.com/en-us/cli/azure/vm");
add(3079, D3, "VM encryption and availability", "What does az vm create do when you pass --nsg \"\"?",
  ["It creates the VM with no NSG at all"],
  ["It creates an NSG with a rule for port 22", "It creates an NSG with every inbound port denied", "It uses an NSG that was created for the last VM"],
  "An empty --nsg means no NSG. This differs from --nsg-rule NONE, which keeps an NSG with no opening rule.",
  "https://learn.microsoft.com/en-us/cli/azure/vm");
add(3080, D3, "VM encryption and availability", "Which two az vm create parameters stop a new VM from being exposed to the internet by default?",
  ["--nsg-rule NONE", "--public-ip-address \"\""],
  ["--nsg-rule DEFAULT-DENY", "--public-ip-sku Standard --zone 1", "--generate-ssh-keys"],
  "--nsg-rule NONE keeps the NSG without an opening rule, and an empty --public-ip-address creates no public IP. A Standard public IP is still a public IP, and SSH keys do not change the NSG.",
  "https://learn.microsoft.com/en-us/cli/azure/vm");
add(3081, D3, "App Service and slots", "What is the maximum number of instances you can scale out to on a Basic plan?",
  ["3"],
  ["1", "5", "10"],
  "Scale-out maximums are Basic 3, Standard 10, Premium 20 on v1 and 30 on v2, v3 and v4, and Isolated 100.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up");
add(3082, D3, "App Service and slots", "A web app must run on 50 instances. Which pricing tier can do this?",
  ["Isolated"],
  ["Basic", "Standard", "Premium"],
  "Premium stops at 30 instances (20 on Premium v1), Standard at 10 and Basic at 3. Isolated, with an App Service Environment, goes to 100.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up");
add(3084, D3, "App Service and slots", "You scale out an App Service plan that hosts three apps. Which statement is true?",
  ["It applies in seconds to all apps in the plan"],
  ["The change applies only to the app you scaled from", "The change needs every app to be restarted before it applies", "The change takes effect at the next billing day"],
  "Scale settings belong to the plan, so they apply in seconds to every app that runs on it.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up");
add(3085, D3, "App Service and slots", "An app has 7 deployment slots. Contoso tries to scale its plan down to Standard. What is the result?",
  ["It is not possible, as Standard allows only 5 slots"],
  ["It works, and the extra slots are stopped but kept", "It works, and the extra slots are deleted automatically", "It works, but each extra slot is billed separately"],
  "Standard supports 5 slots, so an app with more than 5 slots cannot be scaled down to Standard.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3088, D3, "App Service and slots", "You swap a staging slot into production. Which two settings stay with the slot instead of moving with the app?",
  ["VNet integration", "Publishing endpoints"],
  ["Framework version", "Bitness", "Connection strings not marked as slot settings"],
  "VNet integration, publishing endpoints, custom domains, scale settings and managed identities stay with the slot. Framework version, bitness and unmarked settings are swapped.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3089, D3, "App Service and slots", "Contoso wants auto swap for a slot on a Linux web app. What is the result?",
  ["It is not supported on Linux or Web App for Containers"],
  ["It works only when the app has a custom domain and Always On", "It works only on the Premium tier", "It works after you enable Always On"],
  "Auto swap is not supported on Linux or on Web App for Containers. Use a manual swap.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3090, D3, "App Service and slots", "A slot has authentication enabled. You want to use swap with preview. What is the result?",
  ["It is not allowed when authentication is enabled"],
  ["It works, but the preview step is skipped", "It works only with Azure AD authentication", "It works only for swaps from production into a staging slot"],
  "Swap with preview is not allowed when authentication is enabled in a slot.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3091, D3, "App Service and slots", "During a swap, the warm-up of the target slot fails with HTTP errors. How long does the swap wait for each request, and how often does it retry?",
  ["90 seconds per request, up to 5 retries"],
  ["30 seconds per request, up to 3 retries", "5 minutes per request, up to 10 retries", "90 seconds per request, with no retries"],
  "Warm-up allows 90 seconds per HTTP request with up to 5 retries. If it still fails, the swap stops and the target slot stays up.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3092, D3, "App Service and slots", "A swap put a faulty version into production. What is the fastest way to roll back?",
  ["Swap the slots again"],
  ["Restore an automatic backup of the app", "Scale the plan out to two instances", "Delete the production slot and recreate it"],
  "After a swap the previous production app sits in the other slot, so swapping again is the rollback.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3093, D3, "App Service and slots", "You route some traffic to a slot. A tester keeps seeing the same slot for an hour. Which mechanism pins the tester?",
  ["The x-ms-routing-name cookie"],
  ["The ARRAffinity header on the plan", "The slot setting named routing-pin", "The client IP address of the tester"],
  "Traffic routing sets the x-ms-routing-name cookie, which keeps a client on the same slot for 1 hour.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
addo(3094, D3, "App Service and slots", "You want to check a staging slot with production settings before the swap takes effect. Put the steps in the correct order.",
  ["Create the staging slot on a Standard or higher plan", "Start the swap with --action preview", "Test the app on the staging slot", "Run the swap again with --action swap"],
  ["Scale the plan out to 10 instances", "Delete the staging slot to finish the swap"],
  [],
  "Preview applies the target slot's settings to the source slot so that you can test them, and a second swap command completes it.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3095, D3, "App Service and slots", "An update to a slot fails with 'The slot cannot be changed because its configuration settings have been prepared for swap'. What should you do?",
  ["Complete or cancel the half-finished preview swap"],
  ["Scale the plan up to the Premium tier", "Mark every app setting as a deployment slot setting", "Delete the production slot and swap again"],
  "A preview swap that was started and never completed locks the slot. Finish it with a swap or cancel it, and then updates work again.",
  "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots");
add(3096, D3, "App Service and slots", "Which App Service plan tier is the lowest that supports backups, and what is the limit on the Basic tier?",
  ["Basic, and it backs up the production slot only"],
  ["Free, and it backs up all slots", "Standard, and it backs up the production slot only", "Basic, and it backs up all slots and linked databases"],
  "Backup needs Basic or higher. On Basic only the production slot can be backed up.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-backup");
add(3097, D3, "App Service and slots", "Which two statements about custom App Service backups are true?",
  ["A backup can run at most every 2 hours", "Retention can be 0 to 30 days or indefinite"],
  ["A backup can run as often as every 15 minutes", "The storage account can be reached with a managed identity", "Backups can run only once per day, at midnight"],
  "Custom backups run at most every 2 hours (12 per day), keep 0 to 30 days or indefinitely, and need a storage account that supports SAS, because managed identity is not supported.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-backup");
add(3098, D3, "App Service and slots", "Which requirement applies to the storage account for a custom backup?",
  ["It must support SAS, and a managed identity is not supported"],
  ["It must be in a different region from the app, and it must use a managed identity", "It must use hierarchical namespace, and access keys must be disabled", "It must be a premium file share, and SAS must be disabled"],
  "The storage account must support SAS, and managed identity is not supported for custom backups.",
  "https://learn.microsoft.com/en-us/azure/app-service/manage-backup");
add(3101, D3, "App Service and slots", "Which two DNS rules apply when you request a free managed certificate?",
  ["An apex domain needs an A record", "A subdomain needs a CNAME straight to the azurewebsites.net name"],
  ["An apex domain needs a CNAME to a Traffic Manager profile", "A subdomain needs an A record that points to the plan's outbound IP address", "Both need a TXT record with the certificate thumbprint"],
  "An apex domain needs an A record, and a subdomain needs a CNAME that points directly to <app>.azurewebsites.net with nothing in between.",
  "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate");
add(3103, D3, "App Service and slots", "Which two conditions stop a free managed certificate from being issued or renewed?",
  ["The app is in an App Service Environment", "IP restrictions are set on the app, for a root domain"],
  ["The app has more than one deployment slot", "Always On is enabled and the plan runs on three or more instances", "The plan was scaled out to more than 3 instances"],
  "The free managed certificate is not available on an App Service Environment, and issuing or renewing it for a root domain fails when IP restrictions are set.",
  "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate");
add(3105, D3, "App Service and slots", "Which two requirements apply to a private certificate you upload to App Service for a TLS binding?",
  ["A password-protected PFX file with the full chain", "A server authentication extended key usage"],
  ["A CER file that holds only the public key", "A client authentication extended key usage only, with no chain", "A key size of 4096 bits or more"],
  "A private certificate must be a password-protected PFX with the full chain and the server-auth EKU. A CER file has no private key.",
  "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate");
add(3108, D3, "Containers", "Which two Azure Container Registry features are available only in the Premium SKU?",
  ["Private link", "Customer-managed keys"],
  ["Anonymous pull access", "Zone redundancy", "Webhooks"],
  "Premium-only features include geo-replication, private link, content trust and customer-managed keys. Anonymous pull needs Standard or Premium, zone redundancy is in all SKUs, and webhooks exist in every SKU.",
  "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus");
add(3109, D3, "Containers", "A Basic registry must allow anonymous pull of public images. Which action is required?",
  ["Change the SKU to Standard or Premium"],
  ["Enable the admin user on the registry", "Add a webhook to the registry", "Enable geo-replication on the registry"],
  "Anonymous pull access needs the Standard or Premium SKU.",
  "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus");
add(3110, D3, "Containers", "Which statement about zone redundancy in Azure Container Registry is true?",
  ["It is on by default in supported regions for all SKUs"],
  ["It is available only in the Premium SKU", "It must be switched on separately for each repository in the registry", "It needs geo-replication to be enabled first"],
  "Zone redundancy is on by default in regions that support it, for Basic, Standard and Premium.",
  "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus");
add(3111, D3, "Containers", "Contoso upgrades a registry from Standard to Premium with az acr update --sku Premium. What happens to the registry?",
  ["It stays available, as the change has no downtime"],
  ["It goes offline until the update of the SKU has finished", "It is recreated, and the images are lost", "It is read-only for 24 hours"],
  "Changing the SKU causes no downtime.",
  "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus");
add(3112, D3, "Containers", "A Premium registry has geo-replications and connected registries. You want to move it down to Standard. What must you do first?",
  ["Delete the geo-replications and connected registries"],
  ["Export every image to a new Standard registry and then delete this one", "Disable zone redundancy on the registry", "Remove the admin user and all tokens"],
  "Moving down from Premium requires you to delete geo-replications and connected registries first, because those are Premium-only.",
  "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus");
add(3114, D3, "Containers", "Which two limits apply to images that run on Azure Container Instances?",
  ["The image can be up to 15 GB", "Only x64 (amd64) images are supported"],
  ["The image can be up to 50 GB", "Arm64 images are supported", "Only public registry images are supported"],
  "ACI images can be up to 15 GB and must be x64. Private registries are supported.",
  "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-faq");
add(3117, D3, "Containers", "A container group has restart policy Never. You start it again and see 'container group is still transitioning'. What should you do?",
  ["Stop the group, or use restart"],
  ["Change the restart policy to Always on the running group", "Scale the container group out to two replicas", "Wait for the autoscale rule to start it"],
  "With restart policy Never, a started group that finished is still transitioning. Stop it or use restart.",
  "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-faq");
add(3118, D3, "Containers", "A container registry has a private endpoint. How should Azure Container Instances authenticate to pull from it?",
  ["With a managed identity"],
  ["With a service principal", "With the registry admin user only", "With an anonymous pull"],
  "A registry with a private endpoint needs a managed identity, not a service principal.",
  "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-faq");
add(3120, D3, "Containers", "Which two statements about KEDA based scaling in Container Apps are true?",
  ["The polling interval is 30 seconds", "The 300-second cool-down applies only when scaling to zero"],
  ["The 300-second cool-down applies to every scale-in step of the app", "The polling interval is 300 seconds for every rule", "The cool-down applies only to HTTP scale rules"],
  "KEDA polls every 30 seconds, and the 300-second cool-down applies only to scaling to 0.",
  "https://learn.microsoft.com/en-us/azure/container-apps/scale-app");
add(3122, D3, "Containers", "Contoso asks for more CPU per replica for a container app by using a scale rule. What is the result?",
  ["Vertical scaling is not supported, so rules only change replicas"],
  ["The CPU grows automatically, up to 4.0 vCPU on the Consumption plan", "The rule works but only on the Consumption plan", "The rule works only if scale-to-zero is turned off"],
  "Container Apps scale rules change replica counts. Vertical scaling is not supported.",
  "https://learn.microsoft.com/en-us/azure/container-apps/scale-app");
add(3123, D3, "Containers", "A container app has ingress off, minimum replicas 0 and no scale rule. What happens?",
  ["It scales to zero and cannot be restarted automatically"],
  ["It keeps one replica running at all times", "It scales to 10 replicas because of the default maximum", "It restarts every 5 minutes to check for work"],
  "With no ingress and no rule, nothing triggers a scale from zero, so the app stays at zero.",
  "https://learn.microsoft.com/en-us/azure/container-apps/scale-app");
add(3126, D3, "Containers", "Which platform and image size limits apply to a container app on the Consumption plan?",
  ["linux/amd64 only, and an image up to 8 GB"],
  ["Linux and Windows, and an image up to 8 GB", "linux/amd64 only, and an image up to 15 GB", "linux/arm64 only, and an image up to 8 GB"],
  "Container Apps on Consumption need linux/amd64 images up to 8 GB.",
  "https://learn.microsoft.com/en-us/azure/container-apps/containers");
add(3127, D3, "Containers", "A container app pulls from Azure Container Registry with a managed identity. Which role does the identity need, and what credentials are set?",
  ["The acrPull role, and no username or password"],
  ["The acrPush role, and a username and password", "The Reader role, and the admin user password", "The Contributor role, and a service principal secret"],
  "The identity needs acrPull. The registry identity is set to system or the resource ID, and no username or password is stored.",
  "https://learn.microsoft.com/en-us/azure/container-apps/containers");
add(3128, D3, "Containers", "Which two resource providers must be registered before az containerapp up works in a new subscription?",
  ["Microsoft.App", "Microsoft.OperationalInsights"],
  ["Microsoft.ContainerServiceFleet", "Microsoft.Web", "Microsoft.KeyVault"],
  "Container Apps need Microsoft.App and Microsoft.OperationalInsights.",
  "https://learn.microsoft.com/en-us/azure/container-apps/get-started");
add(3129, D3, "Containers", "A container app deployment fails with MissingSubscriptionRegistration. What should you do?",
  ["Register the namespace with az provider register"],
  ["Request a quota increase for the region and retry the deployment", "Add the acrPull role to the identity", "Scale the environment to more replicas"],
  "The error means the subscription is not registered for the namespace. az provider register --namespace Microsoft.App fixes it for Container Apps.",
  "https://learn.microsoft.com/en-us/azure/container-apps/get-started");
add(3130, D3, "Containers", "You fix the credentials of a container app, but the image pull check does not run again. What should you do?",
  ["Change the image tag"],
  ["Restart the environment", "Scale the app to zero", "Delete the scale rule"],
  "Pull validation only runs when the image reference changes, so changing the tag triggers it again.",
  "https://learn.microsoft.com/en-us/azure/container-apps/troubleshoot-image-pull-failures");
add(3131, D3, "Containers", "Where in the portal can you find image pull failures for a container app?",
  ["Diagnose and solve problems, Image Pull Failures"],
  ["Scale, then Edit and deploy, then the Image Pull Failures tab", "Revisions and replicas, then Image Pull Failures", "Ingress, then Health probes, then Image Pull Failures"],
  "The troubleshooting guide points to Diagnose and solve problems, then Availability and Performance, then Image Pull Failures.",
  "https://learn.microsoft.com/en-us/azure/container-apps/troubleshoot-image-pull-failures");
addo(3133, D3, "Containers", "You deploy a container app in a new subscription with the Azure CLI. Put the steps in the correct order.",
  ["Run az extension add --name containerapp --upgrade", "Register Microsoft.App", "Register Microsoft.OperationalInsights", "Run az containerapp up with the image and ingress options"],
  ["Run az acr update --sku Premium", "Run az vmss create for the container host"],
  [],
  "The CLI extension and both providers must be ready before az containerapp up can create the environment and the app.",
  "https://learn.microsoft.com/en-us/azure/container-apps/get-started");
add(3134, D3, "ARM and Bicep", "Which two limits apply to an ARM template?",
  ["A template can define up to 800 resources, counting each copy", "A template can be up to 4 MB in size"],
  ["A template can have up to 1,000 parameters and 1,000 variables, which nested templates cannot raise", "A template can return up to 256 outputs", "A template can be up to 40 MB, but the request is limited to 4 MB"],
  "A template can have 256 parameters, 256 variables, 800 resources (copy count included) and 64 outputs, and can be up to 4 MB. Nested or linked templates can go past some of these limits, and several values can be combined into one object.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
add(3135, D3, "VM encryption and availability", "A subscription has room under Total Regional vCPUs in East US, but a Standard DSv5 VM deployment there fails with a quota error. What is the most likely cause?",
  ["The Standard DSv5 Family vCPUs quota in East US is used up"],
  ["The subscription reached its limit of resource groups, so no new VM can be added", "Quota counts per resource group, and the group of the VM has no vCPUs left to use", "The VM size is not allowed in a subscription that has regional vCPU room left"],
  "Regional vCPU limits and per-family vCPU limits are enforced separately, so a deployment can fail on the family limit while the regional total still has room. Check the rows with az vm list-usage and request a quota increase for the family.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
add(3136, D3, "Scale sets and autoscale", "Which two statements about VM count limits are true?",
  ["An availability set can hold up to 200 VMs", "A scale set can hold up to 1,000 VMs"],
  ["A scale set built on a custom image can also hold up to 1,000 VMs, with no lower limit", "An availability set can hold up to 20 VMs, one for each update domain", "A scale set is capped at 100 VMs in every case"],
  "An availability set holds up to 200 VMs. A scale set holds up to 1,000 VMs, or 600 when it is built on a custom image.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
