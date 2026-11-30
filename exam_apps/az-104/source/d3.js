// Domain 3: Deploy and manage Azure compute resources (ids 3001-3024)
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
