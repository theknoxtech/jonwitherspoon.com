// Domain 1: Manage Azure identities and governance (ids 1001-1125)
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
// Second batch (ids 1025 onward): facts from recon pack 03
add(1025, D1, "Entra users and groups", "A help desk admin creates a new user in the Entra admin centre and wants to place the user in groups, roles and an administrative unit on the same form. Which limit applies?",
  ["Up to 20 groups or roles, but only one administrative unit"],
  ["Up to 20 administrative units, but only one group or role in total", "Up to 5 groups or roles and up to 5 administrative units", "Any number of groups, roles and administrative units at once"],
  "At creation a user can be added to up to 20 groups or roles, but only to one administrative unit.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users");
add(1026, D1, "Entra users and groups", "Which two statements about administrative units and users are true?",
  ["A new user can be added to only one administrative unit at creation", "External guests cannot be put in administrative units"],
  ["A new user can be added to up to 20 administrative units at creation", "External guests join an administrative unit once they accept the invitation", "Administrative units can only contain security groups of devices"],
  "The create-user form allows one administrative unit, and external guests cannot be placed in administrative units at all.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users");
add(1028, D1, "Entra users and groups", "You need a group that can hold users, devices and service principals so that you can grant access to Azure resources. Which group type fits?",
  ["A security group"],
  ["A Microsoft 365 group, because it holds every kind of object", "A Microsoft 365 group with Dynamic User membership", "A security group, but only with Dynamic Device membership"],
  "Security groups can contain users, devices and service principals. Microsoft 365 groups contain users only.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups");
add(1029, D1, "Entra users and groups", "Which group type holds only users, and can also have external people as members?",
  ["A Microsoft 365 group"],
  ["An assigned security group", "A Dynamic Device security group", "A security group that holds service principals"],
  "Microsoft 365 groups are for users only, and external people can be members. Security groups can also hold devices and service principals.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups");
add(1030, D1, "Entra users and groups", "Which three membership types can a group in Microsoft Entra ID have?",
  ["Assigned", "Dynamic User", "Dynamic Device"],
  ["Dynamic Application", "Inherited from the management group", "Delegated by the tenant owner"],
  "The three membership types are Assigned, Dynamic User and Dynamic Device. The others do not exist.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups");
add(1031, D1, "Entra users and groups", "Contoso nests Group B inside security group A and grants group A access to a storage resource. Who gets the access?",
  ["Only the direct members of group A"],
  ["The members of group A and all members of group B", "Only the members of group B, because it is the child", "The members of group B after a 24-hour sync delay"],
  "With nested security groups, only the parent group's own members get the access. The members of the nested group do not inherit it.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups");
add(1032, D1, "Entra users and groups", "A security group is synced from on-premises Active Directory. A new member must be added. Where do you make the change?",
  ["In on-premises Active Directory, where the group is managed"],
  ["In the Entra admin centre, as the owner of the synced group", "In the Azure portal, by adding a dynamic membership rule", "In Microsoft Graph, using the Groups Administrator role"],
  "Groups synced from on-premises AD are managed on-premises only and cannot be edited in the cloud.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups");
add(1033, D1, "Entra users and groups", "A tenant has only Microsoft Entra ID Free. You want a dynamic group that adds users by department. What must you do first?",
  ["Get Microsoft Entra ID P1 (or Intune for Education)"],
  ["Nothing, because dynamic groups are part of the Free edition", "Assign yourself the Owner role on the subscription", "Buy Microsoft 365 Business Basic for every member"],
  "Dynamic groups need Microsoft Entra ID P1 (or Intune for Education). They are not available in the Free edition.",
  "https://learn.microsoft.com/en-us/entra/identity/users/groups-create-rule");
add(1035, D1, "Group-based licensing", "In the Microsoft 365 admin centre you assign a licence to groups. How many groups can you license at one time?",
  ["Up to 20 groups"],
  ["Only 1 group", "Up to 100 groups", "As many groups as the tenant has"],
  "The Microsoft 365 admin centre allows licences on at most 20 groups at a time.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1036, D1, "Group-based licensing", "A licensed group has 200 users and you choose Reprocess. How does Reprocess work?",
  ["It handles 20 users at a time"],
  ["It handles all 200 users in a single pass", "It handles 5 users at a time, one every minute", "It handles only the users added since the last run"],
  "Reprocess handles 20 users at a time, so a large group takes a while to finish.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1037, D1, "Group-based licensing", "A user with no usage location is added to a licensed group. Which location does Entra use for the user?",
  ["The location of the tenant"],
  ["The location of the user's manager", "The location of the admin who made the change", "The region of the first licensed service"],
  "A user with no usage location inherits the tenant's location.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1038, D1, "Group-based licensing", "Which three problems can cause a licence error for a user in a licensed group?",
  ["Not enough licences", "Conflicting service plans", "An unsupported usage location"],
  ["The group name contains a space", "The group has more than 20 owners", "The group is a dynamic group"],
  "The error types are not enough licences, conflicting service plans, and a usage location problem. The other three are not causes.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1039, D1, "Group-based licensing", "Which three roles can manage group-based licensing?",
  ["Groups Administrator", "License Administrator", "User Administrator"],
  ["Guest Inviter", "Authentication Policy Administrator"],
  "You need at least Groups Administrator, License Administrator or User Administrator to manage group licences.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
addo(1040, D1, "Group-based licensing", "Users in a licensed group show the error Usage location isn't allowed. Put the fix in the correct order.",
  ["Set a supported usage location on each affected user", "Run Reprocess on the licensed group"],
  ["Delete the licensed group and create it again", "Remove the group licence and assign it to each user"],
  [],
  "The location must be fixed first. Reprocess then retries the assignment for the users in the group.",
  "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses");
add(1041, D1, "SSPR and external users", "Contoso has a cloud-only tenant and wants users to change a known password themselves. Which SSPR feature is free?",
  ["Cloud-only password change"],
  ["Cloud-only password reset", "Password writeback to on-premises AD", "Reset with an extra phone-call method"],
  "Cloud-only password change is free. Cloud-only password reset needs a paid licence, and writeback needs Business Premium or P1 or P2.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing");
add(1042, D1, "SSPR and external users", "Which two licences let cloud-only users reset a forgotten password with SSPR?",
  ["Microsoft Entra ID P1", "Microsoft 365 Business Premium"],
  ["Microsoft 365 Business Basic", "Microsoft Entra ID Free", "An Azure subscription Owner role"],
  "Cloud-only reset needs Microsoft 365 Business Standard or Premium, or Entra ID P1 or P2. Basic and Free do not include it.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing");
add(1043, D1, "SSPR and external users", "Contoso wants to pilot SSPR with one group of users only. Which SSPR setting do you use?",
  ["Selected, and then choose the pilot group"],
  ["All, and then exclude every other group", "None, and then ask users to visit aka.ms/ssprsetup", "Selected, and then choose each user in the pilot"],
  "SSPR can be set to None, Selected or All. In the admin centre only one group can be selected.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1044, D1, "SSPR and external users", "In the admin centre, SSPR is set to Selected. How many groups can you select?",
  ["One"],
  ["Five", "Twenty", "As many as you need"],
  "Only one group can be selected for SSPR in the admin centre.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1045, D1, "SSPR and external users", "Which role is the least privileged one that can configure SSPR?",
  ["Authentication Policy Administrator"],
  ["User Administrator", "Privileged Role Administrator, because it covers all roles", "Guest Inviter"],
  "The least-privileged role for configuring SSPR is Authentication Policy Administrator.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1046, D1, "SSPR and external users", "Which statement about administrator accounts and SSPR is true?",
  ["SSPR is always on for admins and they need 2 methods"],
  ["SSPR applies to admins only if their group is Selected", "Admins need only one method, like other users", "Admins are exempt from SSPR and must contact support"],
  "Administrators always have SSPR enabled and must use two methods to reset, whatever the user settings are.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1047, D1, "SSPR and external users", "You finish configuring SSPR. How should you test it?",
  ["Sign in as a non-administrator test user"],
  ["Sign in as a Global Administrator account", "Sign in as any admin that is in the Selected group", "Test only by reading the policy settings"],
  "Admins are always covered by SSPR with stricter rules, so a non-admin test user shows what normal users will see.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1048, D1, "SSPR and external users", "Which address do users open to register their methods for SSPR?",
  ["https://aka.ms/ssprsetup"],
  ["https://aka.ms/sspr", "The Password reset > Properties page", "The Authentication methods policy page"],
  "Users register at aka.ms/ssprsetup. The address aka.ms/sspr is where they reset a forgotten password, once registered.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
addo(1049, D1, "SSPR and external users", "You want to roll out SSPR to a pilot group and prove that it works. Put the steps in the correct order.",
  ["Set SSPR to Selected and choose the pilot group", "Set the number of methods required to reset", "Register a non-admin test user at the registration address", "Reset the test user's password at the reset address"],
  ["Sign in as a Global Administrator to run the test", "Turn on the legacy MFA policy for the pilot group"],
  [],
  "Scope and methods are set first, then a non-admin user registers and resets. The legacy MFA and SSPR policies can no longer manage methods.",
  "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr");
add(1050, D1, "SSPR and external users", "By default, which users in a tenant can invite B2B guests?",
  ["All users, including guests"],
  ["Only users in the Guest Inviter role", "Only users with the Global Administrator role", "Only users with a Microsoft Entra ID P1 licence"],
  "By default all users, even guests, can invite. External collaboration settings change who is allowed.",
  "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b");
add(1051, D1, "SSPR and external users", "How can you tell that a user object is a B2B guest?",
  ["The user type is guest and the UPN contains #EXT#"],
  ["The user type is member and the UPN ends in onmicrosoft.com", "The user is stored in a separate directory from members", "The user has no sign-in name in the directory at all"],
  "A B2B guest is a user object with user type guest and #EXT# in its user principal name.",
  "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b");
add(1052, D1, "SSPR and external users", "Where in the Entra admin centre do you invite a partner employee as a B2B guest?",
  ["Users > New user > Invite external user"],
  ["Users > New user > Create new user", "Groups > New group > Microsoft 365", "Enterprise applications > New application"],
  "The portal path is Users > New user > Invite external user. Create new user makes an internal account instead.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users");
add(1053, D1, "SSPR and external users", "A guest's invitation shows PendingAcceptance and the partner lost the email. What can you do?",
  ["Resend the invitation"],
  ["Add the guest to an administrative unit", "Convert the guest to a member account first", "Reset the guest's password with SSPR"],
  "A PendingAcceptance invitation can be resent. Guests cannot be added to administrative units.",
  "https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users");
add(1054, D1, "SSPR and external users", "A partner invitee has no Entra or Microsoft account. Which sign-in method is on by default for new tenants?",
  ["Email one-time passcode"],
  ["SMS-based sign-in only", "Certificate-based authentication", "A Temporary Access Pass from the host"],
  "Email one-time passcode is on by default for new tenants, so guests without another identity can sign in.",
  "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b");
add(1055, D1, "SSPR and external users", "External collaboration settings allow everyone to invite, but cross-tenant access settings block the partner's tenant from signing in. What is the result?",
  ["The guest cannot sign in, because the most restrictive setting wins"],
  ["The guest signs in, because the invitation setting overrides the block", "The guest signs in only on the first attempt", "The invitation fails to be sent at all"],
  "External collaboration settings control who can invite and cross-tenant settings control who can authenticate. The most restrictive result wins.",
  "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b");
addo(1057, D1, "RBAC and custom roles", "Put the Azure RBAC scope levels in order, from the broadest to the narrowest.",
  ["Management group", "Subscription", "Resource group", "Resource"],
  ["Entra administrative unit", "Availability zone"],
  [],
  "Scopes are management group, subscription, resource group and resource. A role assigned at a broader scope is inherited downward.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
add(1058, D1, "RBAC and custom roles", "A user is assigned the Reader role at a management group. What does the user get below that group?",
  ["Reader on every subscription, group and resource beneath it"],
  ["Reader access on the management group only, with nothing below it", "Reader access on the subscriptions only, not on their resources", "Nothing until each subscription is assigned the role again"],
  "Role assignments are inherited downward from the scope where they are made.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
add(1059, D1, "RBAC and custom roles", "A user holds the Owner role on a resource group, and a deny assignment blocks the delete action for that user. What happens when the user deletes a resource?",
  ["The delete is blocked, because deny assignments are checked first"],
  ["The delete works, because Owner is the more permissive role", "The delete works, because the assignment at the narrower scope wins", "The delete works only after the next sign in of the user"],
  "A deny assignment blocks the action before role assignments allow anything.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
add(1060, D1, "RBAC and custom roles", "A user is a member of a security group, and the group has the Contributor role on a resource group. What access does the user have?",
  ["Contributor, because assignments pass through groups"],
  ["None, because a role must be assigned to each user directly", "Reader only, because group members get a reduced role", "Contributor only for resources the user created"],
  "Role assignments made to a group apply to its members, so access follows group membership.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
add(1062, D1, "RBAC and custom roles", "Which two statements about Azure role assignment limits are true?",
  ["A subscription allows 5,000 role assignments", "A management group allows 500 role assignments"],
  ["Assignments made at a management group count toward each subscription's limit", "The 5,000 limit per subscription can be raised by contacting support", "A subscription allows 50 role assignments per resource group"],
  "The limits are 5,000 per subscription (fixed) and 500 per management group. Management-group assignments are not counted against the subscription.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshoot-limits");
add(1063, D1, "RBAC and custom roles", "A role assignment fails because the subscription has reached its limit. Which error code do you see?",
  ["RoleAssignmentLimitExceeded"],
  ["RoleDefinitionLimitExceeded", "RoleDefinitionHasAssignments", "RoleAssignmentExists"],
  "RoleAssignmentLimitExceeded means too many role assignments. RoleDefinitionLimitExceeded is the custom role limit.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshoot-limits");
add(1064, D1, "RBAC and custom roles", "Which permission does a user need to create a role assignment?",
  ["Microsoft.Authorization/roleAssignments/write"],
  ["Microsoft.Authorization/roleDefinitions/write", "Microsoft.Authorization/policyAssignments/write", "Microsoft.Resources/tags/write"],
  "Assigning roles needs roleAssignments/write. roleDefinitions/write is for changing role definitions.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-cli");
add(1065, D1, "RBAC and custom roles", "Which built-in role includes the permission to assign roles?",
  ["Role Based Access Control Administrator"],
  ["Tag Contributor", "Resource Policy Contributor, for policy only", "Reader and Data Access"],
  "Role Based Access Control Administrator includes roleAssignments/write, so its holder can assign roles.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-cli");
add(1066, D1, "RBAC and custom roles", "A script assigns roles by role name, and it broke after Microsoft renamed a built-in role. What should the script use instead?",
  ["The role definition ID (a GUID)"],
  ["The role name in lower case", "The role name with the subscription prefix", "The display name of the security principal"],
  "Role names can change, but the role GUID stays the same, so scripts should use the GUID.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-cli");
add(1067, D1, "RBAC and custom roles", "Which command returns the object ID of a user, for use in a role assignment?",
  ["az ad user show --id user@contoso.com --query id -o tsv"],
  ["az account show --query id -o tsv", "az role assignment list --assignee user@contoso.com", "az ad group show --group user@contoso.com --query id -o tsv"],
  "az ad user show with --query id returns the user's object ID. az account show returns the subscription ID.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-cli");
add(1068, D1, "RBAC and custom roles", "A user has the Contributor role on a subscription. Which Azure Policy task can the user do?",
  ["Trigger a remediation task"],
  ["Create a policy definition", "Create a policy assignment", "Give a policy identity the roles it needs"],
  "Contributor can apply tags and trigger remediation, but cannot create or update policy definitions or assignments.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1069, D1, "RBAC and custom roles", "A deployIfNotExists policy has a managed identity that needs roles. Which user can give the identity those roles?",
  ["A user with User Access Administrator"],
  ["A user with Contributor on the subscription", "A user with Reader", "A user with Tag Contributor"],
  "Handing roles to the identity of a deployIfNotExists or modify policy needs User Access Administrator (or similar).",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1070, D1, "RBAC and custom roles", "How many custom roles can a tenant hold?",
  ["5,000"],
  ["500", "2,000", "10,000"],
  "A tenant can have 5,000 custom roles. The figure 2,000 is the maximum number of AssignableScopes in one role.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles");
add(1072, D1, "RBAC and custom roles", "Which property of a custom role must be unique in the tenant?",
  ["Its name"],
  ["Its description", "Its list of actions", "Its assignable scopes"],
  "The role name must be unique within the tenant.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles");
add(1073, D1, "RBAC and custom roles", "You write a custom role with DataActions and want to assign it at a management group. What happens?",
  ["It is not allowed, because roles with DataActions cannot be assigned there"],
  ["It works if the management group is the only entry in its AssignableScopes list", "It works only for the tenant root management group", "It works only if the role also lists a subscription"],
  "A custom role with DataActions cannot be assigned at management group scope.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles");
add(1074, D1, "RBAC and custom roles", "Creating a custom role fails with RoleDefinitionLimitExceeded. What does this mean?",
  ["The tenant reached its custom role limit"],
  ["The role still has role assignments that reference it", "The caller lacks roleAssignments/write", "AssignableScopes contains a wildcard"],
  "RoleDefinitionLimitExceeded means the custom role limit was reached. RoleDefinitionHasAssignments is the error for deleting a role that is assigned.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshoot-limits");
add(1075, D1, "RBAC and custom roles", "Which command lists only the custom roles in a subscription?",
  ["az role definition list --custom-role-only true"],
  ["az role assignment list --custom-role-only true --all", "az role definition create --custom-role-only true", "az role definition list --role-type builtin"],
  "az role definition list with --custom-role-only true shows custom roles only.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles-cli");
add(1076, D1, "RBAC and custom roles", "You gave a user a custom role that cannot delete virtual machines, but the user can still delete them. What is the most likely reason?",
  ["Another assignment, such as Contributor at the subscription, allows it"],
  ["The custom role takes up to 24 hours to apply", "Custom roles are evaluated after the built-in roles and are then ignored", "The user must sign out of the Azure CLI first"],
  "RBAC is additive, so a broader role elsewhere adds permissions that the custom role does not remove.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview");
addo(1077, D1, "RBAC and custom roles", "You must give a lab user read access on one resource group, using the Azure CLI. Put the steps in the correct order.",
  ["Get the object ID of the user", "Run az role assignment create with the Reader role and the resource group scope", "List the assignments of the resource group to confirm"],
  ["Run az role definition delete for Reader", "Create a new custom role named Reader"],
  [],
  "You need the principal and the scope before the assignment, and the list confirms it afterwards. Built-in roles already exist.",
  "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-cli");
add(1078, D1, "Azure Policy and locks", "In templates and the API, what is an Azure Policy initiative definition called?",
  ["A policySet"],
  ["A policyRule", "A policyBundle", "A policyCollection"],
  "An initiative is a policySet, a group of policy definitions assigned together. The policyRule is the logic inside a single definition.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1079, D1, "Azure Policy and locks", "How many scopes can one Azure Policy assignment exclude with notScopes?",
  ["Up to 400"],
  ["Up to 10", "Up to 50", "Up to 1,000"],
  "An assignment can exclude up to 400 sub-scopes with notScopes.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1080, D1, "Azure Policy and locks", "Which three Azure Policy limits apply per scope?",
  ["500 policy definitions", "200 initiative definitions", "200 policy assignments"],
  ["1,000 policy assignments per scope", "50 initiative definitions"],
  "The limits per scope are 500 policy definitions, 200 initiative definitions and 200 assignments.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1081, D1, "Azure Policy and locks", "How many policy definitions can a single initiative contain?",
  ["1,000"],
  ["10,000", "200", "500"],
  "One initiative can hold up to 1,000 policies. The 200 limit is for initiative definitions per scope.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/overview");
add(1082, D1, "Azure Policy and locks", "You want to test a Deny assignment without blocking anyone, and without deny entries in the Activity log. Which setting do you use?",
  ["enforcementMode set to DoNotEnforce"],
  ["enforcementMode set to Default", "The effect changed to deployIfNotExists", "Mode set to indexed"],
  "With DoNotEnforce the policy is evaluated for compliance but does not block, and no deny entries go to the Activity log.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure");
add(1083, D1, "Azure Policy and locks", "Which three statements about when Azure Policy evaluates resources are true?",
  ["A new assignment applies in about 5 minutes", "New or updated resources are evaluated in about 15 minutes", "A full compliance scan runs every 24 hours"],
  ["A new assignment applies only after 24 hours", "Every resource is evaluated again each hour, whatever changed"],
  "Evaluation takes about 5 minutes after a new assignment, about 15 minutes for new or updated resources, and a full scan runs every 24 hours.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/troubleshoot/general");
add(1085, D1, "Azure Policy and locks", "A custom policy checks tags and locations. Which mode should its definition use?",
  ["Indexed"],
  ["All", "Tagged", "Inherited"],
  "Use mode indexed for policies that check tags or location, so that only resource types that support them are evaluated.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/troubleshoot/general");
add(1086, D1, "Azure Policy and locks", "Which built-in role lets a user create policy assignments, without being Owner?",
  ["Resource Policy Contributor"],
  ["Contributor on the subscription", "Tag Contributor", "Reader"],
  "Resource Policy Contributor (or Owner) can create policy assignments. Contributor cannot create policy definitions or assignments.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/assign-policy-azurecli");
add(1088, D1, "Azure Policy and locks", "A deployment fails with RequestDisallowedByPolicy. Which two actions fix it?",
  ["Change the deployment so that it complies with the policy", "Add a notScopes exclusion on the assignment"],
  ["Add a CanNotDelete lock on the resource group", "Assign the Owner role to the person who deploys", "Raise the role assignment limit for the whole subscription"],
  "The error means that a policy denied the resource. You can comply, or exclude the scope (or use DoNotEnforce while testing).",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-policy-requestdisallowedbypolicy");
add(1089, D1, "Azure Policy and locks", "Which command lists the non-compliant resources for a policy assignment?",
  ["az policy state list --resource <assignment-id> --filter \"(isCompliant eq false)\""],
  ["az policy definition show --name <assignment>", "az policy assignment show --name <assignment> --resource-group rg-lab3 --filter compliant", "az lock list --resource-group rg-lab3"],
  "az policy state list with a filter on isCompliant eq false returns the non-compliant states for the assignment.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/assign-policy-azurecli");
add(1091, D1, "Azure Policy and locks", "A CanNotDelete lock is on a storage account. An admin adds a tag to the account. What happens?",
  ["It works, because CanNotDelete still allows read and modify"],
  ["It fails, because CanNotDelete acts like the Reader role", "It fails, because any kind of lock blocks all control plane writes", "It works only if the admin removes the lock first"],
  "CanNotDelete allows reading and changing the resource but blocks deleting it. ReadOnly acts like the Reader role.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1092, D1, "Azure Policy and locks", "A resource group has a Delete lock and a virtual machine in it has a ReadOnly lock. What applies to the virtual machine?",
  ["The most restrictive lock, which is ReadOnly"],
  ["Only the lock on the resource group, because it is the parent", "Only the lock on the virtual machine, because the parent is ignored", "Neither lock, because they cancel each other"],
  "Locks are inherited downward and the most restrictive lock applies.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1093, D1, "Azure Policy and locks", "A ReadOnly lock is on a storage account. An application keeps reading and writing blob data. What happens to the data operations?",
  ["They keep working, because locks apply only to the control plane"],
  ["They fail, because ReadOnly blocks every write", "They fail, because locks also cover data plane operations as well", "They work for reads, but writes need the Owner role"],
  "Locks apply to the management (control) plane only. Data plane operations are not blocked.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1094, D1, "Azure Policy and locks", "A ReadOnly lock is on a storage account and a user cannot list its access keys. Why?",
  ["Listing keys is a POST call, which the lock blocks"],
  ["The lock hides all keys until the lock is removed by Owner", "Listing keys needs the Reader role at the account", "The keys expire while a lock is in place"],
  "A ReadOnly lock blocks operations sent as POST, such as listing storage account keys.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1095, D1, "Azure Policy and locks", "Which three operations does a ReadOnly lock on a resource group block?",
  ["Starting a virtual machine", "Scaling an App Service plan", "Moving resources in or out"],
  ["Reading the properties of a resource", "Listing the resources in the group"],
  "A ReadOnly lock blocks VM start and restart, App Service plan scaling and moves. Reads still work.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1096, D1, "Azure Policy and locks", "Which permission is needed to create or delete a resource lock?",
  ["Microsoft.Authorization/locks/*"],
  ["Microsoft.Resources/locks/write", "Microsoft.Authorization/roleAssignments/write", "Microsoft.Authorization/policyAssignments/*"],
  "Locks need Microsoft.Authorization/locks/*, which Owner and User Access Administrator have.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1097, D1, "Azure Policy and locks", "Can you add a resource lock to a management group?",
  ["No, locks cannot be added to management groups"],
  ["Yes, but only a CanNotDelete lock", "Yes, but only a ReadOnly lock", "Yes, after you elevate as Global Administrator"],
  "Locks apply to subscriptions, resource groups and resources, but not to management groups.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1099, D1, "Azure Policy and locks", "A subscription holds resources with CanNotDelete locks. The owner cancels the subscription. What happens?",
  ["The cancellation is not blocked by the locks"],
  ["It fails until every lock is removed first", "It fails until the locks are changed to ReadOnly", "It waits until support removes the locks"],
  "A lock does not block cancelling the subscription.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
add(1100, D1, "Azure Policy and locks", "Which command adds a CanNotDelete lock to a resource group?",
  ["az lock create --name LockGroup --lock-type CanNotDelete --resource-group rg-lab3"],
  ["az lock create --name LockGroup --lock-type Delete --resource-group rg-lab3 --subscription Prod", "az group lock add --type CanNotDelete --name rg-lab3", "az policy assignment create --name LockGroup --scope rg-lab3"],
  "az lock create takes --lock-type CanNotDelete or ReadOnly. Delete is only the portal's label.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources");
addo(1101, D1, "Azure Policy and locks", "A resource group cannot be deleted because a lock is in place. Put the steps in the correct order.",
  ["List the locks with az lock list", "Delete each lock with az lock delete --ids", "Delete the resource group"],
  ["Move the locked resource to another group", "Delete the policy assignments of the group"],
  [],
  "Find the locks, remove them, and then delete the group. A lock on any child blocks the whole delete.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/delete-resource-group");
add(1102, D1, "Tags, groups and cost", "How many tag name and value pairs can a resource have?",
  ["50"],
  ["15", "25", "100"],
  "A resource, resource group or subscription can have up to 50 tag pairs.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1103, D1, "Tags, groups and cost", "Which statement about tag name and value length is true for most resource types?",
  ["A name can be 512 characters and a value 256 characters"],
  ["A name can be 256 characters and a value 512 characters", "Both a name and a value can be 128 characters", "Both a name and a value can be 1,024 characters"],
  "Tag names can be up to 512 characters and values up to 256. For storage accounts the name limit is 128.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1105, D1, "Tags, groups and cost", "Which of these cannot have tags?",
  ["A management group"],
  ["A resource group in a subscription", "A subscription", "A virtual machine"],
  "Tags go on resources, resource groups and subscriptions. They cannot be put on management groups.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1106, D1, "Tags, groups and cost", "Which statement about case in Azure tags is true?",
  ["Tag names are not case-sensitive, but tag values are"],
  ["Tag names are case-sensitive, but tag values are not", "Both tag names and values are case-sensitive", "Neither tag names nor values are case-sensitive"],
  "CostCenter and costcenter are the same tag name, but the values Prod and prod differ.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1107, D1, "Tags, groups and cost", "A user must tag resources without getting any other access to them. Which role gives the least privilege?",
  ["Tag Contributor"],
  ["Contributor", "Reader", "Resource Policy Contributor"],
  "Tag Contributor can write Microsoft.Resources/tags without access to the resource itself. Contributor also works but is far broader.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1108, D1, "Tags, groups and cost", "A team wants to store a database password in a tag so that scripts can find it. Why is this a bad idea?",
  ["Tags are stored as plain text, visible to readers"],
  ["Tag values are limited to 50 characters", "Tags are deleted when the resource restarts", "Tags can be read only by users who hold the Owner role"],
  "Tags are stored as plain text, so they must not hold secrets.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources");
add(1109, D1, "Management groups and subscriptions", "Which two statements about management group limits are true?",
  ["A directory can hold up to 10,000 management groups", "A hierarchy can be 6 levels deep, not counting the root or subscription level"],
  ["A directory can hold up to 500 management groups", "A hierarchy can be 3 levels deep, including the root level and the subscription level", "A hierarchy has no limit on its depth"],
  "A directory supports up to 10,000 management groups and a depth of 6 levels, not counting the root group or the subscription level.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1110, D1, "Management groups and subscriptions", "Which statement about the root management group is true?",
  ["Its ID is the tenant ID, and it cannot be moved or deleted"],
  ["Its ID is chosen when the first subscription is created", "It can be deleted once it has no subscriptions", "It can be moved below any other management group in the tenant"],
  "The root group is called Tenant root group, uses the tenant ID as its ID, and cannot be moved or deleted.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1111, D1, "Management groups and subscriptions", "Who can elevate access to manage the tenant root management group?",
  ["A Global Administrator"],
  ["Any subscription Owner", "A User Access Administrator on one subscription", "A Privileged Role Administrator"],
  "Only a Global Administrator can elevate access to get permissions on the root management group.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1112, D1, "Management groups and subscriptions", "Which permission do you need on both the old and the new parent management group to move a subscription between them?",
  ["Microsoft.Management/managementGroups/write"],
  ["Microsoft.Management/managementGroups/delete", "Microsoft.Authorization/policyAssignments/write", "Microsoft.Resources/subscriptions/delete"],
  "A move needs managementGroups/write on the old and new parents, and role assignment write on the subscription being moved.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1113, D1, "Management groups and subscriptions", "You moved a subscription to another management group, but the portal still shows it under the old one. What is the likely reason?",
  ["The portal can lag by up to 30 minutes"],
  ["The change needs a 24-hour policy scan", "The old parent keeps the subscription for 4 hours", "A ReadOnly lock holds the subscription in place"],
  "The portal can take up to 30 minutes to show a move.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1115, D1, "Management groups and subscriptions", "Contoso wants to add a subscription that trusts a different Entra tenant to its management group. What happens?",
  ["It is not allowed, because all subscriptions in a group must trust the same tenant"],
  ["It works if the subscription Owner is also a Global Administrator in both of the tenants", "It works but the budget alerts are turned off", "It works after the subscription is tagged with the tenant ID"],
  "All subscriptions in a management group must trust the same Microsoft Entra tenant.",
  "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview");
add(1116, D1, "Tags, groups and cost", "Which three scopes can a budget be created at?",
  ["Management group", "Subscription", "Resource group"],
  ["Azure region", "Entra administrative unit"],
  "Budgets can use management group, subscription and resource group scopes, plus billing scopes.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets");
add(1117, D1, "Tags, groups and cost", "Which budget alert limits are true?",
  ["1 to 5 thresholds and up to 5 email recipients"],
  ["Exactly 1 threshold and up to 25 email recipients", "Up to 10 thresholds and exactly 1 email recipient", "Up to 20 thresholds and up to 100 email recipients"],
  "A budget alert set has 1 to 5 thresholds and up to 5 emails. Thresholds range from 0.01 percent to 1000 percent.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets");
add(1118, D1, "Tags, groups and cost", "You want to be warned before a budget is actually exceeded. Which alert type fits?",
  ["A forecast alert"],
  ["An actual cost alert at 100 percent", "A tag policy with the modify effect", "A CanNotDelete lock on the subscription"],
  "Budgets can alert on actual or forecast cost. A forecast alert warns before the spend reaches the limit.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets");
add(1119, D1, "Tags, groups and cost", "A budget of 100 dollars has a 90 percent alert. Spend passes 90 dollars in the first hour of a lab, but no alert arrives. Why?",
  ["Budgets are evaluated every 24 hours and cost data can lag by 8 to 24 hours"],
  ["The alert is sent only when the resource group is deleted at the end of the lab", "Alerts are sent only for forecast thresholds", "Budgets must be linked to a lock to send alerts"],
  "Cost data arrives in 8 to 24 hours and budgets are evaluated every 24 hours, so a short lab may never trigger an alert.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets");
add(1120, D1, "Tags, groups and cost", "Which statement about budget permissions is true?",
  ["Owner can create, change and delete budgets; Contributor manages its own"],
  ["Only Owner can see a budget at all, and Contributor cannot see any of them", "Reader can create and delete any budget", "Only Global Administrator can create budgets"],
  "Owner can create, modify and delete budgets. Contributor and Cost Management Contributor manage their own.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets");
add(1122, D1, "Tags, groups and cost", "You finish a lab built in one resource group, and want to stop all charges from it. What is the most reliable action?",
  ["Delete the resource group"],
  ["Lower the budget amount to zero", "Turn on VM auto-shutdown only", "Add a CanNotDelete lock to the group"],
  "Deleting the resource group removes every resource inside it. A budget only alerts, and auto-shutdown does not delete anything.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/delete-resource-group");
add(1123, D1, "Tags, groups and cost", "Which two permissions are needed to move resources from one resource group to another?",
  ["moveResources/action on the source group", "resourceGroups/write on the destination group"],
  ["resourceGroups/delete on the destination group", "roleAssignments/write on each resource", "locks/write on the source group"],
  "The move needs the moveResources/action permission on the source and resourceGroups/write on the destination.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription");
add(1124, D1, "Tags, groups and cost", "During a move, what happens to the resources and to the two resource groups?",
  ["The resources keep running, and both groups are locked for up to 4 hours"],
  ["The resources stop, and both groups are locked for up to 4 hours in total", "The resources keep running, and no lock is placed anywhere", "The resources stop, and only the source group is locked"],
  "A move locks both groups for up to 4 hours, but the resources keep running.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription");
add(1125, D1, "Tags, groups and cost", "Which two statements about moving resources between subscriptions are true?",
  ["The subscriptions must be in the same tenant", "A resource group cannot itself be moved to another subscription"],
  ["A single move can carry up to 8,000 resources", "A ReadOnly lock on the source does not block the move", "The move works across tenants if the user is Global Administrator"],
  "A subscription move stays in one tenant, and moves are limited to 800 resources. A resource group cannot move, and a ReadOnly lock blocks the move.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription");
add(1126, D1, "Tags, groups and cost", "Which two statements about resource group limits are true?",
  ["A resource group can hold up to 800 resources of one type, and a few types can exceed that", "A subscription can hold up to 980 resource groups"],
  ["A resource group can hold at most 800 resources in total, whatever their types, and no type can exceed it", "A subscription can hold up to 100 resource groups unless support raises the limit", "A resource group can hold up to 50 resources of one type"],
  "The limit is 800 resources of one resource type in a resource group, not 800 in total, and some types are exempt. A subscription can hold up to 980 resource groups.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
add(1127, D1, "Tags, groups and cost", "Which two statements about locks and deployment history are true?",
  ["Up to 20 management locks can be set on one scope", "Deployment history is trimmed automatically above 700 entries, and the resources stay"],
  ["Up to 200 management locks can be set on one scope, and each lock covers its child scopes too", "Deployment history is never trimmed, so it has to be cleared by hand before it reaches 800 entries", "Deleting a deployment history entry also deletes the resources it created"],
  "A scope can hold up to 20 management locks. Resource Manager deletes older deployments from the history when it passes 700, down to 600, and deleting an entry never touches the resources. A scope that is already at 800 fails its next deployment.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history-deletions");
add(1128, D1, "Tags, groups and cost", "A subscription is on a Microsoft Customer Agreement. Contoso turns on tag inheritance in Cost Management so that resource group tags appear in cost reports. What happens to the tags on the resources themselves?",
  ["Nothing, as the tags are added to the cost data only"],
  ["The tags are copied onto each resource and stay after the setting is turned off", "The tags are copied onto each resource, but only for resources created after the setting", "The tags are copied onto the resources and can then be used in Azure Policy conditions"],
  "Tag inheritance in Cost Management applies subscription and resource group tags to the usage records of child resources. The resources keep their own tags, and Azure Policy cannot see the inherited ones. To put tags on the resources, use Azure Policy. The setting needs an Enterprise Agreement, Microsoft Customer Agreement or Partner Agreement billing account, and takes 8 to 24 hours to show.",
  "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/enable-tag-inheritance");
add(1129, D1, "Tags, groups and cost", "Which two statements about Azure resource names are true?",
  ["Most names cannot be changed after creation", "A web app name must be unique across Azure, as it is part of its default DNS name"],
  ["A virtual network name must be unique across all of Azure, because it forms part of a public DNS name", "A subnet name must be unique within the resource group, not just within its virtual network", "Most names can be changed after creation, so put the environment and region in the name"],
  "Most Azure resource names are fixed at creation, so use tags for details that change. A name must be unique within its scope: global for resources with a public DNS name (web apps, storage accounts), the resource group for resources such as virtual networks, and the parent resource for children such as subnets.",
  "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/resource-naming");
add(1130, D1, "Azure Policy and locks", "An initiative scope has 20 applicable resources: 10 Compliant, 4 Exempt, 2 Unknown, 3 Non-compliant and 1 Conflicting. What is the compliance percentage?",
  ["80%, as Exempt and Unknown resources count as compliant"],
  ["50%, as only the Compliant resources count as compliant in the rollup", "70%, as Unknown resources count in the total but not in the numerator", "85%, as the Conflicting resource also counts as compliant here"],
  "The percentage is Compliant, Exempt and Unknown resources divided by the total, which includes Compliant, Non-compliant, Unknown, Exempt, Conflicting and Error. Here that is (10 + 4 + 2) / 20 = 80%. Conflicting and Error resources stay in the total but not in the numerator.",
  "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/compliance-states");
