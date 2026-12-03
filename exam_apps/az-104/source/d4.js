// Domain 4: Implement and manage virtual networking (ids 4001-4086)
add(4001, D4, "VNets and subnets", "How many usable IP addresses does a /29 subnet in Azure have?",
  ["3"],
  ["5", "6", "8"],
  "A /29 has 8 addresses. Azure reserves the first, the last and three more, which leaves 3 usable addresses.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-subnet");
add(4002, D4, "VNets and subnets", "You need to change the address range of a subnet that contains running VMs. What must be true before you can change it?",
  ["The subnet must be empty"],
  ["The VMs must be deallocated", "The VNet must have no peering", "The subnet must have no NSG"],
  "A subnet range can be changed only when the subnet is empty. A subnet can also be deleted only when it is empty.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-subnet");
add(4003, D4, "Virtual network peering and routes", "You create the peering link from vnet-a to vnet-b and nothing else. What status does the link show?",
  ["Initiated"],
  ["Connected", "Disconnected", "Pending"],
  "Initiated means only the first side exists. After the second link is created from the other VNet, both show Connected.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4004, D4, "Virtual network peering and routes", "A peering shows the status Disconnected because one link was deleted. How do you fix it?",
  ["Delete the other link and re-create both"],
  ["Run a peering sync on the link that is left, then wait", "Enable forwarded traffic on both of the peered VNets", "Change the address space of one of the two VNets"],
  "Disconnected means one link was deleted. Delete the remaining link and re-create both to get back to Connected.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4005, D4, "Virtual network peering and routes", "VNet A is peered with VNet B, and VNet B is peered with VNet C. Can a VM in A reach a VM in C through B by default?",
  ["No, because peering is not transitive"],
  ["Yes, because traffic transits through B by default", "Yes, as soon as both peerings show Connected", "Yes, but only for TCP traffic"],
  "Peering is not transitive. To connect A and C you need a direct peering or a routed appliance in B.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
addo(4006, D4, "Virtual network peering and routes", "You need to peer vnet-a and vnet-b so that both links show Connected. Put the steps in the correct order.",
  ["Create the peering link from vnet-a to vnet-b", "Create the peering link from vnet-b to vnet-a", "Check that both links show Connected"],
  ["Delete one link", "Enable gateway transit on both VNets"],
  [],
  "The first link shows Initiated. Only after the second link is created do both sides show Connected.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4007, D4, "Virtual network peering and routes", "A route table has a UDR and a BGP route with the same prefix as a system route. In which order does Azure choose between them?",
  ["UDR, then BGP, then system route"],
  ["System route, then UDR, then BGP", "BGP, then UDR, then system route", "UDR, then system route, then BGP"],
  "Azure uses longest prefix match first. When prefixes are identical, the order is user-defined route, BGP route, then system route.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview");
add(4008, D4, "Virtual network peering and routes", "You route traffic to a network virtual appliance with a UDR whose next hop is Virtual appliance. What must you enable on the appliance?",
  ["IP forwarding on its network interface"],
  ["Gateway transit on its subnet", "A Microsoft.Storage service endpoint on its subnet", "A public IP on its network interface"],
  "The appliance receives traffic that is not addressed to it, so IP forwarding must be on for its NIC. Put the appliance in a different subnet to avoid loops.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview");
addo(4009, D4, "Virtual network peering and routes", "You need to block traffic from a subnet to 10.20.0.0/16 with a UDR and then confirm it. Put the steps in the correct order.",
  ["Create a route table", "Add a route with the prefix and next hop type None", "Associate the route table with the subnet", "Run Next hop to verify the result"],
  ["Enable IP forwarding on the subnet", "Create a peering to 10.20.0.0/16"],
  [],
  "A route table has no effect until it is associated with a subnet. Next hop then shows None and the route table that matched.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/diagnose-vm-network-routing-problem-cli");
add(4010, D4, "NSGs and ASGs", "An NSG has an Allow rule for TCP 22 at priority 300 and a Deny rule for TCP 22 at priority 150 for the same source. What happens to a new SSH connection?",
  ["It is denied, since the lower number is evaluated first"],
  ["It is allowed, because the rule with the higher number wins", "It is allowed, because an Allow rule always beats a Deny rule", "It is denied only for the first four minutes after the change"],
  "Custom rules use priorities from 100 to 4096 and the lowest number is evaluated first. Matching stops at the first rule that fits.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview");
add(4011, D4, "NSGs and ASGs", "A VM has an NSG on its subnet and a different NSG on its NIC. In which order are the NSGs evaluated?",
  ["Inbound: subnet NSG then NIC NSG. Outbound: NIC NSG then subnet NSG"],
  ["Inbound: NIC NSG then subnet NSG. Outbound: subnet NSG then NIC NSG", "Both directions: subnet NSG then NIC NSG", "Both directions: NIC NSG then subnet NSG"],
  "Traffic must be allowed by both NSGs. Inbound traffic meets the subnet NSG first, and outbound traffic meets the NIC NSG first.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works");
add(4012, D4, "NSGs and ASGs", "An allow rule for an existing SSH session is removed from an NSG. What happens to the open session?",
  ["It continues; only new connections are blocked"],
  ["It is dropped at once, because the rule is gone", "It is dropped after four minutes of idle time", "It continues until the next VM restart or resize"],
  "NSGs are stateful. Removing an allow rule does not cut existing connections, it only stops new ones.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview");
add(4013, D4, "Service and private endpoints", "Which two statements about virtual network service endpoints are true?",
  ["They are free and enabled per subnet", "The service sees the VM's private IP as the source"],
  ["They give the service a private IP inside your subnet", "They can be used from on-premises networks", "They keep IP firewall rules for public IPs working"],
  "A service endpoint changes the source address to the private IP and adds a route. Public IP firewall rules for those sources stop working.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview");
add(4014, D4, "Azure DNS", "Contoso links two peered VNets to one Azure private DNS zone. Does name resolution between the VNets need the peering?",
  ["No, linking each VNet to the zone is enough"],
  ["Yes, peering is required for resolution", "Yes, plus gateway transit on both VNets", "No, but the address spaces must be identical"],
  "A private zone is a global resource. Each linked VNet can resolve its records without peering.",
  "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview");
add(4015, D4, "Azure DNS", "You try to create a CNAME record for the root of a public DNS zone, such as contoso.com. What happens?",
  ["It is not allowed, as a CNAME cannot sit at the zone apex"],
  ["It works if the record has a TTL of at least 3600 seconds", "It works if the apex NS and SOA records are removed first", "It works if the apex also holds an A record for the name"],
  "A CNAME is not allowed at the apex or next to another record set with the same name. The apex NS and SOA records are created automatically.",
  "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records");
add(4016, D4, "Load balancing and DNS", "All backend VMs of a Standard load balancer show as unhealthy. An NSG has a Deny All inbound rule at priority 150. How do you fix it?",
  ["Add an allow rule for AzureLoadBalancer numbered below 150"],
  ["Add an allow rule for the Internet tag with a priority above 150", "Move the VMs to a Basic load balancer pool", "Set the probe source to the frontend public IP"],
  "Probes come from 168.63.129.16, the AzureLoadBalancer tag. A custom deny outranks the default allow rule at 65001, so add an allow with a lower number.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/load-balancer/load-balancer-troubleshoot-health-probe-status");
add(4017, D4, "Load balancing and DNS", "Which two services were retired on September 30, 2025?",
  ["Basic SKU public IP addresses", "Basic SKU Load Balancer"],
  ["Application Gateway v1", "Standard SKU public IP addresses", "NSG flow logs"],
  "Basic public IP and Basic Load Balancer were retired on September 30, 2025. Application Gateway v1 retired on April 28, 2026.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/skus");
add(4018, D4, "Load balancing and DNS", "Contoso needs to send /images to one backend pool and /video to another on the same public IP. Which service should it use?",
  ["Application Gateway v2 with URL path-based routing"],
  ["Standard Load Balancer with two load-balancing rules", "Azure Firewall Standard with two DNAT rules on port 80", "Azure DNS with a private zone and two A records"],
  "Application Gateway works at layer 7 and supports path-based routing. Load Balancer works at layer 4 and cannot read URLs.",
  "https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2");
add(4019, D4, "Network Watcher", "A VM cannot receive TCP traffic on port 22 and you suspect an NSG rule. Which Network Watcher tool shows whether the packet is allowed and the name of the rule?",
  ["IP flow verify"],
  ["Next hop", "Packet capture", "VPN troubleshoot"],
  "IP flow verify returns Access allowed or denied and the rule that decided it. It tests TCP and UDP, so use NSG diagnostics for ICMP.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview");
add(4020, D4, "VNets and subnets", "A subnet already has an NSG and a route table. You try to associate a second NSG and a second route table with it. What is the rule?",
  ["A subnet takes at most one NSG and one route table"],
  ["A subnet takes one NSG but up to four route tables, ordered by priority", "A subnet takes several NSGs but only one route table, applied in turn", "A subnet takes several of each, and the newest one wins on a conflict"],
  "Each subnet can have zero or one NSG and zero or one route table.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-vnet-plan-design-arm");
add(4021, D4, "VNets and subnets", "An Application Gateway deployment into a new subnet named 1-appgw fails. What is the likely cause?",
  ["The subnet name starts with a number"],
  ["The subnet must be named GatewaySubnet for this service", "The subnet is a /24, which is too large for a gateway", "The subnet already has a service endpoint for Microsoft.Web"],
  "Application Gateway cannot be deployed into a subnet whose name starts with a number. Rename or create the subnet with a name that starts with a letter.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-subnet");
add(4022, D4, "VNets and subnets", "A VNet is created with an API version released after March 31, 2026, and a VM is deployed into its new subnet. What is true about outbound internet access?",
  ["The subnet is private, so the VM needs an explicit outbound method"],
  ["The VM gets a default outbound IP address from a Microsoft-owned address pool", "The VM gets outbound access only if it has a Basic SKU public IP address", "The VM gets outbound access only to other Azure regions, not to the internet"],
  "New subnets from that API version default to defaultOutboundAccess=false. Older API versions and existing VNets keep the old behaviour.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access");
add(4023, D4, "VNets and subnets", "You change an existing subnet to private with az network vnet subnet update --default-outbound false. What must you do to VMs that already run in it?",
  ["Stop and deallocate them so the change takes effect"],
  ["Restart them from inside the guest operating system, then check the route", "Detach and re-attach their network interfaces one at a time", "Nothing, the change applies to running VMs within a few minutes"],
  "For existing VMs the change takes effect only after they are stopped and deallocated. Setting the option back to true reverses the change.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access");
add(4024, D4, "VNets and subnets", "Which two statements about VMs in a private subnet (defaultOutboundAccess is false) are true?",
  ["Windows activation needs an explicit outbound method", "A UDR with next hop Internet stops working"],
  ["Storage in the same region is blocked until you add a service endpoint", "Linux VMs keep default outbound access while Windows VMs lose it", "Outbound access returns after a Basic SKU public IP is attached"],
  "A private subnet gives no default outbound access. Windows activation and updates need an explicit method, and routes with next hop Internet break. Same-region Storage still works.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access");
add(4025, D4, "VNets and subnets", "A VNet has only the address space 10.1.0.0/16. A VM sends traffic to 192.168.5.4, which is not in any VNet or route table. What next hop does the default system route for 192.168.0.0/16 use?",
  ["None"],
  ["Internet", "Virtual network", "Virtual network gateway"],
  "The system routes for 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 and 100.64.0.0/10 use next hop None. They become Virtual network only when the range is in the VNet address space.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview");
add(4026, D4, "Public IP addresses", "Which statement describes a Standard SKU public IP address?",
  ["It is static and closed to inbound traffic until an NSG allows it"],
  ["It is dynamic by default and open to inbound traffic until an NSG denies it", "It is static, and it is open to inbound traffic because an NSG is optional", "It is dynamic for IPv4, and it needs no NSG to block inbound traffic"],
  "A Standard public IP is static only and secure by default: inbound traffic is blocked until an NSG allows it. Basic was open by default and allowed dynamic IPv4.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses");
add(4027, D4, "Public IP addresses", "You attach a public IP address to the frontend of a load balancer. Which rule must you follow?",
  ["Both must use the same SKU"],
  ["The public IP must use a dynamic assignment", "The load balancer must be in a different region", "The public IP must have an idle timeout of 30 minutes"],
  "The public IP SKU must match the load balancer SKU. Basic and Standard cannot be mixed.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/skus");
add(4028, D4, "Virtual network peering and routes", "Two VNets that both use 10.0.0.0/16 must be peered. What happens when you create the peering?",
  ["It is rejected because the address spaces overlap"],
  ["It succeeds, and traffic goes to the VNet with the lower name", "It succeeds, but only forwarded traffic can cross the link", "It succeeds when both links are created within five minutes"],
  "Peered or gateway-connected VNets need unique address spaces, so overlapping ranges are rejected. Change the range of one VNet first.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4029, D4, "Virtual network peering and routes", "Which two statements about the default settings of a new peering in the portal are true?",
  ["Access to the peer is on", "Forwarded traffic is off"],
  ["Gateway transit is on", "Use remote gateway is on", "Forwarded traffic is on"],
  "The portal turns access to the peer on and leaves forwarded traffic, gateway transit and use remote gateway off.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4030, D4, "Virtual network peering and routes", "A spoke VNet already has its own VPN gateway. You enable Use remote gateway on its peering to the hub. What happens?",
  ["It fails, as a VNet using a remote gateway cannot have its own"],
  ["It works, and the local gateway becomes the backup for the hub gateway", "It works, but only when the spoke gateway uses the Basic SKU", "It fails, unless the spoke gateway is a zone-redundant gateway"],
  "A VNet can have only one gateway, and a VNet that uses a remote gateway cannot have its own gateway. Remove the local gateway first.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview");
add(4031, D4, "Virtual network peering and routes", "Which statement about gateway transit is true?",
  ["It works over both local and global peering"],
  ["It works over local peering only, not over global peering", "It works over global peering only, not over local peering", "It needs a gateway of the same SKU in each of the peered VNets"],
  "Gateway transit works over local and global peering. A VNet can have only one gateway.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview");
add(4032, D4, "Virtual network peering and routes", "You add an address range to a VNet that is already peered. What must you do so the peering keeps working?",
  ["Sync the peering"],
  ["Delete and re-create the VNet", "Turn forwarded traffic off and on again", "Redeploy the gateway subnet on both sides"],
  "After the address space of a peered VNet changes, run a peering sync (az network vnet peering sync). Without it the peering can go to Disconnected.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4033, D4, "Virtual network peering and routes", "VMs in two peered VNets try to resolve each other's names with the default Azure-provided DNS. What is the result?",
  ["The names do not resolve across the peering"],
  ["The names resolve once both links show Connected", "The names resolve when forwarded traffic is allowed", "The names resolve when gateway transit is turned on"],
  "Default Azure DNS cannot resolve names across a peering. Use a private DNS zone linked to both VNets, or your own DNS servers.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering");
add(4034, D4, "Virtual network peering and routes", "Which two next hop types can you not choose in a user-defined route?",
  ["Virtual network peering", "VirtualNetworkServiceEndpoint"],
  ["Virtual appliance with IP forwarding on", "None, to drop the traffic completely", "Virtual network gateway for a VPN gateway"],
  "A UDR cannot use Virtual network peering or VirtualNetworkServiceEndpoint as next hop. Virtual appliance, None and Virtual network gateway are valid.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview");
add(4035, D4, "Virtual network peering and routes", "Which two configurations are unsupported on the GatewaySubnet of a VPN gateway?",
  ["An NSG", "A UDR for 0.0.0.0/0"],
  ["An address prefix of /27", "An address prefix of /26", "The exact name GatewaySubnet"],
  "Never apply an NSG or a 0.0.0.0/0 route to GatewaySubnet. The subnet must be named exactly GatewaySubnet and be /27 or larger for most SKUs.",
  "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings");
addo(4036, D4, "Azure DNS", "You need VM names to resolve automatically inside a VNet by using a private DNS zone. Put the steps in the correct order.",
  ["Create the private DNS zone", "Link the VNet to the zone with auto-registration enabled", "Check that the VM record appears in the zone"],
  ["Delegate the zone to the Azure name servers at a registrar", "Add a CNAME record at the zone apex"],
  [],
  "The zone must exist before a VNet can be linked. With auto-registration on the link, VM records are added to the zone for you.",
  "https://learn.microsoft.com/en-us/azure/dns/private-dns-getstarted-cli");
addo(4037, D4, "Azure DNS", "Contoso owns contoso.com and wants Azure DNS to answer for it. Put the steps in the correct order.",
  ["Create the public DNS zone in Azure", "Read the Azure name servers of the zone", "Set those name servers at the domain registrar"],
  ["Link the zone to a VNet", "Add a CNAME record at the zone apex"],
  [],
  "You can create a zone without owning the domain, but you must own it to delegate it. Delegation is done by setting the Azure name servers at the registrar.",
  "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records");
addo(4038, D4, "Network Watcher", "SSH to a VM on TCP 22 is blocked and you want to find the NSG rule that does it and fix it. Put the steps in the correct order.",
  ["Run IP flow verify for TCP 22", "Note the rule name in the result", "Change the deny rule or add an allow with a lower number", "Run IP flow verify again and expect Access allowed"],
  ["Create a peering link", "Enable IP forwarding on the NIC"],
  [],
  "IP flow verify shows whether the packet is allowed and the name of the rule that decided it. Run it again after the change to confirm.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview");
addo(4039, D4, "Load balancing and DNS", "All backend VMs of a Standard load balancer report as down because an NSG denies the probe. Put the diagnosis in the correct order.",
  ["Check the health probe status of the backend instances", "Run IP flow verify from 168.63.129.16 to the backend port", "Find the NSG rule that denies the traffic", "Add an allow for AzureLoadBalancer with a lower number"],
  ["Replace the Standard load balancer with a Basic one", "Disable the probe on the load balancing rule"],
  [],
  "Probes come from 168.63.129.16, the AzureLoadBalancer tag. A custom deny outranks the default allow at 65001, so the fix is an allow with a lower number.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/load-balancer/load-balancer-troubleshoot-health-probe-status");
add(4040, D4, "NSGs and ASGs", "Which two default inbound rules does every NSG have?",
  ["AllowVNetInBound at 65000", "DenyAllInBound at 65500"],
  ["AllowInternetInBound at 65001", "AllowAzureLoadBalancerInBound at 65500", "DenyAllInBound at 65001 with the Internet tag"],
  "The default inbound rules are AllowVNetInBound (65000), AllowAzureLoadBalancerInBound (65001) and DenyAllInBound (65500). There is no default inbound allow for the Internet.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview");
add(4041, D4, "NSGs and ASGs", "An NSG has only default rules. Which default outbound rule lets a VM reach the internet?",
  ["AllowInternetOutBound at 65001"],
  ["AllowVnetOutBound at 65000 with the Internet tag as destination", "AllowAzureCloudOutBound at 65100 for all public addresses", "DenyAllOutBound at 65500 unless a route table overrides it"],
  "AllowInternetOutBound (65001) permits outbound traffic to the internet. AllowVnetOutBound covers the VirtualNetwork tag, and DenyAllOutBound at 65500 comes last.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview");
add(4042, D4, "NSGs and ASGs", "What priority range can you use for a custom NSG rule?",
  ["100 to 4096"],
  ["1 to 65000", "100 to 65500", "0 to 4096"],
  "Custom rules use priorities from 100 to 4096. The lower number is evaluated first, and the defaults sit at 65000 and above.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview");
add(4043, D4, "NSGs and ASGs", "Which two statements about application security groups are true?",
  ["All NICs in an ASG must be in one VNet", "One rule can list several ASGs as its source address"],
  ["An ASG can hold NICs from several peered VNets at once", "An ASG filters traffic without any rule in an NSG at all", "A rule can use an ASG as a destination but never as a source"],
  "All NICs in an ASG must be in the same VNet. A single rule can list several ASGs as its source or its destination, up to 10 of each.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups");
add(4044, D4, "Network Watcher", "New NSG flow logs can no longer be created. Which logs replace them?",
  ["VNet flow logs"],
  ["Connection monitor logs", "Packet capture files", "Effective security rule exports"],
  "NSG flow logs retire on September 30, 2027 and new ones cannot be created. Use VNet flow logs instead.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview");
add(4045, D4, "Service and private endpoints", "A VM has open TCP connections to a storage account. You enable a Microsoft.Storage service endpoint on its subnet. What happens to those connections?",
  ["They are closed"],
  ["They continue until the idle timeout is reached", "They move to the Microsoft backbone without interruption", "They continue until the VM is next restarted"],
  "Enabling a service endpoint closes the open TCP connections to the service. Public IP firewall rules for those sources stop working, and DNS still resolves to public IPs.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview");
add(4046, D4, "Service and private endpoints", "Which feature gives an Azure service a private IP address inside your subnet?",
  ["A private endpoint"],
  ["A service endpoint", "A service tag", "An application security group"],
  "A private endpoint is a network interface with a private IP in your subnet. A service endpoint only changes the source address and adds a route.",
  "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview");
add(4047, D4, "Service and private endpoints", "Which statement about where a private endpoint and its target can be is true?",
  ["The target resource can be in another region"],
  ["The target must be in the same region as the VNet", "The endpoint must be in a different subscription", "The target must be in the same subnet as the endpoint"],
  "A private endpoint must be in the same region and subscription as its VNet, but the target resource can be in another region.",
  "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview");
add(4048, D4, "Service and private endpoints", "A private endpoint connection shows the state Pending. What happens to traffic?",
  ["No traffic is sent until it is Approved"],
  ["Traffic flows through the public endpoint instead", "Traffic flows, but only for read operations", "Traffic flows, but it is not encrypted"],
  "A private endpoint connection can be Approved, Pending, Rejected or Disconnected. Only Approved sends traffic.",
  "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview");
add(4049, D4, "Service and private endpoints", "A storage account needs private access for both its blob and file services. How many private endpoints do you create?",
  ["Two, one for each subresource"],
  ["One, and it covers every subresource", "One, plus a service endpoint on its subnet", "Three, one for each storage account tier"],
  "Each Storage subresource, such as blob or file, needs its own private endpoint.",
  "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview");
add(4050, D4, "Service and private endpoints", "You create a private endpoint for a storage account. Is public network access turned off automatically?",
  ["No, you must turn it off separately"],
  ["Yes, the public endpoint is removed at once", "Yes, but only for the blob service", "No, but the firewall then allows only private IPs"],
  "A private endpoint does not by itself turn off public access. Disable public network access on the resource as a separate step.",
  "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview");
add(4051, D4, "Azure DNS", "Contoso creates a public Azure DNS zone for a domain it has not bought. What happens?",
  ["The zone is created, but delegation needs domain ownership"],
  ["The zone creation fails, because Azure DNS checks ownership first", "The zone is created, and Azure DNS delegates it automatically", "The zone is created, and Azure DNS buys the domain for Contoso"],
  "You do not need to own a domain to create its zone, but you must own it to delegate it to the Azure name servers. Azure DNS does not sell domains.",
  "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records");
add(4052, D4, "Azure DNS", "Which two limits apply to a public Azure DNS zone?",
  ["Up to 10,000 record sets per zone", "Up to 20 records per record set"],
  ["Up to 250 record sets per zone", "Up to 100 records per record set", "Up to 50 public zones per subscription"],
  "A zone holds up to 10,000 record sets and a record set up to 20 records. The limit of 250 is public zones per subscription.",
  "https://learn.microsoft.com/en-us/azure/dns/dns-zones-records");
add(4053, D4, "Azure DNS", "Which statement about linking VNets to private DNS zones is true?",
  ["A VNet can link to only one zone with auto-registration"],
  ["A VNet can link to only one private zone of any kind", "A zone can link to only one VNet at a time", "Auto-registration works only for VNets in the zone's region"],
  "Many VNets can link to one zone, and a VNet can link to many zones, but only one of its links can have auto-registration. The zone is a global resource.",
  "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview");
add(4054, D4, "Azure DNS", "A VM's VNet is not linked to a private DNS zone. Can the VM resolve the zone's records with Azure-provided DNS?",
  ["No, a VNet must be linked to the zone to resolve it"],
  ["Yes, if the VNet is peered with a VNet that is linked", "Yes, because private zones are global resources", "Yes, if the VM is in the same subscription as the zone"],
  "A VNet must be linked to a private zone to resolve its records. A linked VNet needs no peering to resolve the zone.",
  "https://learn.microsoft.com/en-us/azure/dns/private-dns-overview");
add(4055, D4, "Load balancing and DNS", "Which health probe protocols does a Standard load balancer support?",
  ["TCP, HTTP and HTTPS"],
  ["TCP and HTTP only, as on Basic", "HTTP and HTTPS only", "TCP, UDP and HTTP"],
  "Standard supports TCP, HTTP and HTTPS probes. Basic, which is retired, supported TCP and HTTP only.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview");
add(4056, D4, "Load balancing and DNS", "An HTTP health probe gets a 404 response from a backend instance. How does the load balancer treat it?",
  ["As down, because only a 200 response is healthy"],
  ["As up, because any HTTP response proves the server is running", "As up, but it is removed from new flows for five minutes", "As down, but only after the 404 repeats for thirty seconds"],
  "An HTTP or HTTPS probe is up only when it receives a 200 response.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview");
add(4057, D4, "Load balancing and DNS", "One backend instance of a Standard load balancer fails its probe. What happens to flows?",
  ["New flows go to healthy instances and existing TCP flows continue"],
  ["New flows keep going to it for several minutes until it recovers", "All flows are reset and then spread across the healthy instances", "New flows go to healthy instances and existing TCP flows are reset"],
  "A failed probe removes the instance from new flows. Existing TCP flows to it continue.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview");
add(4058, D4, "Load balancing and DNS", "All instances in the backend pool of a Standard load balancer fail their probes. What happens?",
  ["No new flows are sent, but established TCP flows continue"],
  ["All established flows are dropped and every new flow is refused", "New flows are sent to the first instance in the pool", "Traffic fails over to a Basic load balancer in the region"],
  "With every instance down there are no new flows, but a Standard load balancer keeps established TCP flows.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview");
add(4059, D4, "Load balancing and DNS", "A VM joins the backend pool of a Standard load balancer, and its package downloads then fail. What is the cause?",
  ["A VM in a Standard load balancer pool loses default outbound"],
  ["The load balancer reserves port 443 on the VM for its own probes", "Standard load balancers block port 80 outbound by default", "The VM needs a Basic SKU public IP address to download packages"],
  "A VM in the backend pool of a Standard load balancer loses default outbound access. Give it an explicit outbound method, or install packages before joining the pool.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/quickstart-load-balancer-standard-public-cli");
add(4060, D4, "Load balancing and DNS", "Which source address do load balancer health probes come from?",
  ["168.63.129.16"],
  ["169.254.169.254", "The frontend public IP address", "The first address of the backend subnet"],
  "Probes come from 168.63.129.16, which is the AzureLoadBalancer service tag.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview");
add(4061, D4, "Load balancing and DNS", "A backend service speaks a custom protocol on TCP port 5000 and has no HTTP interface. Which probe type should you use?",
  ["A TCP probe"],
  ["An HTTP probe on port 5000", "An HTTPS probe on port 5000", "An ICMP probe against the frontend IP"],
  "Use a TCP probe for services that are not HTTP. HTTP and HTTPS probes need a 200 response.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/load-balancer/load-balancer-troubleshoot-health-probe-status");
add(4062, D4, "Load balancing and DNS", "Which two causes make a load balancer report a backend instance as unhealthy?",
  ["Nothing listens on the probe port", "An NSG or OS firewall blocks 168.63.129.16"],
  ["The frontend uses the Standard SKU", "The backend VM has IP forwarding enabled", "The NSG has an allow rule for the AzureLoadBalancer tag"],
  "Probe-down causes are an unhealthy VM, nothing listening on the port, or an NSG or OS firewall blocking 168.63.129.16.",
  "https://learn.microsoft.com/en-us/troubleshoot/azure/load-balancer/load-balancer-troubleshoot-health-probe-status");
add(4063, D4, "Load balancing and DNS", "A Standard public load balancer has healthy backends, yet the internet cannot reach them. The backend NICs have no NSG. Why?",
  ["A Standard load balancer blocks inbound traffic until an NSG allows it"],
  ["A Standard load balancer needs the backend pool to hold three or more VMs", "A Standard load balancer accepts inbound traffic over HTTPS only", "A Standard load balancer needs a dynamic public IP on its frontend"],
  "Standard is secure by default and closed to inbound traffic until an NSG allows it. Backend NICs must be in an NSG.",
  "https://learn.microsoft.com/en-us/azure/load-balancer/skus");
add(4064, D4, "Load balancing and DNS", "Which two features need Application Gateway rather than a load balancer?",
  ["Header rewrite", "Multi-site hosting"],
  ["Probing backends for health", "Using a public frontend IP address", "Spreading traffic across several backend VMs"],
  "Application Gateway works at layer 7 and offers URL-path routing, multi-site hosting, header rewrite and WAF. Health probes, public frontends and spreading traffic are shared with a load balancer.",
  "https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2");
add(4065, D4, "Load balancing and DNS", "Which Application Gateway v2 SKU includes the web application firewall?",
  ["WAF_v2"],
  ["Standard_v2", "Basic", "Standard v1"],
  "WAF_v2 adds the web application firewall to Application Gateway v2. Standard_v2 has autoscaling, zone redundancy and a static VIP without WAF.",
  "https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2");
add(4066, D4, "Load balancing and DNS", "An NSG sits on the subnet of an Application Gateway v2. Which inbound port range must it allow?",
  ["65200-65535"],
  ["443-8443", "1024-65535", "65000-65199"],
  "Application Gateway v2 needs inbound ports 65200-65535 allowed in the NSG of its subnet.",
  "https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2");
add(4067, D4, "Load balancing and DNS", "How is an Application Gateway v2 billed when it is set to 0 minimum instances?",
  ["A fixed hourly charge plus capacity units"],
  ["Capacity units only, with no fixed charge at zero minimum instances", "A fixed monthly charge only, with no capacity units", "Per-request charges only, with no hourly charge"],
  "The fixed hourly charge applies even with the minimum instances at 0, and capacity units are added on top.",
  "https://learn.microsoft.com/en-us/azure/application-gateway/understanding-pricing");
add(4068, D4, "Azure Bastion", "Which statement about the Bastion Developer SKU is true?",
  ["It needs no AzureBastionSubnet and no public IP"],
  ["It needs an AzureBastionSubnet of /26 and a Standard public IP", "It needs an AzureBastionSubnet of /27 and a Basic public IP", "It needs a dedicated subnet but no public IP address"],
  "Developer is free and uses a shared pool, so it needs neither an AzureBastionSubnet nor a public IP. Basic, Standard and Premium need a /26 or larger AzureBastionSubnet.",
  "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison");
add(4069, D4, "Azure Bastion", "Which two limits apply to the Bastion Developer SKU?",
  ["One VM connection at a time", "No support for peered VNets"],
  ["It requires a /26 AzureBastionSubnet", "It scales from 2 to 50 instances", "It records sessions for later review"],
  "Developer connects to one VM at a time and reaches only VMs in its own VNet. Scaling to 50 instances is Standard and Premium, and session recording is Premium.",
  "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison");
add(4070, D4, "Azure Bastion", "A team needs session recording for its Bastion connections. What is the lowest SKU that offers it?",
  ["Premium"],
  ["Developer", "Basic", "Standard"],
  "Session recording and private-only deployment are added by Premium. Standard adds native client, IP-connect, shareable link, custom ports and file transfer.",
  "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison");
add(4071, D4, "Azure Bastion", "Which two features does the Bastion Standard SKU add over Basic?",
  ["Native client support", "Shareable links"],
  ["Session recording", "Private-only deployment", "A free shared pool of hosts"],
  "Standard adds native client, IP-connect, shareable link, custom ports and file transfer. Session recording and private-only deployment need Premium.",
  "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison");
add(4072, D4, "Azure Bastion", "Can you change a Bastion host from the Standard SKU to the Basic SKU?",
  ["No, a host can only be upgraded"],
  ["Yes, after you delete the AzureBastionSubnet", "Yes, at any time from the portal", "Yes, but only when it has no active sessions"],
  "Bastion SKUs can be upgraded only. There is no downgrade.",
  "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison");
add(4073, D4, "Azure Firewall", "Which Azure Firewall SKU adds signature-based intrusion detection and prevention?",
  ["Premium"],
  ["Basic", "Standard", "Standard with Firewall Manager"],
  "Premium adds signature-based IDPS with over 67,000 signatures. Standard filters layers 3 to 7 and uses threat intelligence feeds.",
  "https://learn.microsoft.com/en-us/azure/firewall/overview");
add(4074, D4, "Azure Firewall", "Which statement about Azure Firewall Basic is true?",
  ["Threat intelligence runs in alert mode only"],
  ["It supports IDPS with over 67,000 signatures", "It runs on a backend that autoscales without limit", "It blocks threat intelligence matches by default"],
  "Basic runs threat intelligence in alert mode only, on a fixed two-VM backend of about 250 Mbps. IDPS is a Premium feature.",
  "https://learn.microsoft.com/en-us/azure/firewall/overview");
add(4075, D4, "Azure Firewall", "At which layers does Azure Firewall Standard filter traffic?",
  ["Layers 3 to 7, with threat intelligence feeds"],
  ["Layers 3 and 4 only, with no threat intelligence feeds at all", "Layer 7 only, with signature-based intrusion detection", "Layers 2 to 4, with signature-based IDPS and TLS inspection"],
  "Standard offers layer 3 to 7 filtering and threat intelligence feeds. Signature-based IDPS is added by Premium.",
  "https://learn.microsoft.com/en-us/azure/firewall/overview");
add(4076, D4, "VPN Gateway", "Which subnet requirement applies to a VPN gateway?",
  ["The subnet is named GatewaySubnet and is /27 or larger for most SKUs"],
  ["The subnet is named VPNSubnet and is /28 or larger for all SKUs", "The subnet has any name and is /29 or larger for all SKUs", "The subnet is named GatewaySubnet, and it must hold an NSG and a /24 range"],
  "The subnet must be named exactly GatewaySubnet and be /27 or larger, except Basic where /29 is allowed. An NSG on it is unsupported.",
  "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings");
add(4077, D4, "VPN Gateway", "Which statement about the Basic SKU VPN gateway is true?",
  ["It has no BGP, no OpenVPN and no zone redundancy"],
  ["It supports BGP and OpenVPN but not zone redundancy at all", "It supports BGP and zone redundancy but not OpenVPN", "It supports OpenVPN and zone redundancy but not BGP"],
  "The Basic SKU has no BGP, no OpenVPN and no zone redundancy. Policy-based gateways are Basic only.",
  "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways");
add(4078, D4, "VPN Gateway", "Which statement about a policy-based VPN gateway is true?",
  ["It is Basic SKU only and cannot be converted to route-based"],
  ["It is available on any SKU and converts to route-based in the portal", "It is Basic SKU only and is created in the portal wizard", "It needs VpnGw1 or higher and it supports BGP connections"],
  "Policy-based gateways are Basic SKU only and cannot be converted to route-based. Since October 1, 2023 they can be created only with PowerShell or the CLI.",
  "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways");
add(4079, D4, "Virtual network peering and routes", "A UDR uses next hop type Virtual network gateway. Which gateway type must the VNet have?",
  ["A VPN gateway"],
  ["An ExpressRoute gateway", "Either a VPN or an ExpressRoute gateway", "No gateway, only a peering to a hub VNet"],
  "The next hop VirtualNetworkGateway works only with a VPN gateway. An ExpressRoute gateway cannot be the UDR next hop.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview");
add(4080, D4, "Network Watcher", "Next hop returns the route table value System Route. What does it mean?",
  ["No user-defined route matched the destination"],
  ["A route learned by BGP matched the destination address", "The destination is outside every VNet address space", "The route table holds more than 400 user-defined routes"],
  "When no UDR matched, the route table field shows System Route.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/diagnose-vm-network-routing-problem-cli");
add(4081, D4, "Network Watcher", "You need an agentless test of TCP and ICMP reachability between two endpoints. Which tool do you use?",
  ["Connection troubleshoot"],
  ["IP flow verify with the ICMP protocol", "Next hop with the Internet type", "Connection monitor on the destination VM"],
  "Connection troubleshoot is agentless and tests TCP and ICMP. IP flow verify tests TCP and UDP only.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-troubleshoot-overview");
add(4082, D4, "Network Watcher", "Which two conditions does IP flow verify require?",
  ["A running VM", "A Network Watcher in the VM's region"],
  ["A guest agent extension on the VM", "A public IP address on the network interface", "A peering to the Network Watcher VNet"],
  "IP flow verify needs a running VM and a Network Watcher in the VM's region. It needs no agent on the VM.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview");
add(4083, D4, "Network Watcher", "Connection monitor tests from an Azure VM to an endpoint. On which VMs must the Network Watcher extension be installed?",
  ["The source VMs"],
  ["The destination VMs only", "Both the source and the destination VMs", "None, because it is agentless like Connection troubleshoot"],
  "The extension is needed on Azure VM sources, not on destinations.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview");
add(4084, D4, "Network Watcher", "Connection troubleshoot reports the fault type DIPProbeDown. What does it mean?",
  ["The load balancer health probe reports the backend as down"],
  ["A network security rule denies the destination port on the NIC", "A user-defined route sends the traffic to a different next hop", "The destination name did not resolve in the private DNS zone"],
  "DIPProbeDown means the SLB health probe reports the backend as down. NetworkSecurityRule and UserDefinedRoute are separate fault types.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/connection-troubleshoot-overview");
add(4085, D4, "Network Watcher", "Which two are values that Next hop can return as the next hop type?",
  ["VirtualNetworkPeering", "MicrosoftEdge"],
  ["VirtualMachineScaleSet", "PublicLoadBalancer", "ExpressRouteCircuit"],
  "Next hop types include Internet, VirtualAppliance, VirtualNetworkGateway, VirtualNetwork, VirtualNetworkPeering, VirtualNetworkServiceEndpoint, MicrosoftEdge and None.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/next-hop-overview");
add(4086, D4, "Network Watcher", "You need all rules from the NIC NSG and the subnet NSG for one NIC in a single list with CSV download. Which tool shows it?",
  ["Effective security rules"],
  ["NSG flow logs for the subnet", "Connection monitor test group", "IP flow verify on each port"],
  "Effective security rules aggregates the NIC NSG, the subnet NSG and admin rules for one NIC, and lets you download the list as CSV.",
  "https://learn.microsoft.com/en-us/azure/network-watcher/effective-security-rules-overview");
add(4087, D4, "VNets and subnets", "Which two limits apply to Azure Resource Manager virtual networks?",
  ["1,000 virtual networks per region in a subscription", "650 peerings for one virtual network"],
  ["100 virtual networks per region in a subscription, as in the classic deployment model", "50 peerings for one virtual network, whatever the gateway setup", "300 subnets in one virtual network, whatever the address space"],
  "A region of a subscription can hold 1,000 virtual networks, and one network can have 650 peerings and 3,000 subnets. The figure of 100 virtual networks is the classic deployment model limit.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
add(4088, D4, "NSGs and ASGs", "Which two limits apply to network security groups and route tables in Azure Resource Manager?",
  ["Up to 2,000 rules in one network security group", "Up to 1,000 routes in one route table"],
  ["Up to 200 rules in one network security group, which support can raise to 1,000", "Up to 100 routes in one route table, for every deployment model", "Up to 10 network security groups in one subscription"],
  "One network security group holds up to 2,000 rules, and the default rules count toward that. One route table holds up to 1,000 routes. The 200 and 1,000 rule figures are classic deployment model limits.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
add(4089, D4, "NSGs and ASGs", "What is the maximum number of application security groups that one IP configuration on a network interface can belong to?",
  ["Up to 20"],
  ["Only one at a time", "Up to 5", "Up to 100"],
  "One IP configuration on a network interface can belong to up to 20 application security groups. A region of a subscription can hold up to 3,000 application security groups.",
  "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups");
add(4090, D4, "NSGs and ASGs", "What is the maximum number of application security groups that one network security group rule can reference as its source or its destination?",
  ["Up to 10"],
  ["Only one", "Up to 3", "Up to 20"],
  "One rule can reference up to 10 application security groups as its source or its destination. The 20 in the neighbouring limit is how many groups one IP configuration on a network interface can belong to.",
  "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits");
