Untrusted content: none (recon packs were read as data only).

# Backend dev D4, batch 2: report

## Done
`exam_apps/az-104/source/d4.js` grew from 19 to 86 questions (ids 4001-4086). The original 19 are unchanged byte for byte; only the header comment on line 1 now says "ids 4001-4086". Facts come only from recon/06-networking-pack.md and recon/01 and 08 (Bastion Developer: one VM at a time, same VNet only). Nothing marked NV was used.

## Counts (checked by script)
- Total 86: 65 single-answer, 15 select-N (17 percent), 6 ordering (4 new: 4036 private DNS, 4037 public DNS delegation, 4038 IP flow verify fix, 4039 LB probe diagnosis).
- Topics: Load balancing and DNS 17, Virtual network peering and routes 16, Network Watcher 10, VNets and subnets 8, Azure DNS 8, NSGs and ASGs 7, Service and private endpoints 7, Azure Bastion 5, Azure Firewall 3, VPN Gateway 3, Public IP addresses 2.
- New questions cover: reserved/private subnets and default outbound, system routes, public IP SKU rules, peering defaults/gateway transit/sync/DNS, UDR next-hop limits, GatewaySubnet, NSG default rules/priority/ASG limits, NSG flow log retirement, service vs private endpoints (states, subresources, region), Azure DNS zones/limits/private zone links, Standard LB probes/flows/outbound, Application Gateway v2 (L7, WAF_v2, ports, billing), Bastion SKUs, Firewall SKUs, VPN Gateway basics, Network Watcher tools.

## Facts skipped
- All NV items (AzureFirewallSubnet size and rule order, IP flow verify custom rule name format, Bastion NSG source, LB metric names, GatewayManager tag, private DNS link limits, lab CLI flags marked NV).
- Not used because the pack has nothing verified: Front Door, Traffic Manager, Azure Firewall rule processing, ExpressRoute, NAT gateway beyond one v2 line, DNS record types such as alias records, Azure DNS Private Resolver, load balancer rules/NAT rules/outbound rules detail, Basic Application Gateway SKU (preview), previews (peering route propagation, standard service endpoints).
- Pack details not turned into questions (low value or already covered): HTTP probe blocked-port list, LB metrics, Connection monitor limits (100 per region, 20 test groups), route-table limit of 400 UDRs, NSG flow log date, public IP idle timeout 4-30 minutes, Standard v2 public IP with Standard v2 NAT gateway, Application Gateway v1/v2 mix in one subnet, Bastion Developer upgrade needs.

## Verification
Throwaway checker `check-d4.mjs` in the session scratchpad loads h.js plus d4.js in a node:vm context. Rules: no throw, ids unique and 4001-4999, domain 4, original 19 unchanged, link starts https://learn.microsoft.com/en-us/, no typed "Select N", correct answer not the longest option (all questions, per the build rule), at least 3 wrong answers on single-answer questions, no duplicate options, option length 110 or less, explanation/stem 330 or less.
- RED: first run on the old 19-question file failed ("count 19 < 80"). A deliberately broken copy (duplicate id 4029) failed with "load threw: duplicate id 4029". First candidate failed five "correct is longest" checks, then 4051; all were fixed.
- GREEN: final run on d4.js printed PASS (total 86, single 65, multi 15, order 6).
- Not run, as instructed: build.mjs and the repo test suite.

## Files changed
- D:\Personal Src\jonwitherspoon.com\exam_apps\az-104\source\d4.js (67 questions appended, header comment updated).
- D:\Personal Src\jonwitherspoon.com\docs\pipeline\2026-11-25-az-104-study\build\backend-dev-D4-2.md (this report).

## Notes for the orchestrator
- The built index.html is now stale; someone must run build.mjs once all domains are done. A test in tests/az104.test.mjs may assert the old question counts; I did not check.
- The app's SEQ_NAMES list names the sequences by index; new ordering questions fall back to the topic name, which works.
- 4059 (VM in a Standard LB pool loses default outbound) and 4023 draw on pack facts that also appear in labs; they are phrased as plain scenarios, not as lab steps.

## Recon requests
1. Azure Front Door and Traffic Manager (outline: configure load balancing). Question for Recon: "On learn.microsoft.com, what are the verified differences between Azure Traffic Manager (DNS-based, routing methods: priority, weighted, performance, geographic, multivalue, subnet), Azure Front Door (Standard vs Premium, layer 7 global routing, WAF), Application Gateway and Azure Load Balancer? Give the load-balancing-options decision criteria (global vs regional, HTTP vs non-HTTP), the Traffic Manager endpoint monitoring behaviour, and current retirement or SKU changes, with URLs." Needed: stems like "global HTTP site with failover across regions".
2. Azure Firewall details marked NV: "What is the required size and name of AzureFirewallSubnet and the order in which Azure Firewall processes NAT, network and application rules (and DNAT versus network rule precedence)? Include Azure Firewall Basic's management subnet requirement if any." Needed for firewall questions beyond SKUs.
3. NAT gateway and outbound options: "How many public IPs can a NAT gateway use, what are its idle timeout and SNAT limits, and how does it relate to default outbound access and to a Standard load balancer outbound rules, for the 2026 default private subnet?" Needed for explicit outbound method questions (pack gives only one NAT v2 line).
4. Azure DNS record types and Private Resolver: "On Learn, what are the Azure DNS alias records (what resources they target, apex support), the supported record types in public and private zones, and what Azure DNS Private Resolver inbound and outbound endpoints do (subnet requirements, forwarding rulesets)?" Needed for name resolution questions on hybrid DNS.
5. Load balancer rules: "On Learn, how do Azure Load Balancer distribution modes (5-tuple hash, source IP affinity), inbound NAT rules, floating IP, HA ports and outbound rules work, including TCP reset and idle timeout defaults for Standard?" Needed for load-balancing-rule and NAT questions.
6. VPN and ExpressRoute basics: "On Learn, which VPN Gateway SKUs are current for new gateways in 2026 (AZ SKUs), what are the P2S protocols and authentication options per SKU, and how do ExpressRoute and VPN gateway coexistence and peering types (private, Microsoft) work?" Needed beyond the single VPN pack section.
7. Private DNS auto-registration and link limits: "What record types does private DNS auto-registration create, and what are the current per-zone limits for virtual network links and linked-with-registration VNets?" (pack marks limits NV).
