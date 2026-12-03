import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { checkLabs } from '../exam_apps/az-104/source/build.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = readFileSync(join(repo, 'exam_apps/az-104/source/app.html'), 'utf8');
const LAB = { id: 0, title: 'T', d: [1], time: '30 min', cost: 'c', parts: [{ t: 'Build', s: ['a', { cmd: 'az x' }, 'b'] }], brk: [{ sym: 's', cause: 'c', fix: 'f' }], cleanup: ['z'], exam: ['x'] };

/** Loads esc, the lab helpers and labView from app.html into a fresh context. */
function loadApp() {
    const context = vm.createContext({});
    const from = app.indexOf('const esc =');
    const labsFrom = app.indexOf('const isPortal');
    const labsTo = app.indexOf('\nfunction ', app.indexOf('function labView') + 1);
    vm.runInContext(`${app.slice(from, app.indexOf('\n', from))}\nvar store = {lab: {}};\n${app.slice(labsFrom, labsTo)}`, context);
    return (code) => vm.runInContext(code, context);
}

test('checkLabs accepts a portal step and a brk portal string', () => {
    const lab = { ...LAB, parts: [{ t: 'Build', s: ['a', { cmd: 'az x' }, { portal: 'Open the portal' }] }], brk: [{ sym: 's', cause: 'c', fix: 'f', portal: 'No portal route' }] };
    assert.deepEqual(checkLabs([lab]), []);
});

test('checkLabs rejects empty or non-string portal values', () => {
    for (const bad of ['', '   ', 5, null, ['x']]) {
        const step = { ...LAB, parts: [{ t: 'Build', s: [{ portal: bad }] }] };
        assert.match(checkLabs([step]).join('\n'), /portal/, `step ${JSON.stringify(bad)}`);
        const item = { ...LAB, brk: [{ sym: 's', cause: 'c', fix: 'f', portal: bad }] };
        assert.match(checkLabs([item]).join('\n'), /portal/, `brk ${JSON.stringify(bad)}`);
    }
});

test('portal steps do not change tick keys, counts or the b- numbering', () => {
    const evaluate = loadApp();
    const withPortal = { ...LAB, parts: [{ t: 'Build', s: ['a', { cmd: 'az x' }, { portal: 'P1' }, 'b', { portal: 'P2' }] }] };
    const keysOf = (lab) => evaluate(`labKeys(${JSON.stringify(lab)})`);
    assert.deepEqual(keysOf(withPortal), keysOf(LAB));
    const keysIn = (lab) => [...evaluate(`labView(${JSON.stringify(lab)})`).matchAll(/data-lab="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(keysIn(withPortal), keysIn(LAB));
    assert.deepEqual(keysIn(withPortal).filter((k) => k.startsWith('b-')), ['b-0-0', 'b-0-1', 'b-0-2']);
});

test('text without a label gets one "Portal:" label, in a step and in a brk portal line', () => {
    const evaluate = loadApp();
    const lab = { ...LAB, parts: [{ t: 'Build', s: ['a', { portal: 'Open it' }] }], brk: [{ sym: 's', cause: 'c', fix: 'f', portal: 'Click here' }] };
    const html = evaluate(`labView(${JSON.stringify(lab)})`);
    assert.match(html, /<li class="portal"><b>Portal:<\/b> Open it<\/li>/);
    assert.match(html, /<p><b>Portal:<\/b> Click here<\/p>/);
});

test('text that already starts with its label is not given a second label', () => {
    const evaluate = loadApp();
    const lab = {
        ...LAB,
        parts: [{ t: 'Build', s: [{ portal: 'Portal: Open it' }, { portal: 'No portal route: use the CLI' }] }],
        brk: [{ sym: 's', cause: 'c', fix: 'f', portal: 'Portal: Click here' }, { sym: 's2', cause: 'c', fix: 'f', portal: 'No portal route: wait' }]
    };
    const html = evaluate(`labView(${JSON.stringify(lab)})`);
    assert.match(html, /<li class="portal"><b>Portal:<\/b> Open it<\/li>/);
    assert.match(html, /<li class="portal"><b>No portal route:<\/b> use the CLI<\/li>/);
    assert.match(html, /<p><b>Portal:<\/b> Click here<\/p>/);
    assert.match(html, /<p><b>No portal route:<\/b> wait<\/p>/);
    assert.ok(!html.includes('Portal: Portal:') && !/Portal:<\/b>\s*(<b>)?Portal:/.test(html), 'no doubled label');
    assert.equal((html.match(/Portal:/g) || []).length, 2, 'one Portal: label per Portal: line');
    assert.equal((html.match(/No portal route:/g) || []).length, 2);
});

test('portal text is HTML-escaped in steps and break-it items, with or without a label', () => {
    const evaluate = loadApp();
    for (const [stepText, brkText] of [['<b>x</b>', '<b>y</b>'], ['Portal: <b>x</b>', 'Portal: <b>y</b>']]) {
        const lab = { ...LAB, parts: [{ t: 'Build', s: [{ portal: stepText }] }], brk: [{ sym: 's', cause: 'c', fix: 'f', portal: brkText }] };
        const html = evaluate(`labView(${JSON.stringify(lab)})`);
        assert.ok(!html.includes('<b>x</b>'));
        assert.ok(!html.includes('<b>y</b>'));
        assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'));
        assert.ok(html.includes('&lt;b&gt;y&lt;/b&gt;'));
    }
});

test('real labs data renders no "Portal: Portal:" in the app output', () => {
    const evaluate = loadApp();
    evaluate('var LAB_REPO = ["x", "y"];');
    const labs = JSON.parse(readFileSync(join(repo, 'docs/study/az-104/labs.json'), 'utf8'));
    for (const lab of labs) {
        const html = evaluate(`labView(${JSON.stringify(lab)})`);
        assert.ok(!/Portal:(<\/b>)?\s*(<b>)?Portal:/.test(html), `lab ${lab.id} doubled label`);
    }
});

test('labs.docx has no "Portal: Portal:" paragraph (only when AZ104_PYTHON is set)', (t) => {
    const python = process.env.AZ104_PYTHON;
    if (!python) { t.skip('AZ104_PYTHON not set'); return; }
    const script = 'import sys, docx\nbad = [p.text[:80] for p in docx.Document(sys.argv[1]).paragraphs if "Portal: Portal:" in p.text]\nprint("\\n".join(bad))\nsys.exit(1 if bad else 0)';
    const run = spawnSync(python, ['-I', '-c', script, join(repo, 'docs/study/az-104/labs.docx')], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stdout + run.stderr);
});

test('make_docs.py writes one bold label per portal paragraph and escapes nothing into markup (only when AZ104_PYTHON is set)', (t) => {
    const python = process.env.AZ104_PYTHON;
    if (!python) { t.skip('AZ104_PYTHON not set'); return; }
    const script = [
        'import sys',
        'sys.path.insert(0, sys.argv[1])',
        'import docx, make_docs',
        'd = docx.Document()',
        'make_docs.add_portal(d, "Portal: Open <b>x</b>")',
        'make_docs.add_portal(d, "No portal route: wait")',
        'make_docs.add_portal(d, "Open it")',
        'out = []',
        'for p in d.paragraphs:',
        '    out.append([(r.text, bool(r.bold)) for r in p.runs])',
        'import json; print(json.dumps(out))'
    ].join('\n');
    const run = spawnSync(python, ['-c', script, join(repo, 'docs/study/az-104')], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    const [first, second, third] = JSON.parse(run.stdout);
    assert.deepEqual(first[0], ['Portal:', true]);
    assert.equal(first.map((r) => r[0]).join(''), 'Portal: Open <b>x</b>');
    assert.deepEqual(second[0], ['No portal route:', true]);
    assert.equal(second.map((r) => r[0]).join(''), 'No portal route: wait');
    assert.deepEqual(third[0], ['Portal: ', true]);
    assert.equal(third.map((r) => r[0]).join(''), 'Portal: Open it');
});
