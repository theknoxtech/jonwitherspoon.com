Untrusted content: none (the recon pack and repo files were read as data only).

# Backend dev report: D1 question bank, batch 2

## Done
- Extended `exam_apps/az-104/source/d1.js` from 24 to 113 questions (89 new, ids 1025 to 1125). The 24 existing questions are untouched; only the header comment on line 1 now reads "ids 1001-1125".
- Unused ids in the range (deliberate gaps, dropped as trivia or weak): 1027, 1034, 1056, 1061, 1071, 1084, 1087, 1090, 1098, 1104, 1114, 1121.
- Facts come only from `recon/03-identities-governance-pack.md`. No NV fact is used as a correct answer.
- Total is 5 above the 108 target. Nearly all verified facts in the pack are used, so I did not pad further.

## Counts (113 total)
| Topic label | Questions |
|---|---|
| RBAC and custom roles | 25 |
| Azure Policy and locks | 25 |
| Tags, groups and cost (tags, budgets, moving resources) | 19 |
| SSPR and external users | 18 |
| Entra users and groups | 14 |
| Group-based licensing | 6 |
| Management groups and subscriptions | 6 |

- Select-N (more than one correct answer): 19 (17 percent). Every such stem names its count ("two" or "three"). Ordering (addo): 7. No "Select N" text in any stem.

## Facts skipped
- NV items in the pack: group-based licensing needing Entra P1; B2B licensing detail; exact AuthorizationFailed and ScopeLocked wording; `az tag update`, `az ad user create`, `az vm auto-shutdown --time` compact form; role change delay; Advisor recommendations on budgets; subscription limits, rename, transfer.
- Dropped as trivia or low exam value: the "Account enabled was Block sign in" rename, the dynamic rule builder 5-expression limit, Azure AD B2C closing on 2025-05-01, forbidden tag characters, the RBAC "is free" question, the PolicyInsights provider, the "wait 5 minutes" scenario, portal lock names, the AssignableScopes 2,000 mirror question, auto-shutdown time zone (compute content), a second move question that duplicated 1007, and a meta-style move-failure question.
- The move error codes (`MissingMoveDependentResources` and others): the pack gives names only, so no question uses them. A move ordering question was dropped because the pack does not describe a move procedure.
- The guest sign-in redirect rollout: no testable detail in the pack.

## Length rule (needs an orchestrator answer)
The task mentioned an 80-character limit enforced by `h.js`. I found none: `h.js` checks only id range, duplicate id, https link and empty lists, and `build.mjs` checks the link prefix, the longest-option rule and 3 wrong answers. The only "80" in the repo is the attempt-label cap in `app.html` and the tests. My check enforces the rules that exist. The longest option or step in my file is 95 characters (command-line answers); stems are longer. If an 80-character option limit is wanted, tell me and I will shorten the offenders.

## Tests
Throwaway check at `C:\Users\jon\AppData\Local\Temp\claude\D--Personal-Src-jonwitherspoon-com\592bdf46-b930-43e4-a187-84724f565544\scratchpad\d1-batch2\check-d1.mjs` (loads `h.js` plus `d1.js` in a `node:vm` context). It checks: no throw, ids unique and in 1001-1999, domain 1, link starts `https://learn.microsoft.com/en-us/`, no "Select N" in stems, multi-answer stems carry a count word, correct answer not the longest option, at least 3 wrong answers on single-answer questions, no duplicate option text, no duplicate stems, minimum count.
- Red runs: (a) a copy of the old file with one answer lengthened failed with "1002: LONG correct is longest option"; (b) the real 24-question file with minimum 100 failed with "COUNT 24 < 100"; (c) the file with the old stem "Which roles can manage group-based licensing?" failed with "1039: multi stem lacks the count word".
- Green: `node check-d1.mjs <repo d1.js> 100` printed `{"total":113,"multi":19,"ordering":7,...}` and `PASS`.
- `build.mjs` and the repo test suite were not run, as instructed.

## Incident to know about
The shared scratchpad folder is used by the D2 to D5 developers too. My files `part1.js` to `part4.js` there were overwritten mid-run by other content (one check read D2 questions). I re-created my content in a private subfolder (`scratchpad\d1-batch2`) and used only that afterwards. The repo `d1.js` was never affected; its 24 original questions are identical to HEAD (`git diff` shows 1 changed line, the header comment). Other developers using generic file names there may hit the same collision.

## Interface
Unchanged: `add(...)` and `addo(...)` from `h.js`; topics are free text.

## Blocked or out of scope
Nothing blocked.

## Recon requests
1. Administrative units: "Give verified Microsoft Learn facts on Entra administrative units: what object types a unit can hold (users, groups, devices), the roles scoped to a unit (for example User Administrator scoped to a unit), whether restricted management units exist and what they do, limits per tenant." About 4 questions.
2. Deny assignments: "Which Azure features create deny assignments (deployment stacks, managed applications), can users create them directly, and what do they block?" About 3 questions.
3. Privileged Identity Management: "Give verified facts on PIM for Azure resources (eligible versus active assignment, activation time limit, approval, licence needed, access reviews)." About 4 questions. Only the P2 requirement is in the pack.
4. Move error codes: "What do `MissingMoveDependentResources`, `MoveCannotProceedWith ResourcesNotInSucceededState` and `ResourceMoveProviderValidationFailed` mean and how do you fix each? Also give the recommended order of steps for validating and performing a move." About 3 questions.
5. Policy effects: "Give a verified list of Azure Policy effects (audit, auditIfNotExists, deny, modify, deployIfNotExists, append, disabled, denyAction, manual) with what each does, the evaluation order, and which need a managed identity." About 4 questions beyond Deny and DINE.
6. Policy remediation and exemptions: "How does a remediation task work, what is an exemption (waiver vs mitigated), and what is the difference between an exemption, an exclusion (notScopes) and DoNotEnforce?" About 3 questions.
7. Subscriptions: "Verified facts on Azure subscription states (enabled, disabled, deleted), subscription limits per Microsoft Entra tenant or billing account, renaming, transferring billing ownership, changing the directory of a subscription." About 4 questions (the pack marks these NV).
8. Resource groups: "Verified facts on resource group naming rules (length, characters), the resource group location (metadata), and deleting a resource group (what happens to resources, recovery of deleted resources)." About 3 questions.
9. Licensing: "Does group-based licensing in Microsoft Entra ID need P1, and how do you find users in a licence error state?" About 2 questions.
10. Built-in roles: "Give the exact permissions and purpose of Owner, Contributor, Reader, User Access Administrator, Role Based Access Control Administrator, Virtual Machine Contributor, Tag Contributor, Cost Management Contributor and Resource Policy Contributor." Needed to confirm that Contributor cannot assign roles (used only as a distractor claim so far, never as a stated fact).
