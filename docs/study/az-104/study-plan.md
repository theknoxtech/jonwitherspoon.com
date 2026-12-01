# AZ-104 Azure Administrator: 12-week study plan

Outline: Skills measured as of April 17, 2026, checked 2026-11-25; recheck before booking.

A plan for an Azure beginner with a home-lab subscription. Each week ties Microsoft Learn, a video, a hands-on lab and a practice drill to one exam domain. The matching lab guide is labs.docx and the matching practice app is the AZ-104 app on the site.

## Exam facts

- Exam: AZ-104, Microsoft Azure Administrator. Time: 100 minutes. Passing score: 700.
- Microsoft Learn is available during associate exams (split screen, learn.microsoft.com only, no extra time). Practise looking things up.
- Question types are not listed in advance. The exam sandbox shows an active screen, build list, case studies, drag and drop, hot area, multiple choice and labs.
- If you fail the first attempt, wait 24 hours before a retake.
- Renewal: every 12 months, free, an online unproctored open-book assessment on Microsoft Learn. The window opens 6 months before expiry. See [renewal details](https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification).
- Official pages: [study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104) and [certification page](https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/).
- Domains and weights: 1 Manage Azure identities and governance 20-25%; 2 Implement and manage storage 15-20%; 3 Deploy and manage Azure compute resources 20-25%; 4 Implement and manage virtual networking 15-20%; 5 Monitor and maintain Azure resources 10-15%.

## How to use this plan

- Work one week at a time, in order. Each week is a table below with seven columns: Week, Domain (weight), Microsoft Learn path and modules, Video, Pluralsight / CBT Nuggets, Lab, and the app checkpoint.
- For the Learn column, open the path and work through its modules in order. The plan does not name individual modules because Microsoft can change them.
- Every video and course carries a label saying how current it is:
- "Current outline": dated after April 2026.
- "Predates the April 2026 outline, revision only": useful for revision, but it may not match the current outline.
- "To check before use": Recon could not verify it. Open it and look at the date before you rely on it.
- The app checkpoint is a domain drill in the practice app. Move on when you score 80% or more. If you score less, repeat the Learn modules for your missed topics and try again.
- Paid courses (Pluralsight, CBT Nuggets) are optional extras. The Learn paths and labs are enough to pass.

## How to study each week

1. Learn: work through the week's Microsoft Learn modules in order. Take notes of anything you could not explain out loud.
2. Video: watch the matching videos at normal speed, then skim the rest. Pause and try things in the portal.
3. Lab: do the week's lab from the lab guide. Build it, break it on purpose, fix it, then clean up. The break and fix steps are where the exam facts stick.
4. App drill: take the domain drill in the practice app. Aim for 80% or more.
5. Review misses: for each wrong answer, open the linked Learn page and write one sentence on why the right answer is right.

## Keep your bill small

- Do Lab 0 (Protect your wallet) in week 1 before any other lab. It sets a budget alert, auto-shutdown on VMs, and the naming rule rg-az104-labNN in the region East US 2.
- Budgets only notify; they do not stop anything, and they are checked about every 24 hours, so an alert can be about a day late. Auto-shutdown on every VM is the real guard.
- On a brand-new subscription, Cost Management can take up to 48 hours to appear.
- Use one resource group per lab and delete the whole group when the lab ends. A stopped VM still pays for its disk.
- Before each lab, run the pre-flight check from the lab guide and ask: Is this your lab subscription?
- Lab 0 steps: see "Build: a budget alert" and "Build: a practice VM with auto-shutdown" in Lab 0 of the lab guide. Free account basics: [Azure free account](https://azure.microsoft.com/en-us/free/) ($200 credit for 30 days, then pay-as-you-go).

## Weekly plan

### Week 1

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 1 | Prerequisites | [AZ-104: Prerequisites for Azure administrators](https://learn.microsoft.com/en-us/training/paths/az-104-administrator-prerequisites/); work through its modules in order | [Microsoft exam prep videos](https://aka.ms/AZ104-ExamPrep) (To check before use) | Not needed this week | Lab 0: Protect your wallet | Baseline diagnostic: take it once to find your weak domains; no pass mark |

### Week 2

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 2 | 1 Identities and governance (20-25%) | [AZ-104: Manage identities and governance in Azure](https://learn.microsoft.com/en-us/training/paths/az-104-manage-identities-governance/); first half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the identity topics (To check before use) | [Pluralsight: Manage Azure Identities and Governance](https://www.pluralsight.com/paths/az-104-microsoft-azure-administrator-certification-prep) (Current outline, Sep 2026); [CBT Nuggets](https://www.cbtnuggets.com/it-training/microsoft-azure/admin-associate) matching videos (Predates the April 2026 outline, revision only) | Lab 1: Entra users, groups, SSPR; Lab 2: RBAC and a custom role | Domain 1 drill, 80% or more |

### Week 3

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 3 | 1 Identities and governance (20-25%) | Same path as week 2; second half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the governance, policy and cost topics (To check before use) | Pluralsight: Manage Azure Identities and Governance, remaining lessons (Current outline, Sep 2026); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 3: Policy, locks, tags | Domain 1 drill again, 80% or more |

### Week 4

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 4 | 2 Storage (15-20%) | [AZ-104: Implement and manage storage in Azure](https://learn.microsoft.com/en-us/training/paths/az-104-manage-storage/); first half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the storage topics (To check before use) | [Pluralsight: Implement and Manage Storage](https://www.pluralsight.com/paths/az-104-microsoft-azure-administrator-certification-prep) (Current outline, Sep 2026); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 4: Storage tiers, lifecycle, versioning, SAS | Domain 2 drill, 80% or more |

### Week 5

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 5 | 2 Storage (15-20%) | Same path as week 4; second half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the Azure Files and data protection topics (To check before use) | Pluralsight: Implement and Manage Storage, remaining lessons (Current outline, Sep 2026); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 5: Azure Files, snapshots, soft delete | Domain 2 drill again, 80% or more |

### Week 6

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 6 | 3 Compute (20-25%) | [AZ-104: Deploy and manage Azure compute resources](https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/) (To check before use: confirm the page opens); first half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the VM and ARM template topics (To check before use) | [Pluralsight: Deploy and Manage Azure Compute Resources](https://www.pluralsight.com/paths/az-104-microsoft-azure-administrator-certification-prep) (Predates the April 2026 outline, revision only, Jan 2025); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 6: VM from a template, encryption at host, Bastion Developer, resize | Domain 3 drill, 80% or more |

### Week 7

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 7 | 3 Compute (20-25%) | Same path as week 6; second half of the modules (App Service and containers), in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the scale set, App Service and container topics (To check before use) | Pluralsight: Deploy and Manage Azure Compute Resources, remaining lessons (Predates the April 2026 outline, revision only, Jan 2025); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 7: Scale set and autoscale; Lab 8: App Service, ACI, Container Apps | Domain 3 drill again, 80% or more |

### Week 8

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 8 | 4 Networking (15-20%) | [AZ-104: Configure and manage virtual networks for Azure administrators](https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/); first half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the VNet, NSG and DNS topics (To check before use) | [Pluralsight: Implement and Manage Virtual Networking](https://www.pluralsight.com/paths/az-104-microsoft-azure-administrator-certification-prep) (Current outline, Sep 2026); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 9: VNet, NSG and ASG, IP flow verify | Domain 4 drill, 80% or more |

### Week 9

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 9 | 4 Networking (15-20%) | Same path as week 8; second half of the modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the peering, routing and load balancing topics (To check before use) | Pluralsight: Implement and Manage Virtual Networking, remaining lessons (Current outline, Sep 2026); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 10: Peering, routes, private DNS; Lab 11: Standard Load Balancer | Domain 4 drill again, 80% or more |

### Week 10

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 10 | 5 Monitor and maintain (10-15%) | [AZ-104: Monitor and back up Azure resources](https://learn.microsoft.com/en-us/training/paths/az-104-monitor-backup-resources/) (the path title still says "Monitor and back up"); all modules, in order | [Savill AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs): pick the monitoring and backup topics (To check before use) | [Pluralsight: Monitor and Maintain Azure Resources](https://www.pluralsight.com/paths/az-104-microsoft-azure-administrator-certification-prep) (Current outline, Sep 2026); CBT Nuggets matching videos (Predates the April 2026 outline, revision only) | Lab 12: Monitor, alerts, Log Analytics, Backup vault and restore | Domain 5 drill, 80% or more |

### Week 11

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 11 | Revision across all domains | Take the official [practice assessment](https://aka.ms/AZ104-PA) (sign-in required); reopen the Learn modules for every topic you missed | [Savill AZ-104 Administrator Associate Study Cram v2](https://www.youtube.com/watch?v=0Knf9nub4-k) as a revision pass (Predates the April 2026 outline, revision only; about 4 hours, Feb 2024); then his [AZ-104 Azure Administrator Study List](https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs) playlist for weak topics (To check before use) | Pluralsight: Exam Preparation (Predates the April 2026 outline, revision only, Jul 2024); CBT Nuggets: skim your weak areas (Predates the April 2026 outline, revision only) | Redo the Break it and Fix it steps of your two weakest labs | Drill each of your two weakest domains until 80% or more |

### Week 12

| Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more) |
|---|---|---|---|---|---|---|
| 12 | Exam readiness | Practise looking things up on Learn, because Learn is open during the exam; skim the [study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104) and confirm the outline date again | Only the topics you still miss: the Savill Study List playlist (To check before use) | None this week | Tear down every lab group: see Lab 0 and the lab guide's tear-down page | Two full mock exams in the app, then weak-domain drills (80% or more each); try the [exam sandbox](https://aka.ms/examdemo) once |

## To check before use

Recon could not verify these. Open each one yourself and look at the date and content before you rely on it.

- Other YouTube videos found in search results (channel and date not verified): https://www.youtube.com/watch?v=CacHeaVPfdI , https://www.youtube.com/watch?v=0deq8aNEUOU , https://www.youtube.com/watch?v=qXk8_0z_HsU , https://www.youtube.com/watch?v=OKjmIaaXz_Y
- John Savill's playlist "AZ-104 Azure Administrator Study List": https://youtube.com/playlist?list=PLlVtbbG169nGlGPWs9xaLKT1KfwqREHbs . The title was read from the page; its length (about 20 hours) comes from a secondary source and is not verified.
- Microsoft exam prep videos: https://aka.ms/AZ104-ExamPrep (no date confirmed).
- The Learn compute path URL https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/ was taken from a series list and not opened by Recon.
- A third-party snippet claimed an outline change on November 24, 2026 (2 skills added, 1 removed). It is unverified. Recheck the official study guide before booking.
- The Pluralsight path page shows two inconsistent outline listings, and the CBT Nuggets course (updated October 2025) predates the April 2026 outline, so its coverage is unknown.
