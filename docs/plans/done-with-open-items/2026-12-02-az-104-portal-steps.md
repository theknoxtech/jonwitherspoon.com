**Status:** Built, awaiting merge into dev (Jon approved the merge 2026-12-02). Hardened on branch plan/az-104-portal-steps; QC rounds 1 to 3 and security review run 1 passed.
**Open items:** SEC-018 to SEC-020 in [review-later](../../security/review-later.md); portal routes for the Clean up steps (deferred by Jon, [backlog](../backlog.md)); lab 12 clean-up step 3 still says to disable soft delete under Security Settings (follow-up run); older Portal prose in the labs not reconciled with the new portal steps (lab 5 "File shares" vs "Classic file shares", possible duplicates); lab 5 -y note is not from Learn; wording mixes "unconfirmed" and "not confirmed"; nothing checked in a live portal; Labs tab not yet viewed in a browser.

# Azure portal steps next to the CLI steps in all 13 AZ-104 labs

## Summary (one screen)

- **What it does:** Every lab step that has an Azure CLI command also gets a portal (GUI) route, and every break-it item gets a portal way to cause and fix it, so the learner can use either. The route shows in the Word lab guide and in the app's Labs tab.
- **Size:** Small, because it extends three existing files in one way (data, Word renderer, app renderer); the request fixes every change.
- **Exposure:** Public, because the app is served from jonwitherspoon.com; Critical, High and Medium findings block the merge.
- **Code-size target:** about 40 lines of code (`make_docs.py`, `app.html`, `build.mjs`, one test); content growth in `labs.json` of roughly 150 to 220 short portal steps.
- **Must controls:** (1) Portal text comes only from the Recon files in the run folder; anything not confirmed there says "check the current portal" and nothing is invented. (2) Lab safety rules are untouched: no inbound 22 or 3389 from the internet, `rg-az104-labNN`, East US 2, clean-up order. (3) The app still escapes all lab text and the build checks still pass.
- **Extras (not built unless Jon ticks them):** portal routes for the Clean up steps; fix stale existing wording the Recon found (lab 12 soft-delete "Security Settings" step, "File shares" now "Classic file shares", lab 8 runtime); check every path once in a live portal.
- **Optional hardening (your call):** none.
- **CVE highlights:** none (no packages added, no downloads).
- **Decided for you:** schema is a new step object `{"portal": "text"}` placed right after the CLI step it mirrors, plus a `portal` string on each break-it item (the literal text "No portal route" is allowed where none exists, for example "use a newer client OS"). Existing `cmd` steps and prose stay as they are. Portal steps have NO checkbox and are skipped by the tick counter, so every saved tick (`b-<lab>-<n>`) keeps pointing at the same step as before. Only genuinely CLI-only items get no portal step (PowerShell duplicates, `az bicep decompile`, local `role.json` edits); `-h` create-help steps (for example `az webapp create -h`) DO get a portal route because the learner still has to create the thing.

## 1. What we are building

`labs.json` gets portal steps. `docs/study/az-104/make_docs.py` renders them in `labs.docx` (a labelled "Portal:" paragraph). `exam_apps/az-104/source/app.html` renders each as a labelled "Portal:" line under its CLI step (no checkbox, tick keys and counts unchanged), and break-it items show a "Portal:" line. `build.mjs` validates the new fields.

## 2. How it works

```mermaid
flowchart LR
  R[Recon files in run folder] --> L[labs.json portal steps]
  L --> M[make_docs.py -> labs.docx]
  L --> B[build.mjs checks -> index.html Labs tab]
```

## 4. Safety rules for portal text

- VM portal routes always say: Public inbound ports None, Public IP None, NIC network security group None (or "check the current portal" where Recon could not confirm the option). Never SSH 22 or RDP 3389 from the internet.
- Subnet outbound: the portal setting runs opposite to the CLI flag; say what to set in words and name the label as unconfirmed.
- Lab 5 break-it for port 445 needs an NSG associated with the subnet first; the portal route says so.
- Lab 12 uses the Resiliency backup flow; no step tells the learner to disable vault soft delete.
- VM scale set (lab 7): state the intent (no public IP per instance, no load balancer) and mark any option label Recon could not confirm "check the current portal".
- Container Instances (lab 8): the Learn quickstart makes a public address by default; say to pick private networking (or what the existing lab text intends), do not copy the quickstart.
- No invented action lists (the lab 2 custom role keeps pointing to the Learn example).

## 6. Work split (single developer lane, one writer of `labs.json` at a time)

| Step | Files | Notes |
|---|---|---|
| A: support | `make_docs.py`, `app.html`, `build.mjs`, one new test file | render `portal`, validate shape, no new `esc` bypass; `labKeys` and the `b-` counter unchanged (the `store.js` key rule already fits) |
| B1, B2, B3 (sequential) | `labs.json` labs 0-4, 5-8, 9-12 | uses `recon/01` to `05` only |

## 7. Acceptance criteria

1. `labs.json` stays valid JSON; `node exam_apps/az-104/source/build.mjs` builds and `--check` passes; `node --test tests/az104.test.mjs` and the other az104 tests pass.
2. A portal step is `{"portal": "<non-empty text>"}`; the build fails on an empty or non-string `portal`, and on a `brk` item whose `portal` is present but empty. Portal steps are not counted by `labKeys`.
3. In all 13 labs, every run of consecutive `cmd` steps in a Build part is followed by a portal step (or one reading "No portal route ..."; PowerShell-only commands excluded; test checks the sequence), and every `brk` item has a `portal` string (may be "No portal route"); where an item has both a "to try it" and a fix, the portal text covers both.
4. The Labs tab shows each portal step as a labelled "Portal:" line with no checkbox, break-it items show a "Portal:" line, and all of it is HTML-escaped (a test with `<b>` in a portal string shows it as text).
5. `labs.docx` (when `AZ104_PYTHON` is set) contains the portal paragraphs; the Word test passes.
6. Safety scan over portal text in `labs.json`: no Allow inbound rule or instruction opens 22 or 3389 from Any or the internet (a Deny on 22, as in the lab 9 break-it, is fine); the strings `rg-az104-lab` and `East US 2` are unchanged in count outside new text; no lab's `cleanup` array is changed (compared with the base commit).
7. Every Recon item marked UNCONFIRMED in `recon/` appears in the labs only with the words "check the current portal" near it (spot check list in QC: subnet label, NIC NSG None, group Reprocess, custom role VM list, error texts, blob-level SAS, ACI networking, Connect blade, cloud-init field, Heartbeat tables).
8. Existing `cmd` steps, prose steps and `brk` text are byte-for-byte unchanged (QC compares the old `labs.json` with the new one after removing the added portal step objects and the added `brk.portal` keys).
9. Every existing `b-` and `c-` key maps to the same step text as at base commit `2e5a4cb`, and per-lab step totals are unchanged (QC checks with a script).
10. No new external links; all links still `https://learn.microsoft.com/`.

## 9. Questions for the prototype review

1. Approve the portal-step wording and layout, change it, or stop? (recommended: approve)
2. Add portal routes to the Clean up steps too? (recommended: yes, as a follow-up run; it was not in the request)
3. Fix the stale lab 12 soft-delete wording and the renamed "Classic file shares" now? (recommended: yes, as a follow-up run)

## 10. Sources

Recon answers: `docs/pipeline/2026-12-02-az-104-portal-steps/recon/01-common-and-labs-0-2.md`, `02-labs-3-5.md`, `03-labs-6-8.md`, `04-labs-9-11.md`, `05-lab-12.md`. Prior run: `docs/pipeline/2026-11-25-az-104-study/`.
