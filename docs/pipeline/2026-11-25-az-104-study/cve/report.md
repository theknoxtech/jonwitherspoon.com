# CVE report (CVE analyst, 2026-11-25)

Untrusted content: none. Aggregator pages gave conflicting CVE/GHSA IDs; the analyst used IDs only from GitHub, nodejs.org and PyPI.

## Summary
Nothing found blocks a merge for this static site, provided the two conditions below hold. Two actively exploited (KEV) items, neither affecting the listed versions: Node 22.23.5 already has the fix; the Vite item predates Vite 7. Astro 6.4.8 carries about 25 known advisories, all fixed only in 7.x, almost all for server or adapter features this site does not use. Moving to Astro 7.x is the right medium-term step (the Astro 7 plan already proposed in the repo covers it).

## Table (KEV = CISA Known Exploited Vulnerabilities; no EPSS found)
| CVE / Advisory | Component, affected | CVSS | KEV | Affects this app | Action |
|---|---|---|---|---|---|
| CVE-2026-111497 (Brotli out-of-bounds write) https://nodejs.org/en/blog/vulnerability/october-2026-security-releases | Node 22 before 22.23.4 | High | Yes (news; not checked on cisa.gov) | No, 22.23.5 has the fix | Accept; stay at 22.23.5 or later |
| CVE-2025-31125 https://github.com/vitejs/vite/security/advisories/GHSA-4r4m-qw57-chr8 | Vite dev server 4.x to 6.2.x | Medium | Yes | No, Astro 6 uses Vite 7 | Accept; confirm resolved Vite |
| Nov 2026 Node set (11 CVEs, 4 High) https://nodejs.org/en/blog/vulnerability/november-2026-security-releases | Node 22 before 22.23.5 | up to High | No | No, fixed | None |
| GHSA-26w7-cxv4-gfx2 (AVIF RCE in sharp's libheif) https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2 | astro before 7.2.8 | 9.8 | No | Only if an untrusted AVIF image enters the build | Upgrade to Astro 7.2.8+ (sharp 0.35.4); until then keep the two conditions |
| GHSA-98hj-9722-w3j8 / CVE-2026-114128 (XSS in script/style) | astro before 7.3.2 | 6.5 | No | No (needs attacker data at build time) | Fix with Astro 7 upgrade |
| GHSA-j687-52p2-xcff, GHSA-jrpj-wcv7-9fh9, GHSA-4g3v-8h47-v7g6, GHSA-mh32-jxcr-mh9f (render-time XSS) | astro 6.x and early 7.x | Low to Moderate | No | No (static build of own content) | Fix with Astro 7 upgrade |
| GHSA-m8p5-r7qv-cx4c, GHSA-376h-93r7-7g6f, GHSA-2pvr-wf23-7pc7, GHSA-c57f-mm3j-27q9, hono/node/vercel/netlify/cloudflare items | astro and adapters | Low to High | No | No (need SSR, adapter, middleware or /_image at runtime) | Accept |
| GHSA-fx2h-pf6j-xcff (Windows path bypass in dev server) https://github.com/advisories/GHSA-fx2h-pf6j-xcff | Vite 7.0.0 to 7.3.4 | High | No | No: resolved Vite is 7.3.8 (lockfile) | None; keep dev and preview on localhost |
| Python 3.12.11 to 3.12.16 fixes (expat, ssl, others) | CPython 3.12.10 | Various | No | No (offline use on own markdown) | Accept; 3.12 ships only as source now; consider 3.13 or 3.14 |
| CVE-2026-41066, CVE-2026-49825 | lxml before 6.1.0 / 6.1.1 | High / Medium | No | No, 6.1.3 fixed | None |
| CVE-2016-5851 | python-docx before 0.8.6 | 8.8 | No | No | None |

## Conditions
- the Astro config has no `image.remotePatterns` or remote image domains;
- every image in the repo, AVIF especially, is Jon's own.
Orchestrator check (2026-11-25): `astro.config.mjs` has no remotePatterns or domains; the repo contains no .avif files; lockfile resolves Vite 7.3.8 and sharp 0.34.5. Both conditions hold today.

## python-docx and lxml
python-docx 1.2.0 (June 2025) and lxml 6.1.3 (September 2026) are the latest releases with no open advisory. typing_extensions 4.16.0: none.

## Restoring imported JSON into localStorage and rendering it (class guidance)
- DOM XSS (CWE-79): building HTML from imported values with innerHTML or template strings; use textContent/createElement or escape.
- Prototype pollution (CWE-1321): `Object.assign` or deep merge of parsed objects; copy only known keys.
- Bad or oversized data: validate shape and types, cap size, reject the rest.
- Defense in depth: CSP via `globalHeaders` in `staticwebapp.config.json`; Google Fonts CSS cannot use SRI, allowlist fonts.googleapis.com and fonts.gstatic.com.

## Not checked
GitHub Actions versions in the deploy workflow; Azure CLI and PowerShell versions (outside the site); KEV checked through search and news, not cisa.gov; latest Astro 7.x patch (npm refused the request).
