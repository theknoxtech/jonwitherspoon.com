// Domain 4: Implement and manage virtual networking (ids 4001-4019)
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
