# Round 1: security specialist

Untrusted content: none (it read only repo files).

## What could go wrong
1. A crafted backup file runs script. MD-102 restore (`importFile`, app.html:724-737) only checks that `d.q` exists; line 527 puts `a.right` and `a.total` from the file into innerHTML unescaped; `'unsafe-inline'` also allows inline handlers. Already logged as SEC-007. Medium, blocks a Public merge.
2. Prototype pollution on restore: `Object.assign(store, JSON.parse(...))` with a `__proto__` key. Low.
3. Lab guide runs up a bill or exposes a VM (open RDP 3389 / SSH 22, VPN gateway or Bastion left running, soft-deleted vaults).
4. Lab commands hit the wrong subscription (Jon also has work tenants).
5. Secrets or IDs pasted into Word documents committed to a public repo.
6. Local preview (`astro dev` / `astro preview`) ignores `staticwebapp.config.json`, so a CSP break only shows after deploy.

## Controls
- must (1, 2): restore builds a fresh store from known fields only (attempts, q, plan, lab, run, exam); numbers type-checked, strings length-capped, `__proto__` and `constructor` dropped, file size capped (about 2 MB); otherwise "not a valid backup" and the old store is untouched. Same for the paste box (line 827).
- must (1): every value written to innerHTML goes through `esc()`, including numbers from the store.
- must (1): new unique `KEY` (for example `az104.lab.v1`).
- must (1): Learn, YouTube, Pluralsight, CBT Nuggets links are `https://` only, escaped, `target="_blank" rel="noopener noreferrer"`. No YouTube embeds.
- must: the single inline-script app fits the existing `/exam_apps*` CSP route; no `connect-src`, no `eval` or `new Function`, no new external origins; do not change `staticwebapp.config.json`.
- must (3, 4): every lab opens with a pre-flight block (check subscription with `az account show` / `Get-AzContext`; one resource group per lab; budget with alerts, stating alerts do not stop spending; VM auto-shutdown). Every lab ends with Clean up and a Cost line naming costly items. Resource group deletion shown with its confirmation prompt.
- must (3): no inbound RDP or SSH from `*`; use Bastion (cheapest suitable SKU), Run Command, or an NSG rule limited to Jon's IP and deleted after the lab. The "break it" lab that opens a port closes it in the same lab.
- must (5): placeholders only (`<your-subscription-id>`); passwords prompted or SSH keys; no real keys, SAS tokens or connection strings; any SAS taught is short-lived.
- must (6): local preview bound to localhost only (no `--host`).
- should (6): a node test that built HTML has no `eval` / `new Function` and every href is `https://`.
- should: teach Owner on the lab subscription only, MFA, delete practice service principal secrets.
- could: self-host fonts or drop Google Fonts.

## Must not do
`eval`, `new Function`; unescaped innerHTML; storage writes without try/catch; Python `subprocess(shell=True)` in the docx generator; adding npm packages (Playwright is not in package.json; do not install without asking Jon); python-docx outside the venv; `curl | sh` or `-ExecutionPolicy Bypass` in lab steps.

## Tests that prove it
- Backup with `"right":"<img src=x onerror=alert(1)>"` and a `__proto__` key: rejected or rendered as text; store prototype unchanged.
- Malformed JSON, non-object, 5 MB file all leave the existing store intact.
- All hrefs in the built page start with `https://` and carry `noopener noreferrer`.
- Built page contains no `eval(` and makes no network calls.
- Grep of docx text finds no GUID-shaped IDs and no strings like `AccountKey=`, `sig=`, `password=`.
- Every lab contains "Clean up" and "Cost".

## Assumptions
- Word documents committed in the repo (lab-copy publishes only top-level `.html`, so not deployed; repo is public, so no personal data). Windows "Claude output folder" is unset: keep in repo and ask Jon.
- python-docx pinned with `>=`, version to confirm.

## Recon requests
- CVE: python-docx and lxml, current versions and advisories.
- Azure Bastion Developer SKU: regions, cost, which labs.
- Hourly cost of VPN Gateway (Basic, VpnGw1), Azure Firewall Basic, Standard public IP, Log Analytics ingestion.
- Recovery Services vault and Key Vault soft delete: retention, and whether charges continue.
- Can an Azure budget action group automatically stop or deallocate VMs?
