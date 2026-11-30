// Domain 1: Manage Azure identities and governance (ids 1001-1024)
add(1001, D1, "Entra users and groups", "Contoso wants the help desk to create new user accounts in Microsoft Entra ID, but not to assign Entra roles to anyone. Which role gives the least privilege for this?",
  ["User Administrator"],
  ["Guest Inviter", "Privileged Role Administrator", "Authentication Policy Administrator"],
  "User Administrator can create users. Guest Inviter only invites guests, and Privileged Role Administrator assigns Entra roles, which the help desk should not do.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users");
add(1002, D1, "Entra users and groups", "An administrator deletes a user by mistake. For how long does the account stay on the Deleted users page and remain restorable?",
  ["30 days"],
  ["7 days", "14 days", "60 days"],
  "A deleted user stays on Deleted users for 30 days and can be restored in that time. Deleting a user also frees the licences assigned to it.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users");
add(1003, D1, "Entra users and groups", "Contoso needs a dynamic group for its Intune devices. Which two statements about dynamic groups are true?",
  ["A tenant can have at most 15,000 dynamic groups", "A dynamic group holds users or devices, but not both"],
  ["A dynamic group can mix users and devices in one rule", "Dynamic groups need no licence above Entra ID Free", "The rule builder allows only two expressions"],
  "Dynamic groups need Entra ID P1, are limited to 15,000 per tenant, and hold either users or devices. The rule builder allows five expressions.",
  "https://learn.microsoft.com/en-us/entra/identity/users/groups-create-rule");
add(1004, D1, "Entra users and groups", "Contoso assigns a licence to a group that has another group as a member. Which users receive the licence?",
  ["Only the first-level members of the licensed group"],
  ["Every user in the group and in the nested group", "Only the users in the nested group", "No one, because nested groups block the assignment"],
  "Group-based licensing does not support nested groups. Only the direct (first-level) members of the licensed group are processed.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1005, D1, "Entra users and groups", "A user in a licensed group shows the error Usage location isn't allowed. You need to fix the licence assignment. What should you do?",
  ["Set a supported usage location, then run Reprocess"],
  ["Add more licences to the group, then run Reprocess", "Remove the conflicting service plans, then delete the user", "Move the user into a nested group, then run Reprocess"],
  "A missing or unsupported usage location causes this error. Fix the location and then use Reprocess so the licence is applied.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
addo(1006, D1, "Entra users and groups", "You need to move a user from one licensed group to another without the user losing access to the licensed services. Put the steps in the correct order.",
  ["Add the user to the new licensed group", "Remove the user from the old licensed group"],
  ["Delete the user from Entra ID", "Reprocess the old group before any change"],
  [],
  "Adding the user to the new group first keeps the service plans assigned. If you remove the old group first, the user can briefly lose access.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1007, D1, "Tags, groups and cost", "You move a virtual machine to another resource group in the same subscription. What changes?",
  ["Its resource ID changes, but its region stays the same"],
  ["Its region changes to the region of the new group", "Its role assignments move to the new group along with it", "Its tags and policies transfer to the new group as well"],
  "A move changes the resource ID, not the region. Role assignments are orphaned, and tags and policies do not transfer. Both groups are locked for up to 4 hours.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription");
add(1008, D1, "SSPR and external users", "Contoso uses password writeback to sync resets to on-premises AD. Which standalone Microsoft 365 licence supports writeback?",
  ["Microsoft 365 Business Premium"],
  ["Microsoft 365 Business Standard", "Microsoft 365 Business Basic", "Microsoft Entra ID Free"],
  "Hybrid writeback needs Business Premium or Entra ID P1 or P2. Standalone Microsoft 365 Basic and Standard do not support writeback.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing");
add(1009, D1, "Tags, groups and cost", "Contoso creates a new Azure subscription. In which management group does the subscription land by default?",
  ["The tenant root group"],
  ["A group named Default", "No group until you pick one", "The first-level group you created"],
  "New subscriptions land in the root management group, which uses the tenant ID as its ID and cannot be moved or deleted.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1010, D1, "SSPR and external users", "Since September 30, 2025, which two legacy policies can no longer be used to manage authentication methods?",
  ["The legacy MFA policy", "The legacy SSPR policy"],
  ["The Authentication methods policy", "Cross-tenant access settings", "External collaboration settings"],
  "Authentication methods are now managed only in the Authentication methods policy. The legacy MFA and SSPR policies were retired for this purpose.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1011, D1, "SSPR and external users", "You need to control which users in your tenant are allowed to invite B2B guests. Which setting should you configure?",
  ["External collaboration settings"],
  ["Cross-tenant access settings", "Authentication methods policy settings", "SSPR Properties settings"],
  "External collaboration settings control who can invite. Cross-tenant access settings control who can authenticate, and the most restrictive result wins.",
  "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b");
add(1012, D1, "RBAC and custom roles", "A user has the Contributor role on a subscription and the Reader role on one resource group in that subscription. What can the user do in that resource group?",
  ["Everything Contributor allows, because assignments are additive"],
  ["Only read, because the assignment at the closest scope wins", "Only read, because Reader is the more restrictive of the two roles", "Nothing, because the two conflicting roles block each other"],
  "Azure RBAC is additive. Permissions from all assignments are combined, and only a deny assignment can block an action.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
add(1013, D1, "RBAC and custom roles", "Which three items make up an Azure role assignment?",
  ["A security principal", "A role definition", "A scope"],
  ["An Azure Policy definition", "A resource lock and its level", "A management group name"],
  "A role assignment attaches a role definition to a security principal at a scope. Deny assignments, policies and locks are separate features.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
add(1014, D1, "RBAC and custom roles", "You need to define which scopes a custom role can be assigned at. Which statement about AssignableScopes is true?",
  ["Only one management group can be listed in it"],
  ["It can be set to / to cover every scope", "It can use wildcards to match subscriptions", "It can list up to ten management groups at once"],
  "AssignableScopes cannot be / and cannot use wildcards, and only one management group may appear in it.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles");
add(1015, D1, "RBAC and custom roles", "Deleting a custom role fails with the code RoleDefinitionHasAssignments. What should you do first?",
  ["Remove the role assignments that reference the role"],
  ["Raise the custom role limit for the whole tenant", "Remove the role from its AssignableScopes list only", "Rename the role so that its name is unique in the tenant"],
  "A role that still has assignments cannot be deleted. Remove every assignment of the role, then delete the role definition.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles");
addo(1016, D1, "RBAC and custom roles", "You need to create a custom role from a JSON file and give it to a user using the Azure CLI. Put the steps in the correct order.",
  ["Write a role JSON file with Actions and AssignableScopes", "Run az role definition create with the JSON file", "Run az role assignment create for the user"],
  ["Run az role definition delete for the role", "Run az role assignment list for the subscription"],
  [],
  "A custom role must exist as a definition before it can be assigned. The JSON file holds its actions and the scopes where it can be used.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles-cli");
add(1017, D1, "RBAC and custom roles", "Which two roles can create, update and delete custom role definitions at a subscription?",
  ["Owner", "User Access Administrator"],
  ["Contributor", "Virtual Machine Contributor", "Tag Contributor"],
  "Changing role definitions needs Microsoft.Authorization/roleDefinitions/write, which Owner and User Access Administrator include.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles");
add(1018, D1, "Azure Policy and locks", "An assignment of the Allowed locations policy uses the Deny effect. A user deploys a resource in a blocked region. What happens, and what happens to existing resources there?",
  ["The request returns 403; existing resources are marked non-compliant"],
  ["The request returns 403, and existing resources in the region are deleted", "The resource is created, and then it is marked as non-compliant", "The request is queued, and existing resources are moved elsewhere"],
  "Deny blocks the request before it reaches the resource provider. Existing resources are not changed, only reported as non-compliant.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny");
add(1019, D1, "Azure Policy and locks", "A Deny policy is assigned at the subscription. One resource group must be exempt from it. What should you do?",
  ["Add the resource group to notScopes on the assignment"],
  ["Assign an allow policy at the scope of the resource group", "Create a second assignment with the Audit effect", "Set the assignment mode to indexed"],
  "A child scope cannot override a parent deny. Only an exclusion (notScopes) or an exemption can take a scope out of the assignment.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1020, D1, "Azure Policy and locks", "Which two policy effects need a managed identity to work?",
  ["deployIfNotExists, which deploys a missing resource", "modify, which changes properties or tags"],
  ["audit, which only records non-compliance", "deny, which blocks the request with a 403", "auditIfNotExists, which only flags a missing resource"],
  "The deployIfNotExists and modify effects change resources, so the assignment needs a managed identity with the right roles.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure");
add(1021, D1, "Azure Policy and locks", "A ReadOnly lock is set on a resource group. An administrator with Owner access tries to start a virtual machine in it. What happens?",
  ["The start fails, because the lock blocks the start action"],
  ["The start works, because the Owner role overrides every lock", "The start works, because a ReadOnly lock blocks only deletes", "The start works, but only changes to tags are blocked"],
  "Locks override user permissions. Starting a VM is a POST operation on the control plane, so a ReadOnly lock blocks it.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1022, D1, "Azure Policy and locks", "A resource group holds five resources and only one has a CanNotDelete lock. An admin tries to delete the resource group. What happens?",
  ["The delete fails, because one locked child blocks the group"],
  ["Four resources are deleted and only the locked one stays", "The group is deleted, because the lock applies only to a child", "The delete works once the owner of the lock approves it"],
  "A Delete lock on any child blocks deleting the whole resource group, and there is no partial deletion. Remove the lock first.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/delete-resource-group");
add(1023, D1, "Tags, groups and cost", "Contoso tags every resource group with CostCenter. It wants the resources inside to get the tag too. What should you use?",
  ["Azure Policy, because tags are not inherited"],
  ["Nothing, because tags are inherited by default", "A CanNotDelete lock on the resource group", "A custom role that includes the tags action"],
  "Tags are not inherited from a resource group or subscription. Use Azure Policy to apply or require tags on child resources.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1024, D1, "Tags, groups and cost", "You create a budget with an actual-cost alert at 100 percent. What happens when the threshold is reached?",
  ["An alert is sent, and the resources keep running"],
  ["The resources in scope are stopped automatically", "The subscription is disabled until the next period", "Only the most expensive resource is deallocated"],
  "Budgets only alert. They never stop resources, and they are evaluated every 24 hours.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets");
