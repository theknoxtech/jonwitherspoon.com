# Recon batch 1: AZ-104 outline, resources, cost control

Untrusted content: none. Date of answer: 2026-11-25. "Not verified" means not confirmed from a primary page.

## 1. Outline and exam format
- Current outline: "Skills measured as of April 17, 2026" (cert page "Last Updated 04/17/2026"). Official change log rates it a Minor update; no skill listed as added or removed.
- Domains: (1) Manage Azure identities and governance 20-25%; (2) Implement and manage storage 15-20%; (3) Deploy and manage Azure compute resources 20-25%; (4) Implement and manage virtual networking 15-20%; (5) Monitor and maintain Azure resources 10-15%.
- Minor changes in: audience profile, Azure Files and Blob Storage, Create and configure VMs, Provision and manage containers, Configure and manage virtual networks, Monitor resources in Azure.
- Bullets that look new or refreshed (not labelled additions by the change log; do not claim they were added): encryption at host; Azure Container Apps provisioning; sizing and scaling for ACI and Container Apps; blob versioning; snapshots and soft delete for Azure Files; troubleshoot network connectivity; troubleshoot load balancing; alert processing rules; Network Watcher and Connection monitor; create an Azure Backup vault; backup reports and alerts.
- Study guide page updated_at 2026-11-23; the outline date stayed April 17, 2026. A third-party snippet claimed an outline change on "November 24, 2026" (2 added, 1 removed): UNVERIFIED; recheck the official page before locking the outline.
- Format: 100 minutes (cert page; the duration page says 120 minutes seat time for exams that may contain labs). Passing score 700. Question types not listed in advance (sandbox shows active screen, build list, case studies, drag and drop, hot area, multiple choice, labs). Microsoft Learn available during associate exams (split screen, learn.microsoft.com only, no extra time). Retake: wait 24 hours after first failure. Renewal: every 12 months, free, online unproctored open-book assessment on Learn, window opens 6 months before expiry.
- Sources: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104 ; https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/ ; https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience ; https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification
- Confidence: High.

## 2. Learn paths, practice assessment, labs repo
| Domain | Path | URL |
|---|---|---|
| Prerequisites | AZ-104: Prerequisites for Azure administrators | https://learn.microsoft.com/en-us/training/paths/az-104-administrator-prerequisites/ |
| Identities and governance | AZ-104: Manage identities and governance in Azure | https://learn.microsoft.com/en-us/training/paths/az-104-manage-identities-governance/ |
| Storage | AZ-104: Implement and manage storage in Azure | https://learn.microsoft.com/en-us/training/paths/az-104-manage-storage/ |
| Compute | AZ-104: Deploy and manage Azure compute resources | https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/ (URL taken from a series list; page not opened) |
| Networking | AZ-104: Configure and manage virtual networks for Azure administrators | https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/ |
| Monitoring | AZ-104: Monitor and back up Azure resources | https://learn.microsoft.com/en-us/training/paths/az-104-monitor-backup-resources/ |

- Path titles still say "Monitor and back up"; not renamed to the new domain name.
- Practice assessment: new experience http://aka.ms/AZ104-PA (sign-in required); legacy https://aka.ms/AZ104-LearnPA is no longer updated. Exam sandbox: https://aka.ms/examdemo. Microsoft exam prep videos: https://aka.ms/AZ104-ExamPrep
- Labs repo: https://github.com/MicrosoftLearning/AZ-104-MicrosoftAzureAdministrator (public, not archived); rendered site https://microsoftlearning.github.io/AZ-104-MicrosoftAzureAdministrator/ (footer 2025). Labs: 01 Entra ID identities; 02a Subscriptions and RBAC; 02b Azure Policy; 03 ARM templates; 04 Virtual networking; 05 Intersite connectivity; 06 Network traffic management; 07 Storage; 08 Virtual machines; 09a Web Apps; 09b Container Instances; 09c Container Apps; 10 Data protection; 11 Monitoring. Coverage of the April 2026 outline unconfirmed (Medium).

## 3. YouTube
- John Savill: "AZ-104 Administrator Associate Study Cram v2" (about 4 hours), https://www.youtube.com/watch?v=0Knf9nub4-k ; published about 2024-02-12 (inferred). Predates the April 2025 and April 2026 outlines; no newer cram found. Treat as a revision pass, not current coverage. Older cram retired: https://www.youtube.com/watch?v=VOod_VNgdJk . His longer free playlist exists but its title and URL were not confirmed; check his channel.
- Others (search results only; channels and dates NOT verified; open each before recommending): https://www.youtube.com/watch?v=CacHeaVPfdI ; https://www.youtube.com/watch?v=0deq8aNEUOU ; https://www.youtube.com/watch?v=qXk8_0z_HsU ; https://www.youtube.com/watch?v=OKjmIaaXz_Y ; one playlist URL looked truncated (do not use).
- Confidence: Medium on Savill, Low on the others.

## 4. Pluralsight and CBT Nuggets
- Pluralsight path "Microsoft Certified: Azure Administrator Associate (AZ-104)": Manage Azure Identities and Governance (Alex Potasnick, Sep 09 2026); Deploy and Manage Azure Compute Resources (Chase Dovey, Jan 30 2025); Implement and Manage Storage (Alex Potasnick, Sep 09 2026); Implement and Manage Virtual Networking (Chase Dovey, Sep 29 2026); Monitor and Maintain Azure Resources (Neil Hitchins, Sep 30 2026); Exam Preparation (Alex Potasnick, Jul 30 2024). Path page: https://www.pluralsight.com/paths/az-104-microsoft-azure-administrator-certification-prep . Compute (2025) and Exam Preparation (2024) look older than the April 2026 outline. Path page shows two inconsistent outline listings.
- CBT Nuggets: "Microsoft Certified: Azure Administrator Associate (AZ-104)", trainer Knox Hutchinson, about 17 hours, 137 videos, updated October 2025 (before the April 2026 outline; coverage unknown). URL https://www.cbtnuggets.com/it-training/microsoft-azure/admin-associate (the `/admin-associate-az-104` URL returned 410).
- Confidence: Medium.

## 5. Cost control
- Budgets: Portal > Subscriptions > Budgets > Add; monthly, at least one threshold with an email, up to 5 thresholds and 5 emails; actual or forecast. Budgets only notify, do not stop spending, evaluated about every 24 hours. A budget can call an Action Group (can run automation such as a runbook that deallocates VMs). New subscriptions can take up to 48 hours before budgets can be created. https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets
- VM auto-shutdown: VM > Operations > Auto-shutdown (default time zone UTC); CLI `az vm auto-shutdown -g <rg> -n <vm> --time 1800`. Deallocation stops compute billing; disks and public IPs still bill. https://learn.microsoft.com/en-us/azure/virtual-machines/auto-shutdown-vm
- Bastion: billed hourly from deployment whether used or not, plus outbound data; SKUs Developer (described as free, shared, one VM at a time, select regions), Basic, Standard, Premium. https://learn.microsoft.com/en-us/azure/bastion/bastion-overview
- VPN Gateway: billed hourly while it exists plus egress; same-region VNet-to-VNet traffic free. https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways
- Azure Firewall: fixed hourly fee per deployment plus per-GB processing (rates not shown). https://azure.microsoft.com/en-us/pricing/details/azure-firewall/
- Log Analytics: ingestion is the largest Azure Monitor charge; querying is free except Basic/Auxiliary logs and long-term retention; platform metrics and Activity log free. https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/cost-usage
- Application Gateway and premium disks: no source fetched (typical advice, unverified: bill while they exist).
- One resource group per lab then delete the group: standard practice, not in the pages fetched.
- Not verified: free-tier or free-credit amounts; Log Analytics free monthly allowance.
