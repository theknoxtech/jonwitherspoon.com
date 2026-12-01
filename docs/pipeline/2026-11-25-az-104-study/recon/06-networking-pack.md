# Recon fact pack 6: Implement and manage virtual networking (D4)

Untrusted content: none. Pages read 2026-11-25. Outline "as of April 17, 2026". The outline names three sub-areas (configure and manage VNets, configure secure access, configure name resolution and load balancing) and lists Network Watcher and Connection monitor under the Monitor domain. NV = not verified. `[n]` points to the source key at the end.

## PART A: quiz facts
2025-2026 changes
- Default outbound access: for API versions released after March 31, 2026, new VNets get subnets with `defaultOutboundAccess=false` (private subnets) and VMs there need an explicit outbound method. Portal already defaulted to private. Older API versions, Terraform pinned to old versions and existing VNets keep the old behaviour [2].
- Opt out or in: `az network vnet subnet update --default-outbound false` makes a subnet private, `true` reverses it. Existing VMs must be stopped and deallocated for the change to take effect [2]. UDR routes with next hop `Internet` break in a private subnet; same-region Storage still works; Windows activation and updates need explicit outbound [2].
- Retirements: Basic public IP retired September 30, 2025 [9]; Basic Load Balancer retired September 30, 2025 [22]; Application Gateway v1 retired April 28, 2026 [26]; NSG flow logs retire September 30, 2027 and new ones cannot be created (use VNet flow logs) [3]; Connection monitor (classic) is gone [34].
- Previews: peering route-propagation disable (`disablePeeringRoute`), standard service endpoints, Application Gateway Basic SKU [6][11][26].

VNets, subnets, address space
- Smallest subnet /29. Azure reserves the first and last address plus three more, so /29 has 3 usable IPs [38].
- Subnet ranges cannot overlap inside the VNet; connected (peered or gateway) VNets need unique address spaces [39].
- A subnet's range can change only if empty; a subnet can be deleted only if empty [38]. Each subnet takes zero or one NSG and zero or one route table [39][10].
- An Application Gateway cannot deploy into a subnet whose name starts with a number [38].
- System routes 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 and 100.64.0.0/10 have next hop `None`; they become `Virtual network` when such a range is in the VNet address space [10].

Peering and gateway transit
- Status: Initiated (first side only), Connected (both sides), Disconnected (one link deleted; delete both links and re-create) [7][8].
- Peering is not transitive. Overlapping address spaces rejected. Default Azure DNS cannot resolve names across a peering [7].
- Portal defaults: access to the peer on; forwarded traffic, gateway transit and use-remote-gateway off [7].
- A VNet that uses a remote gateway cannot have its own gateway; a VNet has one gateway; gateway transit works over local and global peering [6].
- Changing the address space of a peered VNet needs a Sync (`az network vnet peering sync`), otherwise the peering can go Disconnected [6][8].
- Global peering cannot reach the frontend of a Basic LB. Service chaining via UDR next hop works, but an ExpressRoute gateway cannot be the UDR next hop [6].

Public IP SKUs
- Standard is static only and closed to inbound until an NSG allows traffic. Basic was open by default and allowed dynamic IPv4 [9].
- Idle timeout 4-30 minutes, default 4 [9]. Public IP SKU must match the LB SKU; cannot mix Basic and Standard [9][22].
- Standard v2 IPs work only with Standard v2 NAT gateway. A zone-redundant IP needs a region with 3 availability zones [9].

System routes and UDRs [10]
- Longest prefix match first; on identical prefixes the order is UDR, then BGP, then system.
- A UDR cannot use `Virtual network peering` or `VirtualNetworkServiceEndpoint` as next hop; service endpoint routes cannot be overridden.
- A virtual appliance next hop needs IP forwarding on its NIC; put the appliance in a different subnet to avoid loops.
- A route table holds up to 400 UDRs by default (1,000 with Virtual Network Manager); service-tag routes limited to 25 per table.
- Next hop `VirtualNetworkGateway` works only with a VPN gateway. Never apply a 0.0.0.0/0 UDR or an NSG to GatewaySubnet [10][21].

NSGs and ASGs
- Custom priority 100-4096, lower number wins; no two rules with the same priority and direction [3].
- Inbound defaults: AllowVNetInBound 65000, AllowAzureLoadBalancerInBound 65001, DenyAllInBound 65500. Outbound: AllowVnetOutBound 65000, AllowInternetOutBound 65001, DenyAllOutBound 65500 [3].
- NSGs are stateful: removing an allow rule does not drop existing connections, only new ones [3].
- Inbound evaluated subnet NSG first, then NIC NSG; outbound NIC NSG first, then subnet NSG [4].
- 168.63.129.16 (DHCP, DNS, health) is not filtered by NSGs unless you use the AzurePlatform service tags [3].
- ASG: all NICs in an ASG must be in one VNet; source and destination ASGs in one rule must be in the same VNet; a single rule cannot hold multiple ASGs or service tags [5][3].

Service endpoints and private endpoints
- Service endpoints are free and enabled per subnet; the source IP seen by the service becomes the VM's private IP [11]. Enabling one closes open TCP connections to the service; IP firewall rules based on public IPs stop working; DNS still resolves to public IPs [11]. Adds a route with next hop `VirtualNetworkServiceEndpoint` that beats UDR and BGP; not usable from on-premises [11].
- A private endpoint is a NIC with a private IP; same region and subscription as its VNet but the target resource can be in another region [12]. States Approved, Pending, Rejected, Disconnected; only Approved sends traffic; each Storage subresource (blob, file) needs its own endpoint [12]. It does not by itself turn off public access; NSG and UDR apply only if the subnet's private endpoint network policy is on [12][38].

Azure DNS
- Azure DNS cannot sell domains. You need not own a domain to create its zone, but must own it to delegate to the Azure name servers [15].
- Limits: 250 public zones per subscription, 10,000 record sets per zone, 20 records per record set; TTL 1 to 2,147,483,647 seconds [15].
- CNAME not allowed at the apex or alongside another record set of the same name; apex NS and SOA are automatic and the Azure NS entries cannot be removed [15].
- Private zone: a VNet must be linked to resolve it; a VNet can link to only one zone with autoregistration; many VNets can link to one zone. Resolution across VNets does not require peering; the zone is a global resource; avoid the `.local` suffix [13].

Azure Bastion [16]
- Developer: free, shared pool, no AzureBastionSubnet or public IP, one VM at a time, no peered-VNet support. Basic, Standard, Premium need an AzureBastionSubnet /26 or larger; Basic has 2 fixed instances; Standard and Premium scale 2-50. Standard adds native client, IP-connect, shareable link, custom ports, file transfer; Premium adds session recording and private-only deployment. Upgrade only, no downgrade; Developer to a paid SKU needs a /26 subnet and a Standard static public IP.

Azure Firewall [19]
- SKUs Basic, Standard, Premium; Firewall Manager gives central policy. Basic: Threat Intel alert mode only, fixed two-VM backend, about 250 Mbps. Standard: L3-L7 filtering and threat intelligence feeds. Premium adds signature-based IDPS (over 67,000 signatures). AzureFirewallSubnet size and rule processing order: NV.

VPN Gateway [20][21]
- Subnet must be named exactly `GatewaySubnet`; /27 or larger for all SKUs except Basic (/29 allowed); creation can take 45 minutes or more. NSG or a 0.0.0.0/0 UDR on GatewaySubnet unsupported.
- Policy-based gateways are Basic SKU only, cannot be converted to route-based, PowerShell/CLI only since October 1, 2023. Basic SKU has no BGP, no OpenVPN, no zone redundancy. VpnGw1-5 (non-AZ) not for new gateways. Connection types S2S, P2S, VNet-to-VNet; same-region VNet-to-VNet has no data charge.

Load Balancer [22][23]
- Standard supports TCP, HTTP, HTTPS probes (Basic, retired, TCP and HTTP only); 99.99% SLA. Standard is closed to inbound until an NSG allows traffic; backend NICs must be in an NSG [22][25].
- Probe source 168.63.129.16 (service tag `AzureLoadBalancer`); HTTP/S probe is up only on a 200 response. Default probe interval 5 s in the portal, 15 s via CLI, PowerShell and ARM; HTTP/S probe timeout 30 s. HTTP probes cannot use ports 19, 21, 25, 70, 110, 119, 143, 220 or 993.
- One instance down: new flows go to healthy instances, existing TCP flows continue. All down: no new flows, but Standard keeps established TCP flows. A VM in a Standard LB backend pool loses default outbound access [25].

Application Gateway [26][27]
- Layer 7: URL-path routing, multi-site hosting, header rewrite, WAF (WAF_v2). v2 has autoscaling, zone redundancy, static VIP; Basic SKU is preview. v2 needs inbound ports 65200-65535 allowed in the NSG (tag NV); mixing v2 and v1 in one subnet unsupported. Billing: fixed hourly charge plus capacity units; fixed charge applies even with minimum instances at 0.

Network Watcher and troubleshooting
- IP flow verify returns Access allowed or denied plus the rule name; tests TCP and UDP only (use NSG diagnostics for ICMP); needs a running VM and a Network Watcher in the VM's region; checks NSG rules on subnet and NIC plus Virtual Network Manager admin rules [28].
- Next hop returns type, IP and route table ID; route table shows `System Route` when no UDR matched. Types: Internet, VirtualAppliance, VirtualNetworkGateway, VirtualNetwork, VirtualNetworkPeering, VirtualNetworkServiceEndpoint, MicrosoftEdge, None [31][32].
- Connection troubleshoot is agentless; tests TCP and ICMP; ConnectionStatus `Reachable` or `Unreachable`; up to 100 probes; fault types include NetworkSecurityRule, UserDefinedRoute, DIPProbeDown [33].
- Connection monitor needs the Network Watcher extension on Azure VM sources, not destinations; TCP, ICMP, HTTP tests; metrics ChecksFailedPercent, RoundTripTimeMs, TestResult; 100 monitors per subscription per region, 20 test groups [34].
- Effective security rules aggregate NIC NSG, subnet NSG and admin rules for one NIC, with CSV download [35].
- LB troubleshooting: probe-down causes are an unhealthy VM, nothing listening on the port, or an NSG or OS firewall blocking 168.63.129.16; a Deny-all NSG rule outranks the default AzureLoadBalancer allow; use a TCP probe for non-HTTP services [24].

## PART B: labs
Rules: lines from Learn pages are verified; flags composed from CLI patterns are NV, check `--help`. Use Linux VMs with `--generate-ssh-keys` (no passwords). Enable Network Watcher per region if needed: `az network watcher configure -g NetworkWatcherRG -l <region> --enabled true` [32].

### Lab 9: VNet, NSG, ASG, VM, Bastion Developer, IP flow verify
- Region: Bastion Developer is available only in certain regions [16]; East US is NOT one. Americas: Brazil South, Canada Central, Canada East, Central US, East US 2, Mexico Central, North Central US, West Central US, West US. Europe: France Central, Germany West Central, Italy North, North Europe, Norway East, Spain Central, Sweden Central, Switzerland North, UK South, UK West, West Europe. Asia Pacific: Australia Central, Australia East, Australia Southeast, Central India, East Asia, Japan East, Japan West, Korea Central, Korea South, South India, Southeast Asia. Middle East and Africa: South Africa North, UAE North. Do not use the EUAP canary regions the page also lists.
- Build the break on TCP 22 (IP flow verify cannot test ICMP [28]). Set `--default-outbound true` on lab subnets if the VM needs internet [2].
```
az group create -n rg-lab9 -l eastus2
az network vnet create -g rg-lab9 -n vnet9 --address-prefixes 10.9.0.0/16 --subnet-name snet-web --subnet-prefixes 10.9.1.0/24
az network vnet subnet create -g rg-lab9 --vnet-name vnet9 -n snet-app --address-prefixes 10.9.2.0/24
az network asg create -g rg-lab9 -n asg-web      # repeat for asg-app
az network nsg create -g rg-lab9 -n nsg9
az network nsg rule create -g rg-lab9 --nsg-name nsg9 -n Allow-SSH-web-to-app --priority 200 --direction Inbound --access Allow --protocol Tcp --source-asgs asg-web --destination-asgs asg-app --destination-port-ranges 22
az network vnet subnet update -g rg-lab9 --vnet-name vnet9 -n snet-app --network-security-group nsg9
az vm create -g rg-lab9 -n vm-web --image Ubuntu2204 --vnet-name vnet9 --subnet snet-web --public-ip-address "" --generate-ssh-keys
```
`--source-asgs`, `--destination-asgs` and any `az vm create` ASG flag are NV; if the VM flag does not exist add the NIC to the ASG with `az network nic ip-config update --application-security-groups`. Create `vm-app` the same way in `snet-app`.
- Bastion Developer: portal VM or VNet > Connect > Bastion > auth type > credentials > Connect; deploys on first connect and stays deployed [17]. CLI `az network bastion create -n bas9 -g rg-lab9 --sku Developer --vnet-name vnet9` [18]. NSG needs for Bastion: NV.
- Break: `az network nsg rule create ... -n Deny-SSH --priority 100 --access Deny --direction Inbound --protocol Tcp --source-asgs asg-web --destination-asgs asg-app --destination-port-ranges 22`. 100 beats Allow at 200, so new SSH from vm-web to vm-app fails; existing sessions survive [3]. Client usually shows `Connection timed out` (OpenSSH text, not from Learn).
- Diagnose: `az network watcher test-ip-flow -g rg-lab9 --vm vm-app --direction Inbound --protocol TCP --local 10.9.2.4:22 --remote 10.9.1.4:60000`. PowerShell `Test-AzNetworkWatcherIPFlow -Location eastus2 -TargetVirtualMachineId $vm.Id -Direction Inbound -Protocol TCP -LocalIPAddress 10.9.2.4 -LocalPort 22 -RemoteIPAddress 10.9.1.4 -RemotePort 60000` [30]. `Access Deny` result carries the rule name; Learn's default-rule example `Deny   defaultSecurityRules/DenyAllInBound`; format for a custom rule NV. Portal Network Watcher > Network diagnostic tools > IP flow verify [29]. Cross-check `Get-AzEffectiveNetworkSecurityGroup` or Effective security rules [30][35].
- Fix: change Deny to priority 300 or delete it, re-run IP flow verify, expect `Access Allow`.

### Lab 10: two VNets, peering, UDR, private DNS, Network Watcher
- No Bastion: Developer cannot reach peered VNets [16]; use run-command [37], which needs outbound 443 to Azure public IPs (without it the script may run but return nothing); new VNets default to private subnets [2], so create subnets, run `az network vnet subnet update --default-outbound true` before creating VMs (if VMs exist, stop and deallocate afterwards). Output capped at last 4,096 bytes; one script at a time [37]. Address plan 10.10.0.0/16 (vnet-a) and 10.20.0.0/16 (vnet-b), one subnet each.
```
az network vnet peering create -g rg-lab10 -n a-to-b --vnet-name vnet-a --remote-vnet vnet-b --allow-vnet-access --allow-forwarded-traffic
az network vnet peering create -g rg-lab10 -n b-to-a --vnet-name vnet-b --remote-vnet vnet-a --allow-vnet-access --allow-forwarded-traffic
az network vnet peering list -g rg-lab10 --vnet-name vnet-a --out table
```
First call alone shows Initiated; after the second both show Connected [7].
- Private DNS [14]: `az network private-dns zone create -g rg-lab10 -n lab10.internal`; `az network private-dns link vnet create -g rg-lab10 -n link-a --zone-name lab10.internal --virtual-network vnet-a --registration-enabled true` (and link-b for vnet-b). Prove: `az vm run-command invoke -g rg-lab10 -n vm-a --command-id RunShellScript --scripts "getent hosts vm-b.lab10.internal; ping -c 2 10.20.1.4"` [37]. Autoregistration on both links is allowed (each VNet links to one registering zone) [13]. Per-zone link limits NV.
- UDR and next hop:
```
az network route-table create -g rg-lab10 -n rt-a
az network route-table route create -g rg-lab10 --route-table-name rt-a -n to-b-drop --address-prefix 10.20.0.0/16 --next-hop-type None
az network vnet subnet update -g rg-lab10 --vnet-name vnet-a -n snet-a --route-table rt-a
az network watcher show-next-hop -g rg-lab10 --vm vm-a --source-ip 10.10.1.4 --dest-ip 10.20.1.4 --out table
```
Without the UDR `nextHopType` is VirtualNetworkPeering [31]; with it `None` plus the route table resource ID; system-only match reads `System Route` [32]. `az network nic show-effective-route-table -g rg-lab10 -n <nic>` shows the peering route as Invalid [10][32]. Portal Network Watcher > Connection troubleshoot reports issue type `UserDefinedRoute` [33]; CLI `az network watcher test-connectivity` is Preview [36]. Connection monitor: Network Watcher > Monitoring > Connection monitor; source VM needs the Network Watcher extension [34].
- Break 1, overlapping address spaces: create vnet-c with 10.10.0.0/16, or add 10.20.0.0/24 to vnet-a after peering; attempt `az network vnet peering create`. Example error text (page says "errors like", so examples not exact output): `Cannot create or update peering because address space of virtual networks overlap.` and `Virtual network address space <address-space> overlaps with the address space of the already peered virtual network.` [8]. Find overlap: `az network vnet show -g <rg> -n <vnet> --query "addressSpace.addressPrefixes"`. Fix: change one VNet's range; do not remove a range that holds subnets [8].
- Break 2, Disconnected: `az network vnet peering delete -g rg-lab10 --vnet-name vnet-a -n a-to-b`; check `az network vnet peering show -g rg-lab10 --vnet-name vnet-b -n b-to-a --query peeringState` expecting `"Disconnected"` (portal Status column shows Disconnected). Fix: delete the remaining link, re-create both; confirm Connected [8].

### Lab 11: Standard Load Balancer, probe break, optional Application Gateway
- Base commands follow the CLI quickstart [25]: Standard public IP, `az network lb create --sku Standard`, probe, rule, NSG, NICs, VMs, then `az network nic ip-config address-pool add`. Skip Bastion and NAT gateway to avoid hourly charges.
- Install nginx before joining the pool (VMs in a Standard LB pool lose default outbound [25], so `apt-get` fails afterward): set `--default-outbound true` on the subnet, create VMs with `--custom-data` (cloud-init) that installs nginx, then join the pool. Backend NICs must be in an NSG; the quickstart opens port 80 inbound at priority 200.
- Probe: `az network lb probe create -g rg-lab11 --lb-name lb11 -n probe80 --protocol tcp --port 80`. Test: browse the frontend public IP; it alternates between VMs [25].
- Break: `az network nsg rule create -g rg-lab11 --nsg-name <nsg> -n Deny-LB-Probe --priority 150 --direction Inbound --access Deny --protocol '*' --source-address-prefix AzureLoadBalancer --destination-port-range 80`. A custom deny at 150 outranks default AllowAzureLoadBalancerInBound at 65001 [3][24]. Blocking the probe is documented as unsupported and NSG rules can take delayed effect [23]; wait a few minutes. Symptom: browser hangs on the frontend IP (all probes down means no new flows) [23].
- Diagnose: check probe and backend health in the load balancer's metrics (metric names Health Probe Status, Data Path Availability NV); Network Watcher > Connection troubleshoot to the backend shows fault `DIPProbeDown` ("The SLB health probe reports the backend DIP as Down") [33]; IP flow verify on a backend VM `--direction Inbound --protocol TCP --local <vm-ip>:80 --remote 168.63.129.16:60000` should return Deny with the rule name [24][28]. Fix: delete the rule, or give an allow for the `AzureLoadBalancer` tag a lower priority number than the deny.
- Optional Application Gateway: Standard_v2 bills a fixed hourly charge plus capacity units, even with minimum instances at 0 [27]. Learn's East US example $0.246/hr, about $179.58 per 730-hour month for the fixed part alone; WAF_v2 $0.443/hr; a partial hour bills as a full hour [27]. (The recon batch 2 retail API fixed rate of $0.20/h differs from these page examples; the lab must say "check the pricing calculator".) Needs a dedicated subnet whose name does not start with a number [38]; NSG on that subnet must allow 65200-65535 inbound for v2 [26]. Delete it as soon as the lab ends.

## Source key (https://learn.microsoft.com/en-us/...)
1 credentials/certifications/resources/study-guides/az-104 | 2 azure/virtual-network/ip-services/default-outbound-access | 3 azure/virtual-network/network-security-groups-overview | 4 azure/virtual-network/network-security-group-how-it-works | 5 azure/virtual-network/application-security-groups | 6 azure/virtual-network/virtual-network-peering-overview | 7 azure/virtual-network/virtual-network-manage-peering | 8 troubleshoot/azure/virtual-network/virtual-network-troubleshoot-peering-issues | 9 azure/virtual-network/ip-services/public-ip-addresses | 10 azure/virtual-network/virtual-networks-udr-overview | 11 azure/virtual-network/virtual-network-service-endpoints-overview | 12 azure/private-link/private-endpoint-overview | 13 azure/dns/private-dns-overview | 14 azure/dns/private-dns-getstarted-cli | 15 azure/dns/dns-zones-records | 16 azure/bastion/bastion-sku-comparison | 17 azure/bastion/quickstart-host-portal | 18 cli/azure/network/bastion | 19 azure/firewall/overview | 20 azure/vpn-gateway/vpn-gateway-about-vpngateways | 21 azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings | 22 azure/load-balancer/skus | 23 azure/load-balancer/load-balancer-custom-probe-overview | 24 troubleshoot/azure/load-balancer/load-balancer-troubleshoot-health-probe-status | 25 azure/load-balancer/quickstart-load-balancer-standard-public-cli | 26 azure/application-gateway/overview-v2 | 27 azure/application-gateway/understanding-pricing | 28 azure/network-watcher/ip-flow-verify-overview | 29 azure/network-watcher/diagnose-vm-network-traffic-filtering-problem | 30 azure/network-watcher/diagnose-vm-network-traffic-filtering-problem-powershell | 31 azure/network-watcher/next-hop-overview | 32 azure/network-watcher/diagnose-vm-network-routing-problem-cli | 33 azure/network-watcher/connection-troubleshoot-overview | 34 azure/network-watcher/connection-monitor-overview | 35 azure/network-watcher/effective-security-rules-overview | 36 cli/azure/network/watcher | 37 azure/virtual-machines/linux/run-command | 38 azure/virtual-network/virtual-network-manage-subnet | 39 azure/virtual-network/virtual-network-vnet-plan-design-arm

## Confidence and caveats
High for facts and URLs. Medium for lab flags marked NV (composed from CLI patterns; run `--help`). NV list: IP flow verify rule-name format for custom NSG rules; Bastion Developer source IP or NSG needs; LB metric names; AzureFirewallSubnet size and rule processing order; the `GatewayManager` tag for the Application Gateway 65200-65535 rule; per-zone private DNS link limits. Page-date conflict: `virtual-network-manage-subnet` (2025-07) still calls Private Subnet "Preview"; the default-outbound page (2026-07) says portal subnets already default to private; the newer page was followed. Stale text: peering and troubleshooting pages carry an old line about "Basic" load balancer constraints; the LB SKUs page confirms Basic retired September 30, 2025.
