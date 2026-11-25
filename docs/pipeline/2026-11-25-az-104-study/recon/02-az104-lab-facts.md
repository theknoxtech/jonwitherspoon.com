# Recon batch 2: lab facts, Savill content, pricing

Untrusted content: none. Date of answer: 2026-11-25. Pricing pages showed "$-" placeholders; prices below come from Microsoft's public Retail Prices API (East US, USD, retail), a primary source but not the pricing page.

## Q1. John Savill
- No newer cram than "AZ-104 Administrator Associate Study Cram v2" (about 4 hours, about February 2024; video ID `0Knf9nub4-k`, so https://www.youtube.com/watch?v=0Knf9nub4-k; not verified from YouTube itself). No cram for the April 2026 outline found.
- Per-topic playlist: "AZ-104 Azure Administrator Study List", https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs (title read from page; about 20 hours is from a secondary source, not verified).
- Azure Master Class v3 playlist: https://youtube.com/playlist?list=PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY (from a search summary of a repo README; not verified on YouTube).
- Course materials: https://github.com/johnthebrit/CertificationMaterials
- Confidence: Low to Medium.

## Q2. Bastion Developer SKU
Free hourly charge and free outbound data transfer; one VM connection at a time on shared resource; no AzureBastionSubnet or public IP needed; does NOT support VMs in peered virtual networks (same VNet only). Regions include Central US, East US 2, West US, West Central US, North Central US, Canada Central/East, UK South, West Europe, North Europe, and others; East US (not East US 2) is not on the list. Source: https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison . Confidence: High.

## Q3. Soft delete and vault deletion
- Key Vault: soft delete on by default, cannot be turned off; retention 7 to 90 days (default 90), set at creation only; vault name cannot be reused until retention ends; purge protection optional, off by default; purge with `az keyvault purge --name <vault>` (command not verified against CLI docs) only if purge protection is off. https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview
- Recovery Services vault: soft delete enforced by default, retention 14 days default (14 to 180), first 14 days free. https://learn.microsoft.com/en-us/azure/backup/secure-by-default
- Fully deleting a Recovery Services vault: stop backup and delete backup data for all items; unregister storage accounts, MARS or MABS servers; remove private endpoints; disable Site Recovery replication; delete the vault. The older page https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault (2025-12-09) conflicts with the Nov 2026 page (it says to disable soft delete first). Whether a resource group delete succeeds with soft-deleted items present is not verified: empty the vault first. Confidence: High on defaults, Medium on deletion workflow.

## Q4. Free account
$200 credit for 30 days, then pay-as-you-go; 12 months of free monthly amounts for 20+ services plus always-free services. Visual Studio subscriber credit amounts not verified. https://azure.microsoft.com/en-us/free/ . Confidence: High for $200 and 30 days.

## Q5. Hourly prices (East US, USD, Retail Prices API)
| Item | $/hour |
|---|---|
| VPN Gateway Basic | 0.036 |
| VPN Gateway VpnGw1 | 0.19 |
| Azure Firewall Basic deployment (plus 0.065 per GB processed) | 0.395 |
| Standard IPv4 static public IP | 0.005 |
| B2s Linux | 0.0416 |
| B2s Windows | 0.0496 (may be compute-only; not confirmed) |
| Application Gateway Standard v2 fixed / per capacity unit | 0.20 / 0.008 |
| Application Gateway WAF v2 fixed / per capacity unit | 0.36 / 0.0144 |
| Application Gateway Basic v2 fixed / per capacity unit | 0.0225 / 0.008 |
Minimum capacity-unit count not verified. Confidence: Medium. Labs should quote these as approximate and say to check the pricing calculator.

## Q6. Astro
`astro dev` and `astro preview` both default to port 4321 (CLI reference fetched appeared to be Astro 7 docs; long-standing default, not verified for Astro 6). Confidence: Medium.

## Q7. MicrosoftLearning AZ-104 labs
Repo latest commit 2026-09-24 (PR #1101). Lab 03b (ARM templates) and 07 (storage) touched 2026-08-11; "drift" fixes on 2026-06-04 for 03b, 07, 09a, 10, 11; labs 04, 06, 08, 09a May to June 2026; lab 05 peering link 2026-06-03; no visible commits on first page for 01, 02a, 02b, 09b, 09c. Repo does not state alignment to the April 2026 outline; activity is maintenance after that date. Per-file dates not readable. Confidence: Medium.
