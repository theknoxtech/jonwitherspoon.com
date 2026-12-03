# Step A report (backend developer): portal step support

## Files changed
- `exam_apps/az-104/source/app.html`: new `isPortal` helper; `labKeys` and the `b-` counter in `labView` skip portal steps (so tick keys and totals are unchanged); `stepLi` renders a portal step as `<li class="portal"><b>Portal:</b> escaped text</li>` (no checkbox, no `data-lab`); each `brk` item with a `portal` string gets `<p><b>Portal:</b> escaped</p>` after Cause (before the fix details); `.lsteps li.portal` CSS using `--muted`. All text goes through `esc()`.
- `exam_apps/az-104/source/build.mjs`: new `checkPortal` called from `checkLabs`; a step object with a `portal` key, or a `brk` item with a `portal` key, must hold a non-empty string. Existing checks untouched.
- `docs/study/az-104/make_docs.py`: new `add_portal` (bold "Portal: " run, then text via `add_inline`); `add_steps` renders `{"portal": ...}` through it; `add_lab` adds a "Portal: ..." paragraph after "Cause:" in the Break it block when `brk[i].portal` is set. Fix block is unchanged (the plan text covers both cause and fix in that one portal string).
- `exam_apps/az-104/index.html`: rebuilt (app.html changed); `build.mjs --check` passes.
- `tests/az104-portal.test.mjs`: new, 5 tests.
- `docs/study/az-104/labs.json`: not touched.

## Tests
- TDD: new test file run before the code: 1 pass, 4 fail (as expected); after: 5/5 pass.
- `node --test` on the 8 requested files: 163 tests, 154 pass, 5 fail, 3 skipped (the 3 skipped include the Word test and one TODO).
- `node exam_apps/az-104/source/build.mjs --check`: "index.html is up to date."
- The 5 failures are not in files I changed and are environment or repo-state problems:
  - `qc-build-edge` tests 54, 72, 73 (Astro site build: placeholder guard and lab folder copy; build output mismatch on this Windows machine, e.g. ANSI-coloured output).
  - `qc-final`/`qc-static` secrets tests 161, 162: they flag `docs/pipeline/2026-12-02-az-104-portal-steps/recon/01-common-and-labs-0-2.md` (an email-like pattern in the Recon text) and long opaque strings. This blocks the repo's own secrets scan until that Recon file is fixed; the orchestrator should look at it. I did not edit it.
  - I did not run the suite on the base commit to prove these were failing before (no stash allowed), so "pre-existing" is based on the error text, not a before/after run.

## Not verified
- Word output: `AZ104_PYTHON` is not set; `py -0` shows Python 3.12 but `import docx` fails (python-docx not installed, and I did not install it). `python -m py_compile docs/study/az-104/make_docs.py` passes, but the Word rendering is untested.
- Side effect: `py_compile` created the untracked folder `docs/study/az-104/__pycache__/`. I did not delete it (deletes need approval); please remove it or confirm it is ignored before committing.

## Interface
`{"portal": "text"}` as a step in `parts[].s`; optional `"portal": "text"` on each `brk` item. Empty or non-string values fail the build.
