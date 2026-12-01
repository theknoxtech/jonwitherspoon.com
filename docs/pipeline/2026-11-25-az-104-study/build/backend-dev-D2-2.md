Untrusted content: none

# Backend dev D2-2: Domain 2 question bank growth

## Result
- File changed: `exam_apps/az-104/source/d2.js` only. The 19 existing questions (2001-2019) are untouched. Only line 1, the header comment, changed: it now reads "ids 2001-2086".
- Final count: 86 questions (ids 2001-2086, no gaps, no duplicates). 67 new.
- Select-N (more than one correct answer): 14 (16.3 percent). Single-answer: 68. Ordering (addo): 4 (2017 existing; new 2034, 2049, 2078).
- Topic counts: Storage redundancy 8, Blob storage tiers and lifecycle 19, Blob protection and recovery 10, Azure Files and File Sync 13, Storage security and SAS 26, Replication and failover 10.
- Facts come only from recon/04-storage-pack.md. No NV fact is stated as fact.

## Check
Script (scratchpad, not in repo): `...\scratchpad\d2work\check-d2.mjs`. It loads h.js plus d2.js in a node:vm context and checks:
- no throw
- ids unique and in 2001-2999
- link starts https://learn.microsoft.com/en-us/
- correct answer is not the longest option
- at least 3 wrong answers on single-answer questions
- no typed "Select N" in a stem
- ASCII text only
- no duplicate options
- minimum count

Red/green evidence:
- Before the content: FAIL (count 19 < 80).
- Deliberate defect (a bad link plus a duplicate id): h.js threw, so the build-side rules caught it.
- de-DE link defect: the checker's own en-us rule failed 2043 to 2046.
- Final: PASS with 86 questions.
- Not run, as instructed: build.mjs and the repo test suite (others share index.html).

## Facts skipped
- Pack NV items: File Sync limits and supported servers, Storage Explorer facts other than the cold tier version and port 443, lifecycle JSON schema, set-tier syntax, exact AuthorizationFailure strings.
- Pack facts not used because they fit better in other domains or are lab-only: Key Vault purge (Part B), Azure Files lab commands, premium/Turbo/Smart tier previews, the Microsoft.FileShares provider.
- Dropped to stay near 86: some low-value variants (for example RPO 15 minutes, blob-type tiering, tier names).
- Skipped because the pack has too little to write a distinction question: immutability beyond "delete does not work on immutable blobs" (used once, in 2037), change feed, point-in-time restore, customer-managed keys, encryption scopes, container soft delete beyond one sentence.

## Scratchpad collision (for the orchestrator)
The scratchpad folder is shared. My first Writes to part1.js, part2.js and part3.js in the scratchpad root reported "updated", not "created", so I may have overwritten another developer's files with those names. An `assemble.mjs` and `patch.mjs` of mine were also replaced or overwritten by other developers' versions. I stopped using the shared names and moved my work to `scratchpad\d2work\`. Please check that the D1, D3, D4 and D5 developers' part files and scripts were not damaged. Nothing was deleted.

## Recon requests
Context for every request: AZ-104 practice app, Domain 2 (Implement and manage storage), April 17, 2026 outline, English Learn pages (https://learn.microsoft.com/en-us/ only), facts for exam-style multiple-choice questions. Please give each fact with its Learn URL and mark anything not verified as NV.
1. Immutability: time-based retention versus legal hold, locked versus unlocked policy, container-level versus version-level scope, what each allows (delete, overwrite, extend) and for which account types.
2. Point-in-time restore for block blobs: prerequisites (change feed, versioning, soft delete), maximum restore window, what it cannot restore.
3. Change feed: what it records, retention setting, account types, and how it differs from versioning.
4. Customer-managed keys and encryption scopes: Key Vault or Managed HSM requirements, soft delete and purge protection on the vault, managed identity needs, key rotation behaviour, scope of an encryption scope (account, container, blob).
5. Entra roles and anonymous access: the built-in data roles and their actions, the account-level setting for allowing anonymous blob access, and the default.
6. Container soft delete: retention range, default, and how it differs from blob soft delete.
7. Account kinds and redundancy: which redundancy options each account kind (standard general-purpose v2, premium block blob, premium file shares, premium page blob) supports, and how to convert between redundancy options (live migration versus manual migration).
8. Azure File Sync limits: sync group and server endpoint limits, supported Windows Server versions, and agent behaviour.
9. Storage Explorer and AzCopy: authorization methods in Storage Explorer, and what `azcopy sync` does with extra files at the destination.
