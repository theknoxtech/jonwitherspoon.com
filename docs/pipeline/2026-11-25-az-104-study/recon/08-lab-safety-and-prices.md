# Recon 08: VM default firewall rules, Bastion Developer, delete behaviour, East US 2 prices

Read 2026-11-30 by Recon. Prices are list prices from the Azure Retail Prices API (eastus2, USD, pay-as-you-go), because the price pages render placeholders. Anything marked NV is not verified.

## az vm create and az vmss create
- `az vm create` by default creates a VNet, a public IP and an NSG, and `--nsg-rule` "defaults to open ports for allowing RDP on Windows and allowing SSH on Linux. NONE represents no NSG rule". So by default it opens 22 (Linux) or 3389 (Windows). The source of that rule (any source) is stated by a Learn SSH tutorial; rule name and priority NV.
- Safe form (from the CLI reference example): `az vm create -n MyVm -g MyResourceGroup --location eastus2 --image Ubuntu2204 --generate-ssh-keys --nsg-rule NONE --public-ip-address ""`. `--public-ip-address ""` means no public IP (in PowerShell write `'""'`). `--nsg ""` means no NSG at all. `--nsg-rule NONE` keeps the NSG with its default DenyAllInBound. Same flags for Windows images.
- `az vmss create` by default creates a Standard load balancer and a public IP (`--lb` and `--public-ip-address` "creating one (default)"; `""` for none). Default NAT rules for 22/3389 are NV (New-AzVmss PowerShell uses 3389/5985 Windows and 22 Linux). A Standard load balancer blocks inbound traffic unless an NSG allows it.
- Sources: learn.microsoft.com/en-us/cli/azure/vm, /cli/azure/vmss, /azure/virtual-machines/linux/create-cli-complete, /powershell/module/az.compute/new-azvmss.

## Bastion Developer
- Region: East US 2 is on the Developer list. Same VNet only (no peering), one connection at a time, portal only, SSH and RDP only, not for production, free.
- NSG: the VM must allow 22 (Linux) or 3389 (Windows) inbound; the Developer SKU has no AzureBastionSubnet, and the docs do not name the source for it (NV). Do not open to Internet.
- Sources: /azure/bastion/bastion-sku-comparison, /quickstart-developer-sku, /bastion-nsg.

## Deletes
- `az group delete`, `az backup protection disable`, `az backup vault delete` all prompt without `--yes` (azure-cli source `confirmation=True`). Exact prompt wording NV (likely "Are you sure you want to perform this operation? (y/n):").
- A Recovery Services vault cannot be deleted while it has protected items, backup data, soft-deleted data or registered storage accounts. Stop protection and delete backup data for every item first. Soft-deleted items must be undeleted and re-deleted after disabling soft delete (portal: Properties > Security Settings), else they are purged after 14 days. The CLI path covers Azure VM backups only. A resource group delete containing such a vault fails the same way (inferred).
- Sources: /cli/azure/group, /cli/azure/backup/vault, /azure/backup/backup-azure-delete-vault.

## East US 2 list prices (2026-11-30)
| Item | Price |
|---|---|
| Blob Hot LRS | $0.0184 per GB-month (first 50 TB); write $0.05 per 10K ops, read $0.004 per 10K |
| Azure Files Standard LRS (legacy) | $0.06 per GB-month; write $0.015 per 10K |
| App Service Free F1 | $0.00 per hour |
| App Service Basic B1 | Linux $0.017 per hour; Windows $0.075 per hour |
| ACI Linux | $0.0405 per vCPU-hour; $0.00445 per GB-hour |
| Container Apps | vCPU active $0.000024 per second; memory $0.000003 per GiB-second; free grant per subscription per month: 180,000 vCPU-seconds, 360,000 GiB-seconds, 2 million requests |
| Standard Load Balancer | NV for East US 2 (Global rows show $0.025 per hour for included rules, $0.005 per GB) |
| Log Analytics ingestion | $2.30 per GB; retention $0.12 per GB-month; 5 GB per month free (medium confidence) |
| Azure Backup, VM protected instance | $10.00 per month (tier detail NV) plus storage $0.0224 per GB-month |
