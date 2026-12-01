# Round 2: security specialist

Untrusted content: none (read only repo files, recon and CVE report).

## UX proposal
- Agree: new KEY; Lab 0 "Protect your wallet"; cost at top; tickable clean-up; break/fix with the fix collapsed; paid courses only in Word; "labs with clean-up not done" on Progress.
- Object (Low): UX named resource groups `rg-lab<N>-*`, ops named them `rg-az104-labNN`; two names cause clean-up misses. Use `rg-az104-labNN` everywhere.
- Improve: cost line in a fixed format.

## Ops proposal
- Agree: Node-only build.mjs with `node:vm`, explicit ids, md and docx sources, `.venv/` in `.gitignore`, localhost preview.
- Object (Medium): build.mjs has no security checks. Fold the HTML checks into it.
- Improve: the check that KEY differs from md-102's becomes a must.

## Revised proposal

### (1) Restore validation (must; threat: a shared "backup" file or pasted text puts script on a shared origin, or wipes or corrupts progress)
- One `validateStore(obj)` used in three places: localStorage load (md-102 line 196 uses the same `Object.assign` path), file import, paste box.
- Check size before `JSON.parse` (`file.size`, `value.length`): reject anything over 512 KB.
- Build a fresh `{}`. Copy only keys matching a regex (drops `__proto__` and `constructor` without special cases):
  - `q`: key is a known question id; value `{seen:int>=0, right:int 0..seen, last:bool|null}`.
  - `plan`: key `^\d+-\d+$`; value cast to bool.
  - `lab`: key `^[a-z0-9]+-\d+-\d+$`; value `true`.
  - `attempts`: array, keep last 60. `ts` finite number. `mode` and `label` strings of 80 characters or fewer. `right` and `total` ints with `right<=total`. `dom` keys `1`..`5`, each value `[int,int]`.
  - `exam` and `planStart`: `^\d{4}-\d{2}-\d{2}$`. Keep `planStart`, or every restore resets the schedule.
  - `run`: always dropped on restore.
- If any check fails: "Not a valid backup" via textContent; old store unchanged.
- Rendering: every value placed in innerHTML goes through `esc()`, numbers included (md-102 `esc`, line 231, covers `& < > " '`). textContent for status messages.
- md-102 is not edited. No new SEC row and SEC-007 unchanged (Info, owner-known). The next review run adds a note under SEC-007 in `docs/security/review-later.md`: "az-104 `validateStore` can be ported." Jon decides.

### (2) Every lab must contain (threat: surprise bill, exposed VM, wrong tenant)
- Pre-flight: `az account show` / `Get-AzContext` with the lab subscription name checked; `rg-az104-labNN`; region pinned to East US 2 (Bastion Developer not offered in East US).
- Cost line: "Approx. East US retail, 2026-11-25; check the pricing calculator." Quotes recon/02 rates for the items used (B2s Linux $0.0416/h, Firewall Basic $0.395/h plus $0.065/GB, VpnGw1 $0.19/h). States that budgets only notify, about 24 hours late, so VM auto-shutdown is the real guard.
- Access: no inbound 22 or 3389 from `*`, Internet or Any. Use Bastion Developer (same VNet only) or `az vm run-command invoke` (required for the peering lab). A "break it" step that opens a port closes it in the same lab.
- Clean-up: Key Vault created with `--retention-days 7`, purge protection off, then `az keyvault list-deleted` and purge. Recovery Services: stop backup and delete backup data BEFORE deleting the resource group. Then delete the resource group with its confirmation prompt.
- Placeholders only, passwords prompted, any SAS short-lived.

### (3) Keep or drop
- Build now: HTML checks in build.mjs (should becomes must for Public); the KEY check (must); clean-up-not-done list (should); least-privilege and MFA paragraph, content only (should).
- Drop: self-hosted fonts (could).

### (4) Tests and grep patterns
QC tests:
- Backup with `"label":"<img src=x onerror=alert(1)>"` renders as text.
- A `__proto__` key leaves `({}).polluted` undefined.
- `right>seen`, `right>total` or a bad date is rejected.
- A 1 MB input, malformed JSON or a non-object leaves the store unchanged.
- A valid round trip keeps `planStart`.

Docx: grep unzipped `word/document.xml`, `word/_rels/document.xml.rels` and the `.md`/`.json` sources. They must NOT match:
- `[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}`
- `AccountKey=|SharedAccessSignature|DefaultEndpointsProtocol|[?&]sig=|-----BEGIN|ssh-rsa AAAA`
- Jon's email
- `http://`
- `curl[^|]*\|\s*(ba)?sh|ExecutionPolicy Bypass|Invoke-Expression|\biex\b`
- `source-address-prefix(es)?\s+['"]?(\*|Internet|Any)` near `22|3389`
Each lab must contain `Clean up`, `Cost` and `az account show`.

Built HTML must NOT match `eval\(|new Function|<iframe|youtube\.com/embed|fetch\(|XMLHttpRequest|WebSocket|sendBeacon|md102\.lab\.v1|Object\.assign\(\{attempts`; must contain `az104\.lab\.v1`; every href `https://`; every `target="_blank"` carries `rel="noopener noreferrer"`.

## Assumptions
512 KB cap; East US 2 as the lab region.

## Recon requests
Confirm `az keyvault purge --name <vault>` syntax and whether it needs `--location`; confirm the B2s Windows price includes the licence.
