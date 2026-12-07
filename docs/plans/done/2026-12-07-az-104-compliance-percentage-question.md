**Status:** Built and merged into dev 2026-12-07 (security review run 1 passed, no findings). Not yet released to production.

# AZ-104 question bank: add a question on the Azure Policy compliance percentage

## Summary (one screen)

- **Why:** Jon found a sentence in the Microsoft Learn sovereignty policy module (unit 06) on how the compliance percentage is worked out. It matches the Azure Policy reference page (compliance-states, "Compliance percentage"). The bank has no question on it.
- **What changes:** one new D1 question (id 1130, topic "Azure Policy and locks"). The bank grows from 469 to 470 questions and D1 from 117 to 118. The pinned counts in `tests/az104-qc.test.mjs` and `tests/az104-qc3.test.mjs` change with it, and `index.html` is rebuilt.
- **What stays the same:** every other question, the app, the labs, saved progress (new id only), the Content Security Policy.
- **Fact checked against:** `https://learn.microsoft.com/en-us/azure/governance/policy/concepts/compliance-states`. The percentage is Compliant, Exempt and Unknown divided by total resources. Total includes Compliant, Non-compliant, Unknown, Exempt, Conflicting and Error. Not started and Not registered are not counted. The reference formula also adds Protected to both sides; the question does not use Protected, so the two sources cannot disagree on it.
- **Not included on purpose:** the greenfield and brownfield terms, and the 30-minute cache and sign-out advice (training module only; the reference pages say about 5 minutes and do not mention a cache). Jon chose to skip both on 2026-12-04 to 2026-12-07.
- **Decided for Jon (change if you disagree):** a scenario with numbers (20 resources: 10 Compliant, 4 Exempt, 2 Unknown, 3 Non-compliant, 1 Conflicting; answer 80%), with wrong answers that match the usual mistakes (Compliant only, Unknown left out of the numerator, Conflicting counted as compliant).
- **Extras, not built unless Jon ticks them:** none.

## Steps

1. Add question 1130 to `exam_apps/az-104/source/d1.js`.
2. Rebuild `exam_apps/az-104/index.html` with `node exam_apps/az-104/source/build.mjs`.
3. Update the pinned counts (469 to 470, D1 117 to 118) in the two QC tests.
4. Run `npm test` and `node exam_apps/az-104/source/build.mjs --check`.
5. Independent security review, recorded in `docs/security/reviews/`.
6. Merge into `dev`.
