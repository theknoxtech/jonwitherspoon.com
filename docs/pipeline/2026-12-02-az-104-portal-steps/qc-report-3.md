# QC report 3: az-104 portal steps (re-check after fix round 1, size Small)

Untrusted content: none.

Branch plan/az-104-portal-steps, base 2e5a4cb, tree clean apart from state.md (not touched by QC). No product code, test file or git change by QC. One-off scripts only in the scratchpad (qc3.mjs, j.mjs, docx.py); no __pycache__ created (PYTHONDONTWRITEBYTECODE=1, `python -I`).

## Summary

7 criteria checked, 7 pass, 0 fail, 0 not testable. One note (finding 1) for the orchestrator.

## Checklist

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Build check and az104 tests | Pass | `node exam_apps/az-104/source/build.mjs --check` prints "index.html is up to date.", exit 0. `node --test` on the 7 az104 files with AZ104_PYTHON set: tests 78, pass 78, fail 0, skipped 0 (Word test ran, ok 78). |
| 2a | Rendered Labs HTML (built index.html, same vm technique as tests/az104-portal.test.mjs, real labs.json, all 13 labs) | Pass | 170 portal steps and 50 break-it portal lines rendered. Every step matches `^<li class="portal"><b>(Portal:\|No portal route:?)</b>`, exactly one `<b>` label, no `<input`/checkbox. Every break-it portal line equals `<p>` + portalHtml(text) + `</p>`. Zero "Portal: Portal:" or doubled label in any lab's HTML. Bad list: `[]`. Built index.html contains `function portalHtml`. |
| 2b | Escaping still holds | Pass | `portalHtml('Portal: <img onerror=x> & "q"')` gives `<b>Portal:</b> &lt;img onerror=x&gt; &amp; &quot;q&quot;`; `portalHtml('<b>x</b>')` gives `<b>Portal:</b> &lt;b&gt;x&lt;/b&gt;`. |
| 2c | labs.docx (read only, python-docx) | Pass | 1236 paragraphs; 228 start with "Portal:" or "No portal route" (equals 228 expected); 0 contain "Portal: Portal:"; 0 contain "recon" (case-insensitive). |
| 3a | labs.json against base 2e5a4cb | Pass | Portal steps and brk.portal stripped from both, deep compare: differences only `.11.brk.1.fix` and `.12.brk.5.fix`. All 13 `cleanup` arrays equal base (13 labs both). |
| 3b | Learner-facing jargon search (all strings, case-insensitive) | Pass, with note | "Recon" as a word or "recon/": 0. "QC" (word): 0. "pipeline": 0. Substring "recon": 0. "UNCONFIRMED" exact case: 0. Note: case-insensitive "unconfirmed" matches 26 strings, all the ordinary English word (for example "that option is unconfirmed", "label and value unconfirmed, check the current portal"), not the pipeline marker. See finding 1. |
| 3c | The 3 rewritten strings | Pass | Lab 5 note: "(Run Command cannot answer a prompt; if apt waits to continue, add -y, which the Learn steps do not mention)" reads naturally. Lab 8 (two): "East US 2 is supported; which regions lack it is not confirmed, check the current portal." and "A portal click path to un-register it for a try-it is not confirmed, check the current portal." Both read naturally and keep "check the current portal". The lab 5 note is a plain statement and needs no hedge. |
| 4 | Renderer code review | Pass | See below. |
| 5 | Safety re-scan of the 220 portal strings | Pass | 0 non-ASCII characters in all labs.json strings. Every 22/3389 hit is "Ubuntu Server 22.04", Bastion (SSH port 22 over Bastion), an inside-VNet check (`nc ... 10.9.2.4 22`, IP flow verify between internal IPs), a Deny rule, or "never add an allow rule / Do not allow inbound 22 or 3389". No instruction to allow 22 or 3389 from Any or Internet. All VM create steps (labs 0, 5, 6, 9, 10, 11, 12) say "Public IP None" and "never add an allow rule"; lab 7 scale set says "no public IP per instance" and "Do not allow inbound 22 or 3389". Public IPs appear only in the lab 11 load balancer frontend (intended). |

## Item 4: renderer review

- app.html `portalHtml(text)`: regex `/^(?:Portal:|No portal route:?)/` is anchored at the start with a fixed alternation and no nested quantifiers, so it cannot backtrack badly on long input. The matched label goes through `esc(m[0])`, the remainder through `esc(text.slice(...))`, the no-label branch through `esc(text)`. `esc` escapes `& < > " '`. Both call sites (stepLi line 743, labView brk line 753) use portalHtml, so there is no path where portal text reaches HTML unescaped. `innerHTML` is used only for the tab views and the countdown, with `esc` applied to data; portal text is not set through any other route. Non-string portal values are rejected by build.mjs checkLabs (tested), and `esc` calls `String()` anyway.
- make_docs.py: `PORTAL_LABEL_PATTERN = re.compile(r"Portal:|No portal route:?")` used with `.match`, a fixed alternation with no backtracking risk. `add_portal` writes the label with `paragraph.add_run(...)` and the rest through `add_inline`, which only creates runs and hyperlinks (python-docx escapes XML itself); LINK_PATTERN restricts hyperlinks to `https://` (existing code, unchanged). The Word file is not HTML, so there is no injection path.
- No problems found.

## Changed-files check

`git diff --name-status -M 2e5a4cb...HEAD` lists only: docs/pipeline files, the plan, labs.docx, labs.json, make_docs.py, exam_apps/az-104/index.html, source/app.html, source/build.mjs and three tests/az104-portal*.test.mjs files. These match the plan's scope; no deletes or unplanned moves.

## Findings

1. (Note, not a failure) Case-insensitive "unconfirmed" appears in 26 learner-facing portal strings as ordinary English ("is unconfirmed"), while other strings say "is not confirmed". The pipeline marker "UNCONFIRMED" (upper case) appears 0 times. If the intent of the instruction was the literal case-insensitive search, 26 strings match; the orchestrator should decide whether to unify the wording. The wording is plain and understandable to a learner.

## Not tested

- Real Azure portal behaviour (no live portal access); no real browser render (HTML source checked through the app's own functions in a vm).

## Test files added or changed by QC

None.

PASS
