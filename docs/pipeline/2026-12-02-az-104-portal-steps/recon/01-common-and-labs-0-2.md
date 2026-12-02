# Recon batch A: common tasks and labs 0 to 2

Fetched 2026-12-02. Untrusted content: none reported. Status words: CONFIRMED, PARTLY, UNCONFIRMED (never guess; use "check the current portal").

## Flags
- C3: Learn says new VNets and portal subnets default to PRIVATE (no default outbound access). The CLI flag `--default-outbound true` turns outbound ON; the portal setting is "Default outbound access" (Disabled = private). Exact checkbox label ("Private Subnet", preview) and the value that enables outbound are NOT confirmed. Existing VMs need stop/deallocate after a change. Learn's recommended explicit outbound is a NAT gateway.
- C6: Run Command needs outbound 443, so it depends on C3.
- Unconfirmed: "Enable private subnet (no default outbound access)" label, NIC NSG "None" option, Entra group "Reprocess" button, Virtual Machine Operator example, exact error texts, SSPR trial note.
- Wording: Entra is "Entra ID > Users" in the Entra admin center. Legacy SSPR/MFA authentication-methods policies were deprecated 2025-09-30, so pages may look different.

## C1 Check subscription (PARTLY)
Search "Subscriptions" > Subscriptions. Confirm the name and Subscription ID (select the name for Essentials). Missing: Settings icon > Directories + subscriptions. Learn: azure/azure-portal/get-subscription-tenant-id. The "Subscription equals all" filter is not named.

## C2 Resource group (CONFIRMED)
Resource groups > Create. Subscription, Resource group name, Region East US 2. Review + create > Create. Notification offers Go to resource group. Learn: azure/azure-resource-manager/management/manage-resource-groups-portal.

## C3 VNet and subnet outbound (PARTLY)
Virtual networks > + Create. Basics: resource group, Name, Region East US 2. Next twice to IP Addresses; edit the default subnet (name, starting address, subnet size); set VNet address space. Review + create > Create. Later: VNet > Subnets > select subnet > Default outbound access > Save. Expected: vnet and subnet ranges shown. Learn: azure/virtual-network/ip-services/default-outbound-access, virtual-network-manage-subnet, tutorial-connect-virtual-networks.

## C4 Linux VM (PARTLY)
Virtual machines > Create > Azure virtual machine. Basics: resource group, name, Region East US 2, Availability "No infrastructure redundancy required", Security type Standard, image Ubuntu Server 22.04 LTS - Gen2, size Standard_B2s (pick not named on Learn). Authentication type SSH public key, username azureuser, SSH public key source Generate new key pair + Key pair name. Inbound port rules > Public inbound ports: None (the Learn quickstart opens 22 and 80; do not copy that). Networking: virtual network, subnet, Public IP = None. NIC network security group: Learn's tutorial uses Advanced and a new NSG, no "None" option shown (UNCONFIRMED). Review + create > Create; Download private key and create resource (.pem). Learn: virtual-machines/linux/quick-create-portal.

## C5 Auto-shutdown (CONFIRMED)
VM > Operations > Auto-shutdown. Toggle On, set time, Time zone (default UTC), optional Send notification before shutdown (email or webhook URL). Save. Learn: virtual-machines/auto-shutdown-vm.

## C6 Run Command (CONFIRMED)
VM > Operations > Run command > RunShellScript > type script > Run. Output limited to last 4,096 bytes, takes at least about 20 s. Needs outbound 443 (see C3) and Microsoft.Compute/virtualMachines/runCommands/write (Virtual Machine Contributor or higher; Reader cannot). Learn: virtual-machines/linux/run-command.

## C7 Delete group, remove lock (CONFIRMED)
Resource group > Locks > select lock > Delete (subscription-level blade is "Resource locks"). Resource group > Delete resource group > type the name in "Enter resource group name to confirm deletion" > Delete. A Delete lock on any resource blocks deleting the group. Locks need Owner or User Access Administrator. Learn: lock-resources, manage-resource-groups-portal.

## L0a Budget (PARTLY)
Subscriptions > subscription > Budgets > Add. "Create budget" page: scope, name, Reset period Monthly, expiration date, amount. Next to alert page: Type Actual, % of budget 90, recipient emails. Up to 5 thresholds and 5 emails. Emails come from the Azure no-reply sender (add it to safe senders). New subscriptions can need up to 48 h. Owner can create budgets. Learn names no "Set alerts" page and no start-date field. Learn: cost-management-billing/costs/tutorial-acm-create-budgets.

## L0b vCPU quota (PARTLY)
Subscription > Usage + quotas, or search Quotas > My quotas > Compute. Look at Total Regional vCPUs and "Standard B Family vCPUs" (exact "Standard BS Family" label and East US 2 filter not confirmed). Quota counts deallocated cores too. Learn: virtual-machines/quotas, quotas/view-quotas.

## L1a Users and guest (PARTLY)
Entra admin center > Entra ID > Users > New user > Create new user. Basics: User principal name + domain, Display name, Auto-generate password (default checked), Account enabled. Properties tab > Settings holds the global location (Learn does not use the label "Usage location" here). Review + create > Create. Guest: New user > Invite external user; Email, Display name, optional invite message; status PendingAcceptance / Resend invitation. Roles: User Administrator, Guest Inviter. Learn: entra/fundamentals/how-to-create-delete-users.

## L1b Groups (CONFIRMED)
Entra ID > Groups > All groups > New group. Group type Security, Group name, Membership type Assigned, Owners and Members > Select > Create. Later: group > Members or Owners > + Add > Select. Dynamic: pick a dynamic user membership type, Add dynamic query (rule builder up to 5 expressions or text box), Save > Create. Dynamic needs Entra ID P1. Learn: entra/fundamentals/how-to-manage-groups, entra/identity/users/groups-create-rule.

## L1c SSPR (CONFIRMED steps; trial note UNCONFIRMED)
Entra ID > Password reset > Properties: Self service password reset enabled = Selected, choose group, Save. Authentication methods: Number of methods required to reset = 2, choose methods, Save. Registration: Require users to register when signing in = Yes, reconfirm 180 days. Notifications: both toggles Yes. Needs Authentication Policy Administrator. Only ONE group can be selected. Cloud-user reset needs Entra ID P1/P2 or M365 Business Standard/Premium; Free tier gets password change only. Learn: entra/identity/authentication/tutorial-enable-sspr, concept-sspr-licensing.

## L1d Usage location and reprocess (PARTLY)
Usage location: set on the user (see L1a). No usage location = tenant location inherited. Reprocess confirmed path: Microsoft 365 admin center > Billing > Licenses > product > Errors & Issues > group or user > Reprocess (up to 20 users at a time). Entra admin center Billing > Licenses > Overview shows groups with licensing errors. The per-group "Group > Licenses > Reprocess" click path is UNCONFIRMED. Learn: microsoft-365/admin/manage/manage-group-licenses.

## L1e Test as non-admin (CONFIRMED)
InPrivate window > https://aka.ms/ssprsetup, sign in, register methods, Looks good. New InPrivate window > https://aka.ms/sspr, user name + CAPTCHA, Next, verify. Expect a password-reset email. Use a non-admin (admins are forced to 2 methods). "Forgot my password" link not named on Learn. Learn: tutorial-enable-sspr.

## L2a Reader at resource group (CONFIRMED)
Resource group > Access control (IAM) (Role assignments tab lists existing). Add > Add role assignment. Role tab: Job function roles > Reader > Next. Members tab: User, group, or service principal > Select members > pick user > Select > Next. Review + assign. User appears in Role assignments. P2 tenants may see an Assignment type tab: Active, Permanent. Learn: role-based-access-control/role-assignments-portal.

## L2b Custom role (CONFIRMED flow; VM example UNCONFIRMED)
IAM > Add > Add custom role. Baseline permissions: Clone a role, Start from scratch, Start from JSON. Basics: Custom role name, Description. Permissions: Add permissions > Search for a permission > provider card > check actions > Add; Exclude permissions = NotActions. Assignable scopes: Add assignable scopes > select > Add. JSON tab: Edit > Save (wildcards only here). Review + create > Create. Role appears after Refresh (can take minutes); assign via Add role assignment; Type filter CustomRole. Learn shows only the "Billing Reader Plus" example; a Virtual Machine Operator action list is UNCONFIRMED (do not guess one). Learn: role-based-access-control/custom-roles-portal.

## L2c Check access, remove, delete role (CONFIRMED; error text UNCONFIRMED)
IAM > Check access tab > Check access > User, group, or service principal > search > select (shows role and deny assignments, inherited too; not child scopes). View my access shows your own. Remove: IAM > Role assignments > tick row > Remove > Yes (inherited ones: go to the scope where assigned, via the link by "(Inherited)"). Delete custom role: remove every assignment first, then IAM > Roles tab > "..." > Delete (allow a few minutes). Exact "role still assigned" error text UNCONFIRMED. Learn: check-access, role-assignments-remove, custom-roles-portal.

## L2d Denied action as Reader (PARTLY)
Private window, sign in as the Reader user, open the resource group, Tags (or Add tags in overview), enter name and value, Save. Expect an authorization failure. Learn does not quote the error text (UNCONFIRMED; likely "does not have authorization to perform action" for Microsoft.Resources/tags/write; capture live). Tag Contributor role lets users tag without other access. Learn: tag-resources-portal, tag-resources.
