# Recon fact pack 3: Manage Azure identities and governance (D1)

Untrusted content: none. Checked 2026-11-25 against fetched Learn pages. "NV" = not verified on a fetched page. Outline source https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104 (April 17, 2026; change log lists no change to this domain).

URL keys (all https://learn.microsoft.com/en-us/...):
- ENTRA-USERS = entra/fundamentals/how-to-create-delete-users
- ENTRA-GROUPS = entra/fundamentals/concept-learn-about-groups
- DYN = entra/identity/users/groups-create-rule
- LIC = microsoft-365/admin/manage/manage-group-licenses
- SSPR-LIC = entra/identity/authentication/concept-sspr-licensing
- SSPR-TUT = entra/identity/authentication/tutorial-enable-sspr
- B2B = entra/external-id/what-is-b2b
- RBAC = azure/role-based-access-control/<page>
- ARM = azure/azure-resource-manager/management/<page>
- POL = azure/governance/policy/<page>
- MG = azure/governance/management-groups/overview
- BUDGET = azure/cost-management-billing/costs/tutorial-acm-create-budgets

## PART A: quiz facts (Fact | URL)
Users
- Least-privilege roles: User Administrator creates users, Guest Inviter invites guests, Privileged Role Administrator assigns Entra roles. | ENTRA-USERS
- At creation a user can be added to up to 20 groups or roles but only one administrative unit. | ENTRA-USERS
- A deleted user stays on Deleted users for 30 days and can be restored; deleting frees licences. | ENTRA-USERS
- Portal path Entra ID > Users > New user. "Account enabled" was previously "Block sign in". | ENTRA-USERS

Groups
- Two types: Security (users, devices, service principals) and Microsoft 365 (users only; external people can be members). Membership types: Assigned, Dynamic User, Dynamic Device. | ENTRA-GROUPS
- Nested security groups: only the parent's own members get access. Groups synced from on-premises AD are managed on-premises only. | ENTRA-GROUPS
- Dynamic groups need Entra ID P1 (or Intune for Education); max 15,000 dynamic groups per tenant; rule builder allows 5 expressions; a group is users or devices, not both. | DYN

Licensing
- Group-based licensing does not support nested groups (first-level only). M365 admin centre allows licences on at most 20 groups at a time; reprocess handles 20 users at a time. | LIC
- Users with no usage location inherit the tenant location. Missing or unsupported location causes "Usage location isn't allowed". Other error types: not enough licences, conflicting service plans. Fix then Reprocess. | LIC
- Role needed: at least Groups Administrator, License Administrator or User Administrator. To move a user between licensed groups without losing access, add to the new group first, then remove from the old. | LIC
- Whether group-based licensing needs Entra ID P1: NV.

SSPR
- Cloud-only password change is free. Cloud-only reset needs M365 Business Standard/Premium or Entra P1/P2. Hybrid writeback needs Business Premium or P1/P2. Standalone M365 Basic/Standard do not support writeback. | SSPR-LIC
- SSPR can be enabled for None, Selected or All; in the admin centre only one group can be selected. Path Entra ID > Password reset > Properties. Least role: Authentication Policy Administrator. | SSPR-TUT
- Admins always have SSPR on and need 2 methods. Test with a non-admin. Register at https://aka.ms/ssprsetup, reset at https://aka.ms/sspr. | SSPR-TUT
- Retired: since September 30, 2025 authentication methods can no longer be managed in the legacy MFA and SSPR policies; use the Authentication methods policy. | SSPR-TUT

External users
- A B2B guest is a user object with user type "guest" and #EXT# in the UPN. Email one-time passcode is on by default for new tenants. | B2B
- By default all users including guests can invite. External collaboration settings control who can invite; cross-tenant access settings control who can authenticate; most restrictive wins. | B2B
- Portal: Entra ID > Users > New user > Invite external user. PendingAcceptance invitations can be resent. External guests cannot be put in administrative units. | ENTRA-USERS
- Recent: guest sign-in redirect to home tenant rolled out from July 2025 and completed by end 2025. Azure AD B2C ended sale to new customers May 1, 2025. | B2B

RBAC
- Role assignment = security principal + role definition + scope. Scopes: management group, subscription, resource group, resource; inherit downward. | RBAC overview
- RBAC is additive: Contributor at subscription plus Reader on an RG gives Contributor. A deny assignment blocks first. Assignments are transitive through groups. RBAC is free. | RBAC overview
- Limits: 5,000 role assignments per subscription (fixed; management-group assignments not counted), 500 per management group. Error `RoleAssignmentLimitExceeded`. | RBAC troubleshoot-limits
- Assigning roles needs `Microsoft.Authorization/roleAssignments/write` (for example Role Based Access Control Administrator). Use the role GUID in scripts because names can change. | RBAC role-assignments-cli
- Contributor can apply tags and trigger policy remediation but cannot create or update policy definitions or assignments. User Access Administrator is needed to give a `deployIfNotExists` or `modify` identity its roles. | POL overview
- Custom roles: 5,000 per tenant (2,000 in 21Vianet); name unique in tenant; max 2,000 AssignableScopes; only one management group allowed in AssignableScopes; AssignableScopes cannot be "/" or use wildcards; a role with DataActions cannot be assigned at management group scope. | RBAC custom-roles
- Create/update/delete needs `Microsoft.Authorization/roleDefinitions/write` on all AssignableScopes (Owner or User Access Administrator). Deleting an assigned role fails with `RoleDefinitionHasAssignments` ("There are existing role assignments referencing role (code: RoleDefinitionHasAssignments)"). Past the limit: `RoleDefinitionLimitExceeded`. | RBAC custom-roles, troubleshoot-limits

Azure Policy
- Initiative = policySet. Assignments inherit to children and can exclude sub-scopes with notScopes (up to 400). | POL overview
- Limits per scope: 500 definitions, 200 initiative definitions, 200 assignments. Per initiative: 1,000 policies. | POL overview
- Deny returns 403 before the request reaches the resource provider; existing resources only marked non-compliant. `enforcementMode` Default or DoNotEnforce (plus newly documented Enroll); DoNotEnforce writes no deny entries to the Activity log. | POL concepts/effect-deny, concepts/assignment-structure
- Evaluation: new assignment about 5 minutes; new or updated resources about 15 minutes; full scan every 24 hours. Explicit-deny system: a child scope cannot override a parent deny; only an exclusion or exemption can. | POL troubleshoot/general, overview
- Use mode `indexed` for policies that check tags or location. `deployIfNotExists` and `modify` need a managed identity. | POL troubleshoot/general, concepts/assignment-structure

Locks
- CanNotDelete (portal: Delete) allows read and modify; ReadOnly acts like Reader. Locks override user permissions, inherit downward (most restrictive wins), apply to the control plane only. | ARM lock-resources
- Creating or deleting a lock needs `Microsoft.Authorization/locks/*` (Owner, User Access Administrator). Locks cannot be added to management groups. Portal: "Locks" on an RG, "Resource locks" on a subscription. | ARM lock-resources
- ReadOnly lock on an RG blocks VM start and restart (POST), App Service plan scaling, moving resources in or out. ReadOnly on a storage account blocks listing keys. | ARM lock-resources
- A Delete lock on any child blocks deleting the whole RG (no partial deletion). Remove locks before deleting an RG. A lock does not block subscription cancellation. | ARM lock-resources, delete-resource-group

Tags
- Max 50 tag pairs per resource, RG or subscription. Name up to 512 characters, value up to 256 (storage account names up to 128). Forbidden in names: `< > % & \ ? /`. | ARM tag-resources
- Tags go on resources, RGs and subscriptions, not management groups. Names case-insensitive, values case-sensitive. Tags are not inherited; use Policy. | ARM tag-resources
- Tag Contributor has write on `Microsoft.Resources/tags` and can tag without access to the resource; Contributor also works. Tags are plain text, so no secrets. | ARM tag-resources

Management groups and subscriptions
- Up to 10,000 management groups per directory, 6 levels deep (not counting root or subscription level). Each management group or subscription has one parent. | MG
- Root group display name "Tenant root group", ID equals tenant ID, cannot be moved or deleted. New subscriptions land in it. Only a Global Administrator can elevate to get access. | MG
- Moving a subscription needs `managementgroups/write` and role-assignment write on the child, plus `managementgroups/write` on old and new parents. Portal can lag up to 30 minutes. Move can fail if it breaks a custom-role AssignableScopes path. | MG
- All subscriptions in a management group must trust the same Entra tenant. Management groups not supported in Cost Management for MCA subscriptions. Other subscription limits, rename, transfer: NV. | MG

Cost
- Budgets scopes: management group, subscription, RG (plus billing scopes). Alerts actual or forecast, 1 to 5 thresholds, up to 5 emails; threshold range 0.01% to 1000%. | BUDGET
- Budgets do not stop resources. Data arrives in 8-24 hours; budgets evaluated every 24 hours; email normally within an hour. New subscription may need up to 48 hours before Cost Management works. | BUDGET
- Owner can create, modify, delete budgets; Contributor and Cost Management Contributor manage their own. Action groups work only at subscription or RG scope. Advisor recommendations: NV. | BUDGET

Moving resources
- Move needs `moveResources/action` on source RG and `resourceGroups/write` on destination RG. Resource ID changes, region does not. Move locks both RGs for up to 4 hours (resources keep running). | ARM move-resource-group-and-subscription
- Max 800 resources per move; subscription change must stay in the same tenant; an RG itself cannot move to another subscription. ReadOnly lock blocks the move. Role assignments are orphaned; tags and policies do not transfer. | same
- Errors: `MissingMoveDependentResources`, `RequestDisallowedByPolicy`, `MoveCannotProceedWith ResourcesNotInSucceededState`, `ResourceMoveProviderValidationFailed`. | same

Recent changes: legacy MFA/SSPR methods policy ended 2025-09-30; Azure AD B2C closed to new customers 2025-05-01; B2B guest redirect rollout done end 2025; portal path now "Entra ID > ..."; Policy assignment page documents Enroll enforcement mode, resource selectors, overrides.

## PART B: labs (commands marked NV came from standard CLI or PowerShell usage, not a fetched page; run `az <cmd> -h`)
### Lab 0: budget, auto-shutdown, one RG per lab
Prerequisite: Owner or Contributor. New subscription: up to 48 hours before Cost Management works (BUDGET).
- RG: `az group create -n rg-lab0 -l eastus --tags lab=0` (tags flag NV); `New-AzResourceGroup -Name rg-lab0 -Location eastus` (NV). Use the plan's name rg-az104-labNN.
- Budget portal: Subscriptions (or RG) > Budgets > Add; reset period, expiry, amount; alerts page: actual threshold such as 90% and an email; add the Azure no-reply sender (azure-noreply at microsoft.com) to safe senders.
- Budget CLI: `az consumption budget create-with-rg --amount 100 --budget-name TestCLIBudget -g rg-lab0 --category Cost --time-grain Monthly --time-period '{"start-date":"2026-11-01","end-date":"2027-12-31"}' --notifications "{...}"`. Tutorial recommends REST because CLI and PowerShell can lag; PowerShell budgets "don't send notifications".
- Auto-shutdown: portal VM > Operations > Auto-shutdown > On > time > optional notice > Save. CLI `az vm auto-shutdown -g rg-lab0 -n vm1 --time 1800` (page example "18:00"; compact form NV). Default time zone UTC. https://learn.microsoft.com/en-us/azure/virtual-machines/auto-shutdown-vm
- Delete: portal RG > Delete resource group > type the RG name; `az group delete --name rg-lab0`; `Remove-AzResourceGroup -Name rg-lab0`; built-in y/n prompt not stated (NV); irreversible. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/delete-resource-group
- Traps: budgets only alert; auto-shutdown does not discuss disk and IP charges (NV), so delete the RG; thresholds fire only after the 24-hour evaluation, so no alert appears in a 1-hour lab.
- Break and fix: RG will not delete while a lock exists. Exact text not on a fetched page; a search snippet suggests `ScopeLocked` "The scope ... cannot perform delete operation because following scope(s) are locked" (NV). Diagnose `az lock list -g rg-lab0`. Fix `az lock delete --ids <id>` then delete the RG.

### Lab 1: Entra users, groups, roles, SSPR
Prerequisites: User Administrator (users), Groups Administrator (dynamic groups), Authentication Policy Administrator (SSPR), Privileged Role Administrator (Entra roles).
- Create user: portal Entra ID > Users > New user > Create new user. CLI (NV) `az ad user create --display-name "Lab User" --user-principal-name labuser@<tenant>.onmicrosoft.com --password <strong-password>` (prompt, do not paste real passwords); PowerShell `New-AzADUser` (NV).
- Create group: portal Entra ID > Groups > New group (Security, Assigned). CLI (NV) `az ad group create --display-name SSPR-Test-Group --mail-nickname ssprtest`, `az ad group member add --group SSPR-Test-Group --member-id <user-object-id>`.
- Object IDs (verified, RBAC role-assignments-cli): `az ad user show --id "{principalName}" --query id -o tsv`; `az ad group show --group "{name}" --query id -o tsv`.
- SSPR: Entra ID > Password reset > Properties > Selected > choose group > Save; Authentication methods: number of methods required to reset 2, choose methods; registration required at sign-in; test as non-admin at https://aka.ms/ssprsetup then https://aka.ms/sspr (SSPR-TUT).
- Free tenant vs P1/P2: free: create users, assigned groups, B2B guests, Azure RBAC, cloud-only password change (B2B licensing detail NV). Needs P1/P2 or trial: cloud-only password reset (P1/P2 or M365 Business Standard/Premium), dynamic groups (P1), eligible role assignments/PIM (P2). Group-based licensing: NV. The tutorial says "at least a Microsoft Entra ID P1 license is required for password reset".
- Break and fix: user not offered SSPR or group does not list the user. Cause: user not in the selected group, SSPR set to None, or no licence (SSPR-LIC). Fix: add to group, set Selected, assign a P1 trial licence. Group licensing symptom "Usage location isn't allowed": set usage location, Reprocess (LIC).

### Lab 2: RBAC at RG scope, custom role, denied action
Prerequisite: Owner or User Access Administrator.
- Assign: `az role assignment create --assignee "labuser@<tenant>" --role "Reader" --scope "/subscriptions/<sub-id>/resourceGroups/rg-lab2"`; PowerShell (NV) `New-AzRoleAssignment -SignInName ... -RoleDefinitionName Reader -ResourceGroupName rg-lab2`. List: `az role assignment list --resource-group rg-lab2 -o table` (NV).
- Custom role: write `role.json` (Name, IsCustom, Description, Actions, NotActions, `AssignableScopes: ["/subscriptions/<sub-id>"]`), `az role definition create --role-definition ./role.json`; list `az role definition list --custom-role-only true --query '[].{roleName:roleName}'` (RBAC custom-roles-cli). Learn's example "Virtual Machine Operator" includes start and restart but no delete. Assign with the same `az role assignment create`.
- Denied action: `az login` as lab user, try `az vm delete` or `az group delete`. Delay for role changes not stated (NV).
- Break and fix A: assignment fails because caller lacks `Microsoft.Authorization/roleAssignments/write` (exact text NV); fix with Owner, User Access Administrator or RBAC Administrator. B: `RoleDefinitionLimitExceeded` on create, or "There are existing role assignments referencing role (code: RoleDefinitionHasAssignments)" on delete; remove assignments, then delete. C: denied action returns `AuthorizationFailed` (wording NV); add the action to the role's Actions, `az role definition update`. Trap: an additive role elsewhere (Contributor at subscription) cancels the denial.

### Lab 3: Policy, locks, tags, break-fix
Prerequisites: Resource Policy Contributor or Owner; register `az provider register --namespace Microsoft.PolicyInsights`. https://learn.microsoft.com/en-us/azure/governance/policy/assign-policy-azurecli
- Audit assignment (verified): `rgid=$(az group show -g rg-lab3 --query id -o tsv)`; `definition=$(az policy definition list --query "[?displayName=='Audit VMs that do not use managed disks']".name -o tsv)`; `az policy assignment create --name audit-vm-managed-disks --display-name "Audit VM managed disks" --scope $rgid --policy $definition`.
- Deny: same pattern with built-in "Allowed locations" (`az policy definition list --query "[?displayName=='Allowed locations']".name -o tsv`); parameter shape `--params '{"listOfAllowedLocations":{"value":["eastus"]}}'` NV.
- Compliance: `az policy state list --resource <assignment-id> --filter "(isCompliant eq false)"`; wait about 5 minutes.
- Lock (verified): `az lock create --name LockGroup --lock-type CanNotDelete --resource-group rg-lab3` (or ReadOnly); PowerShell `New-AzResourceLock -LockName LockGroup -LockLevel CanNotDelete -ResourceGroupName rg-lab3`; delete `az lock delete --ids <id>`.
- Tag: portal resource or RG > Tags; CLI (NV) `az tag update --resource-id <id> --operations Merge --tags env=lab`.
- Cleanup: `az policy assignment delete --name ... --scope $rgid`, remove lock, delete RG.
- Break and fix (policy): deployment into a disallowed region fails with `RequestDisallowedByPolicy`, "Resource `<name>` was disallowed by policy. Policy identifiers: policyAssignment{name,id}, policyDefinition{name,id}"; portal shows Forbidden (403). https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-policy-requestdisallowedbypolicy . Diagnose `az policy assignment show --name <assignment> --resource-group rg-lab3`, `az policy definition show --name <definition>`. Fix: comply, add a notScope exclusion, or set enforcementMode DoNotEnforce for testing. Trap: policy takes about 5 minutes to apply.
- Break and fix (lock): ReadOnly lock on RG blocks `az vm start` and tag writes; CanNotDelete blocks RG delete. Diagnose `az lock list -g rg-lab3`; fix delete the lock. Trap: a lock left on the lab RG blocks the Lab 0 clean-up.

Confidence: High where a URL is given; NV items Low. Learn MCP search was not available to this Recon run.
