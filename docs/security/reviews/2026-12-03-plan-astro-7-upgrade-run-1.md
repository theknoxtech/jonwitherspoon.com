# Security review: plan/astro-7-upgrade, run 1

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Branch | plan/astro-7-upgrade |
| Commits reviewed | e28bc0e (plan moved to in-progress), f3480ab (Astro 7.4.14 upgrade) |
| Plan | docs/plans/in-progress/2026-11-22-astro-7-upgrade.md |
| Reviewer | Independent security review agent (read-only) |
| Exposure class | Public (Critical, High, Medium block) |
| Test count | 305 run, 299 pass, 0 fail, 5 skipped (Word tests, no AZ104_PYTHON), 1 todo (reported by the orchestrator; not re-run by the reviewer) |
| Overall result | Pass. 0 blocking findings. 1 new Info finding (SEC-021). The 12 Dependabot alerts (SEC-022) and SEC-003 are fixed, awaiting the next run's check. |

## 1. What was implemented or changed before this run

- astro ^6.4.8 to ^7.4.14 (installed 7.4.14). Vite 7.3.8 to 8.4.1 (rolldown replaces esbuild). sharp 0.34.5 to 0.35.6, reached as Astro's optional dependency. esbuild is no longer in the lockfile.
- package.json engines.node ">=22.12" to ">=22.23.4". astro.config.mjs adds `compressHTML: true`, with a comment explaining why.
- tests/infra.test.mjs updated to the new version strings (two assertions).
- Docs only: plan moved to in-progress/, backlog.md edited.
- Unchanged (confirmed with `git diff dev...HEAD --stat`): public/ (including staticwebapp.config.json), .github/, .node-version.
- The lockfile went from 329 to 265 package entries. The additions are Astro 7's toolchain (rolldown, lightningcss, satteri, the new compiler, and their platform bindings), all direct dependencies of astro or optional per-platform binaries.

## 2. Findings

### New

| ID | Severity | Where | What | Status |
|---|---|---|---|---|
| SEC-021 | Info | .github/workflows/deploy.yml (both setup-node steps); package.json engines | `.node-version` is "22" and engines now needs 22.23.4 or later. setup-node could resolve "22" to an older cached 22.x on the runner. `npm ci` only warns on an engines mismatch, so the build would fail rather than ship something insecure. Availability risk only; not proven, since it depends on runner image state. | Logged for later |

### Verified, no finding

- **Lockfile.** Every entry resolves to an https://registry.npmjs.org tarball with an integrity hash; no git, file or other-host URLs. Only fsevents 2.3.3 has an install script (same version as on dev, macOS-only, skipped on Linux CI). No lifecycle scripts in package.json. New native packages are optional per-platform prebuilt binaries from the registry with hashes and no install scripts; the native surface is larger than Astro 6 and judged acceptable (binaries not inspected; maintainer provenance of the new packages not checked). `npm audit`: 0 vulnerabilities.
- **The 12 Dependabot alerts.** Installed astro 7.4.14 is above every Astro fix version (7.4.7, 7.4.5, 7.3.2, 7.2.8, 7.2.4, 7.1.0, 7.0.6, 7.0.4); sharp 0.35.6 is at or above 0.35.5; esbuild is absent. All cleared by version comparison and by `npm audit`. The advisory text of each was not fetched.
- **CSP and headers.** public/staticwebapp.config.json is unchanged. Pages Astro produces have no inline script and no style attributes. The study apps under /exam_apps still carry inline script and style on the shared origin (SEC-007, unchanged, pre-existing). The reviewer inspected the existing dist/ and did not rebuild.
- **CI.** Actions are still pinned by full SHA; both jobs use node-version-file .node-version. See SEC-021.
- **SEC-003.** The advisory exception rested on outdated astro and sharp. Both are now past every named fix, so the exposure is gone.

### Pre-existing issues

None new beyond SEC-007, re-confirmed.

## 3. Mitigation steps

- SEC-021: add `check-latest: true` to both setup-node steps, or pin `.node-version` to 22.23.4 or later (the infra test asserts the file reads `22`, so it would change too). Owner decides; not blocking.
- No other mitigations needed.
