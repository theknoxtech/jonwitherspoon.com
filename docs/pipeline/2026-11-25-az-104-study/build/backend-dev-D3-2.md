Untrusted content: none. The Recon pack and repo files were read as data only.

# Backend dev D3, batch 2

## Done
- Extended `exam_apps/az-104/source/d3.js` from 24 to 105 questions (81 new, ids 3025 to 3133 with gaps, no id reused). The 24 originals are unchanged; only the header comment was updated to "ids 3001-3133".
- Facts come only from recon/05-compute-pack.md and recon/08-lab-safety-and-prices.md. No NV item is stated as fact. The two new `az vm`/`az vmss` default-exposure links use the CLI reference pages that recon 08 names.
- Final count 105 (24 old + 81 new). That is below the 108 target on purpose: the pack's verified facts ran out for the rest (see Recon requests).

## Counts (whole file, new batch in brackets)
- Topics: ARM and Bicep 8 (5 new); VM encryption and availability 32 (25 new, includes disks, resize, quota, SKU errors, auto-shutdown, availability sets, az vm create defaults); VM extensions and Run Command 9 (7 new); Scale sets and autoscale 11 (8 new); App Service and slots 23 (18 new); Containers 22 (18 new).
- Select-N: 21 of 105 (20 percent; 4 original, 17 new). Stems never type "Select N".
- Ordering (addo): 7 (2 original, 5 new: PowerShell export to Bicep, CLI resize, autoscale setup, slot swap with preview, Container Apps setup).

## Check
- Script `check-d3.mjs` in the session scratchpad loads h.js and d3.js in a node:vm context and checks: no throw, unique ids, range 3001-3999, domain 3, link starts https://learn.microsoft.com/en-us/, correct answer not the longest, 3 or more wrong answers on single-answer questions, no duplicate option text, no "Select N" in stems, no dash characters, all 24 originals present.
- Red first: against the original file with a minimum of 80 it failed (total 24). A deliberately broken copy (duplicate id 3025) failed with "duplicate id 3025". The first draft of the new batch failed the LONG rule on 26 questions; fixed.
- Green: final d3.js prints `total 105 selectN 21 (20%) ordering 7` and PASS (exit 0).
- I did not run build.mjs or the repo test suite, as instructed. The chunk declares no top-level const or let, so it will not clash with the other domain files when the build joins them into one script.

## Facts skipped (not used, and why)
- ARM/Bicep deploy commands, what-if and Complete/Incremental modes: NV in the pack.
- VM disk types and limits, VM extensions (Custom Script, cloud-init), moving a VM to another resource group, subscription or region (new in the April 2026 outline): NV.
- App Service plan creation commands, custom DNS mapping, WEBSITES_PORT symptoms, VNet integration details beyond the swap list: NV.
- ACI `az container create` syntax and port mismatch: NV. Windows Run Command ID (`RunPowerShellScript`) and `--zones` on vmss create: NV.
- Bastion Developer and auto-shutdown time format `1800`: Bastion belongs to D4, and `1800` is NV. Auto-shutdown default time zone (UTC) and the DevTestLab provider were used.
- Conflict to resolve: the pack says "a Consumption-only environment capped at 2 cores and 4Gi", while the existing question 3023 (and the same pack line) says Consumption goes to 4.0 vCPU and 8.0 Gi. I used neither new figure.
- Pack items in the future (custom backup linked database changes from 2028) and the Retail Prices API facts were left out as low exam value or not D3.

## Recon requests
1. ARM/Bicep deployment: "On learn.microsoft.com, what are the exact Azure CLI and PowerShell commands to deploy a Bicep file or ARM template to a resource group and to a subscription (az deployment group create, az deployment sub create, New-AzResourceGroupDeployment), the exact what-if command and result change types (Create, Modify, Delete, NoChange, Ignore), and how do Incremental and Complete deployment modes differ for resources not in the template? We need this for AZ-104 D3 practice questions on ARM templates and Bicep."
2. Moving a VM: "What does Learn say about moving an Azure VM to another resource group, subscription or region (Resource Mover, the portal Move option, az resource move, which dependent resources move with it, and what stays behind such as the NIC, disks, public IP)? New in the April 17, 2026 AZ-104 outline."
3. VM extensions and cloud-init: "For Azure VMs, what does Learn say about the Custom Script Extension (Windows and Linux): how it is added by CLI/PowerShell/ARM, the 90 minute limit, that it runs once per configuration, and how cloud-init custom data differs (Linux only, first boot only)?"
4. Managed disks: "What are the managed disk types (Standard HDD, Standard SSD, Premium SSD, Premium SSD v2, Ultra), their key differences and size limits, how to change a disk type (deallocate needed or not), and what Learn says about snapshots and shared disks?"
5. App Service networking, plans and DNS: "What does Learn say about App Service VNet integration (regional, required plan tiers, subnet size), private endpoints, access restrictions, and the steps to map a custom domain (A record plus TXT verification, CNAME, asuid)? Include plan creation commands (az appservice plan create --sku) and which tiers support Always On, autoscale and slots count for Premium and Isolated."
6. ACI syntax and Container Apps: "What are the exact az container create parameters (image, cpu, memory, ports, restart-policy, ip-address, dns-name-label) and the restart policy values with their behavior? For Container Apps, what are the exact limits for the Consumption-only environment versus workload profiles (vCPU and memory per replica), revisions modes (single, multiple) and traffic splitting?"
7. Scale sets: "What does Learn say about Flexible versus Uniform orchestration (instance limits, fault domain and zone behavior, autoscale support), scale-in policies (Default, NewestVM, OldestVM), automatic instance repairs, and the --zones parameter on az vmss create?"
8. Availability: "What are the VM availability zone SLAs (99.99 percent), the difference between zonal and zone-redundant, and proximity placement groups and dedicated hosts basics on Learn?"
