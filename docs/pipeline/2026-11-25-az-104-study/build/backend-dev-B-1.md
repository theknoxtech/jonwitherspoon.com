Untrusted content: none (recon files and repo files only; no instructions found in them).

# Backend dev B (documents), report 1

## Files (all in docs/study/az-104/)
- labs.json: 13 labs (ids 0 to 12), exact record shape, about 150 KB of pretty JSON. Checked by a node script (13 labs, shape, Pre-flight first, cost prefix, at least 2 break pairs, cleanup[0] "Clean up the lab: ", no --yes, no GUID/email/http://).
- study-plan.md: cover line, exam facts, how to use, weekly routine, "Keep your bill small", 12 week tables (one per week), "To check before use" box (bullets, not a table).
- make_docs.py: about 270 lines (the brief said about 120; the front matter text, hyperlink code and the deterministic zip step add the rest). python-docx only, no subprocess.
- requirements.txt: `python-docx==1.2.0`.
- study-plan.docx (42 KB) and labs.docx (71 KB): generated, committed-ready.

## Read-back (AZ104_PYTHON, python-docx re-open)
- Plan: 12 tables; labels "Current outline", "Predates the April 2026 outline, revision only", "To check before use" all present.
- Guide: 13 "Lab N:" headings, each followed by Cost, Break it, Fix it, Clean up in that order. Guide has 0 tables.
- Rerun is deterministic: two runs give identical SHA-256 (labs 3613DB57..., plan 05B346D8...).
- Scan of labs.json, study-plan.md, make_docs.py and the docx XML (document, rels, core, unescaped): no GUID, AccountKey=, SharedAccessSignature, sig=, BEGIN, ssh-rsa, curl|sh, ExecutionPolicy Bypass, Invoke-Expression, email, or open 22/3389. `http://` appears only in the XML namespace URIs of the docx format (schemas.openxmlformats.org etc.), which my scan excludes; no link uses http.
- Not run: the repo's `node --test` suite (it builds into dist/ and others are mid-change). Not run: pytest (none for my files; the checks above were throwaway scripts in the scratchpad, red first, then green).

## Steps replaced or hedged because recon marked them NV
Portal path, or "run <cmd> -h", instead of a composed command: `az ad user create`, `az ad group create`, `az ad group member add` (Lab 1); role.json Actions list (points to the Learn custom-roles-cli example), role delete and update (Lab 2); `az tag update` (Lab 3; the Allowed locations parameters are portal only); `az storage blob set-tier`, `blob copy start` (Lab 4); `az storage share-rm create` and the cifs credentials file contents (Lab 5); `az deployment group create` (Lab 6; the verified export then decompile route is used); App Service plan and app create, `az container create` (Lab 8); `az network nsg rule delete`, NIC-to-ASG flag (Lab 9); most LB create commands (Lab 11, portal plus the quickstart link); workspace create, daily cap, alert processing rule (Lab 12, `-h` or portal). Budget CLI skipped (portal only). New-AzResourceGroup is "run Get-Help". `az vm auto-shutdown` uses `--time 18:00` (the documented form), not `1800`.
Exact error text is quoted only where recon marks it exact (quota, SKU, provider registration, swap, Windows file errors, RoleDefinitionHasAssignments, vault delete). Others (lock, AuthorizationFailed, ACI pull, ASG deny, peering overlap) are described, not quoted.
Rewritten from recon: rg-labN to rg-az104-labNN, eastus/centralus to eastus2, `--yes` removed from every command (group delete shows its confirmation; portal text "type the group name" is the verified one, the CLI prompt wording is not claimed).

## Could not verify
- Whether `az vm create --public-ip-address ""` or `az vmss create` adds an NSG rule for 22 from Any, or (vmss) a public load balancer. Labs add a Verify step to check effective rules and delete any such rule.
- Whether Bastion Developer needs an NSG rule for 22 from a particular source (recon NV); labs say use Run Command instead of opening 22.
- Prices for storage, Files, App Service S1, ACI, Container Apps, Standard LB, Log Analytics and backup: "no rate listed in the research" in each cost field. Linux B2s only ($0.0416/h).
- Whether deleting a resource group succeeds while soft-deleted backup items exist (Lab 12 says so and uses a separate vault group).
- Basic portal names not spelled out in recon (Resource groups > Create, Access control (IAM), Load balancers > Create) were used as common navigation.

## Interface
labs.json shape exactly as in the brief. `cleanup`, `verify`, `prereq`, `exam` are string arrays; commands inside them are inline text. Lab 12 has a second group, rg-az104-lab12-vault.

## Recon requests
1. Does `az vm create ... --public-ip-address ""` (and `az vmss create`) create an NSG rule allowing 22 from Any, or a public load balancer?
2. Does Bastion Developer need an NSG allowance for port 22 from a specific source?
3. Confirm `az group delete` prompt wording, and the `az backup protection disable` / `az backup vault delete` behaviour without a confirm flag.
