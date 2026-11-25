# Round 2: UX specialist

Untrusted content: none.

## Security
- Agree: strict restore, `esc()` on everything, https-only links with `noopener noreferrer`, no embeds, pre-flight block, Clean up and Cost in every lab, no RDP or SSH open to the internet, placeholders only, preview on localhost.
- Improve: pre-flight prints the subscription name and asks "Is this your lab subscription?" (work tenants are the realistic mistake).

## Ops
- Agree: explicit ids by domain range (1001+ ...), `build.mjs` checks, Node-only commands.
- Object: "about 60 changed lines" in `app.html` is too low; the must-level lab format (cost, break/fix pairs with the fix collapsed, tickable cleanup) changes the lab renderer and every new string needs `esc()`. Plan about 150.
- Object: `labs.md` plus `labs.js` are two sources that will drift (see decision 4).
- Object: `status: live` on the prototype. Use `in-progress` (labs.astro supports it); switch to `live` at full build.

## Decisions
1. Study plan, 12 weeks (must). One page per week, columns: Week | Domain (weight) | MS Learn path and modules | Video (label) | Pluralsight / CBT Nuggets (label) | Lab | App checkpoint (domain drill 80% or more).
   - Wk 1 Prerequisites path, Lab 0, baseline diagnostic. Wk 2-3 Identities and governance. Wk 4-5 Storage. Wk 6-7 Compute. Wk 8-9 Networking. Wk 10 Monitor and maintain (Learn title in brackets: "Monitor and back up"). Wk 11 Savill Cram v2 as a revision pass, his "AZ-104 Azure Administrator Study List" playlist for weak topics, official practice assessment (aka.ms/AZ104-PA). Wk 12 two mocks, weak-domain drills, exam sandbox.
   - Cover page states the outline version: "as of April 17, 2026, checked on <date>; recheck before booking".
   - Labels (must): "Current outline" (date verified after April 2026): Pluralsight Identities, Storage, Networking, Monitor (Sep 2026). "Predates April 2026 outline, revision only": Savill Cram v2 (Feb 2024), Pluralsight Compute (Jan 2025) and Exam Prep (Jul 2024), CBT Nuggets (Oct 2025). "Not verified, check before use": only in a "To check" box in the Word plan, never in the app.
2. Labs (must). Lab 0 sets a budget alert, auto-shutdown, `rg-az104-labNN` naming, and region East US 2 (Bastion Developer is not offered in East US). Each lab notes its MicrosoftLearning lab number as a maintained fallback.
   | # | Lab | Domain | Access | Cost |
   |---|---|---|---|---|
   | 1 | Entra users, groups, SSPR | D1 | none | free |
   | 2 | RBAC and custom role | D1 | none | free |
   | 3 | Policy, locks, tags | D1 | none | free |
   | 4 | Storage: blob tiers, lifecycle, versioning, SAS | D2 | none | cents |
   | 5 | Azure Files, snapshots, soft delete | D2 | Run Command | cents |
   | 6 | ARM/Bicep VM deploy, encryption at host | D3 | Bastion Developer | B2s |
   | 7 | Scale set, availability | D3 | Run Command | B2s x2 |
   | 8 | App Service, ACI, Container Apps | D3 | none | low |
   | 9 | VNet, subnets, NSG/ASG, break-and-fix a port | D4 | Bastion Developer | B2s |
   | 10 | Peering, routes, DNS, Network Watcher | D4 | Run Command (Developer cannot reach peered VNets) | B2s x2 |
   | 11 | Load balancer (Application Gateway optional) | D4 | Run Command | costly if App Gateway (about $0.20/h) |
   | 12 | Monitor, alerts, processing rules, Log Analytics, Backup vault and restore | D5 | Run Command | Log Analytics ingestion; cleanup stops backup and deletes data first |
   VPN Gateway (about $0.04 to $0.19/h) and Firewall Basic (about $0.40/h) are reading only, marked costly, no build step (should). Prices are approximate East US retail; check the pricing calculator.
3. Scope. Prototype (must): Mock and Diagnostic draw by domain weight (`alloc()`); 100 questions split 24/19/24/19/14 covers the 60-question diagnostic (about 15/11/15/11/8); labs in the app: Lab 0, 4, 6, 9. Full (should): about 450 questions (about 5 per outline bullet), all 13 labs. Banner (should) when a domain pool is smaller than its draw.
4. One source (must): `docs/study/az-104/labs.json`. Node and Python both read JSON natively; markdown would need a hand-written parser. `build.mjs` injects it into the app and fails if any lab lacks `cost`, break/fix or `cleanup`. `make_docs.py` renders it to Word. The study plan stays in `study-plan.md` (no app twin); the app's WEEKS stays short and generic.

## Assumptions
Exam about 12 weeks out; East US 2 region; paid courses appear in Word only; status chip `in-progress` until full build.
