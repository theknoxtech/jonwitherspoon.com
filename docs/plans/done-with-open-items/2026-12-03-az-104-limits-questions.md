**Status:** Built and merged into dev 2026-12-03 (security review run 1: pass). Not yet released to production.
**Open items:** [a per-rule ASG limit question (4043 itself is fixed) in the backlog](../backlog.md).

# AZ-104 question bank: add service-limit, naming and tagging questions

## Summary (one screen)

- **Why:** Jon asked whether the AZ-104 bank needs questions on the Azure subscription and service limits page (learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits), and then on the Cloud Adoption Framework pages for resource naming and resource tagging. All three were compared with the bank on 2026-12-03. The bank already has about 45 limit questions and a full set of tag questions, and they match the pages. A few limits, one tagging feature and the name-scope rules are missing.
- **What changes:** 12 new questions in the existing domain files, plus one wording fix. The bank grows from 456 to 468 questions.
- **What stays the same:** question format, the app, the Labs tab, the Word files, saved progress (new ids only; no id is reused), the Content Security Policy.
- **Not included on purpose:** limits for Event Grid, IoT, Synapse, Media Services, Key Vault and other services that are not on AZ-104; the Cloud Adoption Framework naming convention (component order, abbreviations such as `vm-` and `st`, the Azure Naming Tool, example names) and its tag categories (functional, accounting, ownership and so on), which are planning guidance for AZ-305, not AZ-104. The limits page is a reference for more than 150 services; the bank follows the exam, not the page.
- **Decided for Jon (change if you disagree):** scenario or "which two" style, like the existing limit questions, never a bare number to memorise; each explanation names the neighbouring wrong number (as 4052 does); each question links to the Learn page that holds the limit; limits are only used where the page gives a fixed number (no "default for your offer type" figures, which vary).
- **Extras, not built unless Jon ticks them:** none.

## The new questions

| # | Domain | Topic | Limits to test (from the page) |
|---|---|---|---|
| 1 | D1 | Resource groups | 800 resources of one type per resource group (some types exceed it); 980 resource groups per subscription |
| 2 | D1 | Locks and deployment history | 20 management locks per scope; 800 deployments kept per resource group, older ones are deleted automatically (the resources are not affected) |
| 3 | D3 | ARM templates (topic "ARM and Bicep", where the bank keeps its other template questions) | 256 parameters, 256 variables, 800 resources, 64 outputs, 4 MB template size; nested or linked templates to go past them |
| 4 | D2 | Storage accounts | 250 storage accounts per region per subscription (1,000 by request); 5 PiB default capacity |
| 5 | D3 | VM quotas | Regional total vCPUs and per-series vCPUs are enforced separately, so a deployment can fail on the series while the region has room. The default of 20 is not used, because defaults vary by offer type |
| 6 | D3 | Availability sets and scale sets | 200 VMs per availability set; 1,000 VMs per scale set, 600 with a custom image |
| 7 | D4 | Virtual networks | 1,000 virtual networks per region; 650 peerings per network; 3,000 subnets per network |
| 8 | D4 | NSGs, route tables | 2,000 rules per NSG; 1,000 routes per route table; 600 route tables |
| 9 | D4 | Application security groups | 20 ASGs per NIC IP configuration. The 10-per-rule limit is left out on purpose: question 4043 says a rule cannot hold several ASGs, which Learn contradicts (see Open items) |
| 10 | D1 | Tag inheritance in Cost Management | Cost Management tag inheritance copies resource group and subscription tags onto cost data only, not onto the resources; Azure Policy is still needed to put tags on resources (the contrast with question 1023) |
| 11 | D1 | Resource name scope and permanence | Most names cannot be changed after creation; unique globally for resources with a public endpoint (storage account, web app), per resource group (virtual network), or inside the parent (subnet) |
| 12 | D2 | Storage account names | 3 to 24 characters, lowercase letters and digits only, globally unique. Checked against the Learn page "Naming rules and restrictions for Azure resources" before writing, since the Cloud Adoption Framework page does not state it |

Question ids continue each file's numbering (D1 from 1126, D2 from 2087, D3 from 3134, D4 from 4087). The builder rejects duplicate ids.

## Wording fix to an existing question

Question 3081 (and the sentence in 3082's explanation) says Premium scales out to 30 instances. The page says Premium v1 is 20 and v2, v3 and v4 are 30. Change the explanation to name the versions; the answer ("3" for Basic) does not change.

## Steps

1. Cut `plan/az-104-limits-questions` from `dev`.
2. Write the 12 questions and the wording fix (failing test first: the bank-count test).
3. Update the tests this change breaks, as the approved plan allows: `tests/az104-qc.test.mjs` and `tests/az104-qc3.test.mjs` pin 456 questions and the domain counts `[113, 86, 105, 86, 66]`; they become 468 and `[117, 88, 108, 89, 66]`.
4. Rebuild `exam_apps/az-104/index.html` with `build.mjs` (it checks ids, answers and links).
5. Run the whole suite; independent security review run; then merge into `dev`.

## Risks

- A limit changes on Microsoft's side. Mitigation: only fixed numbers from the page are used, each explanation links the Learn page, and the date checked (2026-12-03) is in this plan.
- A new question is ambiguous. Mitigation: one QC read-through of the 12 questions against the page.
- Saved quiz progress breaks. Mitigation: ids are new, none removed; the existing restore tests cover it.

## Done when

The bank has 468 questions, every new answer matches the page, the full suite passes, the review run is recorded in `docs/security/reviews/`, and the change is on `dev`.

## Open items found while building

- **Question 4043 was wrong (fixed 2026-12-03, branch fix/az-104-q4043, security review run 1: pass).** It marks "One rule can list several ASGs as its source address" as false and says "A single rule cannot hold several ASGs". The Learn limits table says up to 10 application security groups can be referenced as source or destination in one rule, and the API takes a list. Jon approved the fix; 4043 now says one rule can list several ASGs, up to 10. A separate per-rule limit question is still not added.

- **Documentation check (2026-12-03).** A researcher checked the 12 new questions, 3081 and 3082 against Learn. All were correct except 1127, where one wrong option was arguably true and the history figure was loose; 1127 was reworded (trim above 700, down to 600). The same check confirmed that 4043 is wrong.
