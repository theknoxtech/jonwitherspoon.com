import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { scanText } from '../exam_apps/az-104/source/scan.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const realSource = join(repo, 'exam_apps/az-104/source');
const buildScript = join(realSource, 'build.mjs');
const APP = '<title>AZ-104 Test</title><main></main>\n<a href="https://learn.microsoft.com/" target="_blank" rel="noopener noreferrer">Learn</a>\n<script>\n/*__DATA__*/\nconst KEY = \'az104.lab.v1\';\n</script>\n';
const LAB = { id: 0, title: 'Protect your wallet', d: [1], time: '30 min', cost: 'Approx. East US retail', parts: [{ t: 'Build', s: ['Run az account show'] }], brk: [{ sym: 'a', cause: 'b', fix: 'c' }], cleanup: ['Delete the group'], exam: ['x'] };

function question(id, domain, correct = 'Short', wrong = ['Longer wrong answer', 'Another wrong answer', 'Third wrong answer']) {
    return `add(${id}, D${domain}, 'Topic', 'Which one?', [${JSON.stringify(correct)}], ${JSON.stringify(wrong)}, 'Because.', ML + 'azure/x');\n`;
}

/** Makes a temporary repo root with a valid tiny fixture; `files` replaces any file by relative path. */
function fixture(files = {}) {
    const root = mkdtempSync(join(tmpdir(), 'az104-'));
    const source = join(root, 'exam_apps/az-104/source');
    mkdirSync(source, { recursive: true });
    mkdirSync(join(root, 'docs/study/az-104'), { recursive: true });
    for (const name of ['store.js', 'h.js']) copyFileSync(join(realSource, name), join(source, name));
    const defaults = { 'exam_apps/az-104/source/app.html': APP, 'docs/study/az-104/labs.json': JSON.stringify([LAB]) };
    for (let domain = 1; domain <= 5; domain += 1) defaults[`exam_apps/az-104/source/d${domain}.js`] = question(domain * 1000 + 1, domain);
    for (const [path, content] of Object.entries({ ...defaults, ...files })) writeFileSync(join(root, path), content);
    return root;
}

function build(root, ...args) {
    return spawnSync(process.execPath, [buildScript, '--root', root, ...args], { encoding: 'utf8' });
}

function cleanBackupFunction() {
    const context = vm.createContext({});
    vm.runInContext(readFileSync(join(realSource, 'store.js'), 'utf8'), context);
    const raw = vm.runInContext('cleanBackup', context);
    // Results come from another realm; copy through JSON so deep equality works.
    const clean = (...args) => { const result = raw(...args); return result === null ? null : JSON.parse(JSON.stringify(result)); };
    return { clean, context };
}

const KNOWN = [1001, 2001, 3001];
const GOOD = { q: { 1001: { seen: 3, right: 2, last: true } }, plan: { '1-0': true }, lab: { 'lab0-0-1': true }, exam: '2027-02-01', planStart: '2026-12-01', attempts: [{ ts: 1, mode: 'mock', label: 'Mock', right: 2, total: 3, dom: { 1: [2, 3] } }] };

test('build passes on a valid fixture, --check matches, and bad questions fail the build', () => {
    const root = fixture();
    try {
        const first = build(root);
        assert.equal(first.status, 0, first.stderr);
        assert.match(first.stdout, /D1 1/);
        const page = readFileSync(join(root, 'exam_apps/az-104/index.html'), 'utf8');
        assert.match(page, /^<!doctype html>/);
        assert.ok(!page.includes('/*__DATA__*/') && page.includes('const LABS = [{"id":0'));
        assert.ok(!page.includes('\r'));
        assert.equal(build(root, '--check').status, 0);
        writeFileSync(join(root, 'exam_apps/az-104/index.html'), `${page}<!-- stale -->`);
        assert.equal(build(root, '--check').status, 1);
    } finally { rmSync(root, { recursive: true, force: true }); }
    const bad = {
        duplicate: [{ 'exam_apps/az-104/source/d2.js': question(2001, 2) + question(2001, 2) }, /duplicate/i],
        range: [{ 'exam_apps/az-104/source/d2.js': question(3001, 2) }, /range/i],
        longest: [{ 'exam_apps/az-104/source/d2.js': question(2001, 2, 'The correct answer is very long indeed') }, /longest|LONG/],
        fewWrong: [{ 'exam_apps/az-104/source/d2.js': question(2001, 2, 'Short', ['Wrong one here', 'Wrong two here']) }, /wrong/i],
        noLink: [{ 'exam_apps/az-104/source/d2.js': "add(2001, D2, 'T', 'Q?', ['a'], ['bb', 'cc', 'dd'], 'E', 'http://x');\n" }, /link/i],
        missingFile: [{ 'exam_apps/az-104/source/d3.js': '' }, null],
    };
    for (const [name, [files, pattern]] of Object.entries(bad)) {
        const broken = fixture(files);
        try {
            if (name === 'missingFile') rmSync(join(broken, 'exam_apps/az-104/source/d3.js'));
            const result = build(broken);
            assert.equal(result.status, 1, name);
            assert.match(result.stderr, pattern ?? /d3\.js/, name);
        } finally { rmSync(broken, { recursive: true, force: true }); }
    }
});

test('the storage key must be az104.lab.v1 and never md102.lab.v1', () => {
    for (const key of ['md102.lab.v1', 'other.v1']) {
        const root = fixture({ 'exam_apps/az-104/source/app.html': APP.replace('az104.lab.v1', key) });
        try {
            const result = build(root);
            assert.equal(result.status, 1, key);
            assert.match(result.stderr, /KEY/, key);
        } finally { rmSync(root, { recursive: true, force: true }); }
    }
});

test('cleanBackup drops __proto__ and keeps markup as a plain string', () => {
    const { clean, context } = cleanBackupFunction();
    const hostile = clean('{"__proto__":{"polluted":"yes"},"constructor":{"prototype":{"polluted":"yes"}},"q":{}}', KNOWN);
    assert.equal(({}).polluted, undefined);
    assert.equal(vm.runInContext('({}).polluted', context), undefined);
    assert.ok(hostile === null || (!Object.hasOwn(hostile, '__proto__') && !Object.hasOwn(hostile, 'constructor')));
    const label = '<img src=x onerror=alert(1)>';
    const result = clean(JSON.stringify({ ...GOOD, attempts: [{ ...GOOD.attempts[0], label }] }), KNOWN);
    assert.equal(result.attempts[0].label, label);
});

test('cleanBackup rejects bad input and accepts a valid backup with a round trip', () => {
    const { clean } = cleanBackupFunction();
    const mutate = (change) => { const copy = structuredClone(GOOD); change(copy); return JSON.stringify(copy); };
    const bad = ['{not json', '[1,2]', '"text"', 'null', ' '.repeat(512 * 1024 + 1),
        mutate((b) => { b.q[1001].right = 4; }),
        mutate((b) => { b.attempts[0].right = 9; }),
        mutate((b) => { b.planStart = 'tomorrow'; }),
        mutate((b) => { b.exam = '2027-13-45'; }),
        mutate((b) => { b.attempts[0].label = 'x'.repeat(81); }),
        mutate((b) => { b.lab['lab0-0-1'] = 'yes'; })];
    for (const text of bad) assert.equal(clean(text, KNOWN), null, text.slice(0, 40));
    const good = clean(JSON.stringify(GOOD), KNOWN);
    assert.equal(good.planStart, '2026-12-01');
    assert.deepEqual(good.q, GOOD.q);
    assert.equal(clean(JSON.stringify(good), KNOWN).planStart, '2026-12-01');
    assert.deepEqual(clean(mutate((b) => { b.q[9999] = { seen: 1, right: 1, last: true }; }), KNOWN).q, GOOD.q);
    const withRun = { ...GOOD, run: { mode: 'drill', label: 'D1', i: 0, items: [{ id: 1001, type: '', opts: null, picked: [], done: false, ok: false }] } };
    assert.equal(clean(JSON.stringify(withRun), KNOWN).run, undefined);
    assert.equal(clean(JSON.stringify(withRun), KNOWN, { keepRun: true }).run.items[0].id, 1001);
    assert.equal(clean(JSON.stringify({ ...withRun, run: { items: [{ id: 42 }] } }), KNOWN, { keepRun: true }).run, undefined);
});

test('the HTML self-check fails the build on forbidden constructs', () => {
    const snippets = ['eval(1)', 'new Function("x")', '<iframe src="https://x"></iframe>', 'fetch("https://x")', 'new WebSocket("wss://x")',
        '<a href="http://example.com/">x</a>', '<a href="https://example.com/" target="_blank" rel="noopener">x</a>', "'md102.lab.v1'"];
    const prose = fixture({ 'exam_apps/az-104/source/app.html': APP.replace('<main></main>', '<main>Turn on the WebSockets setting before the slot swap.</main>') });
    try {
        const result = build(prose);
        assert.equal(result.status, 0, result.stderr);
    } finally { rmSync(prose, { recursive: true, force: true }); }
    for (const snippet of snippets) {
        const root = fixture({ 'exam_apps/az-104/source/app.html': APP.replace('<main></main>', `<main></main><script>${snippet}</script>`) });
        try {
            const result = build(root);
            assert.equal(result.status, 1, snippet);
            assert.match(result.stderr, /HTML check/, snippet);
        } finally { rmSync(root, { recursive: true, force: true }); }
    }
});

const ORDER = "'Topic', 'Put in order', ['one', 'two'], ['extra'], ";

test('addo accepts empty or missing notes and fails the build on a bad notes list', () => {
    const tail = " 'Because.', ML + 'azure/x');\n";
    const ok = [`addo(2001, D2, ${ORDER}[],${tail}`, `addo(2001, D2, ${ORDER}undefined,${tail}`, `addo(2001, D2, ${ORDER}['a', 'b'],${tail}`];
    for (const code of ok) {
        const root = fixture({ 'exam_apps/az-104/source/d2.js': code });
        try { const result = build(root); assert.equal(result.status, 0, `${code}: ${result.stderr}`); } finally { rmSync(root, { recursive: true, force: true }); }
    }
    const bad = { wrongLength: [`addo(2001, D2, ${ORDER}['only one'],${tail}`, /notes/], notString: [`addo(2001, D2, ${ORDER}['a', 5],${tail}`, /notes/], notArray: [`addo(2001, D2, ${ORDER}'text',${tail}`, /notes/] };
    for (const [name, [code, pattern]] of Object.entries(bad)) {
        const root = fixture({ 'exam_apps/az-104/source/d2.js': code });
        try { const result = build(root); assert.equal(result.status, 1, name); assert.match(result.stderr, pattern, name); } finally { rmSync(root, { recursive: true, force: true }); }
    }
});

test('a checked ordering answer shows no "undefined" and no empty why span when notes are empty', () => {
    const page = readFileSync(join(repo, 'exam_apps/az-104/index.html'), 'utf8');
    const from = page.indexOf('const esc =');
    const stepFrom = page.indexOf('function stepOk');
    const bodyFrom = page.indexOf('function orderBody');
    const bodyTo = page.indexOf('function qView');
    const context = vm.createContext({});
    vm.runInContext(`${page.slice(from, page.indexOf('\n', from))}\n${page.slice(stepFrom, page.indexOf('\n}\n', stepFrom) + 3)}\n${page.slice(bodyFrom, bodyTo)}\nvar S = {checked: true};`, context);
    const render = (notes) => vm.runInContext(`orderBody({seq: ['one', 'two'], q: {steps: ['one', 'two'], notes: ${JSON.stringify(notes)}}})`, context);
    for (const html of [render([]), vm.runInContext("orderBody({seq: ['one'], q: {steps: ['one', 'two']}})", context)]) {
        assert.doesNotMatch(html, /undefined/);
        assert.doesNotMatch(html, /<span class="why"><\/span>/);
        assert.match(html, /Correct sequence/);
    }
    assert.match(render(['n1', 'n2']), /<span class="why">n2<\/span>/);
});

test('labs need cost, break/fix and clean-up, and the secrets scan finds the bad patterns', () => {
    for (const [field, value] of [['cost', ''], ['cleanup', []], ['brk', []], ['id', 'zero']]) {
        const root = fixture({ 'docs/study/az-104/labs.json': JSON.stringify([{ ...LAB, [field]: value }]) });
        try {
            const result = build(root);
            assert.equal(result.status, 1, field);
            assert.match(result.stderr, new RegExp(field), field);
        } finally { rmSync(root, { recursive: true, force: true }); }
    }
    const guid = ['0123abcd', '4567', '89ab', 'cdef', '0123456789ab'].join('-');
    const flagged = [guid, 'AccountKey=abc', 'https://host/x?a=1&sig=abc', 'http://host/', 'curl -s https://x | sh', 'powershell -ExecutionPolicy Bypass', 'Invoke-Expression $x', '-----BEGIN RSA', 'ssh-rsa AAAAB3'];
    for (const text of flagged) assert.ok(scanText(text).length > 0, text);
    assert.deepEqual(scanText('Use rg-az104-lab01 and https://learn.microsoft.com/azure/x with az account show'), []);
});

test('make_docs.py output re-opens in python-docx (only when AZ104_PYTHON is set)', (t) => {
    const python = process.env.AZ104_PYTHON;
    if (!python) { t.skip('AZ104_PYTHON not set'); return; }
    const out = mkdtempSync(join(tmpdir(), 'az104-docs-'));
    try {
        const run = spawnSync(python, [join(repo, 'docs/study/az-104/make_docs.py'), '--out', out], { encoding: 'utf8' });
        assert.equal(run.status, 0, run.stderr);
        const reopen = spawnSync(python, ['-I', '-c', 'import glob, sys, docx\nfiles = glob.glob(sys.argv[1] + "/*.docx")\nassert len(files) >= 2, files\nfor f in files:\n    assert len(docx.Document(f).paragraphs) > 0, f', out], { encoding: 'utf8' });
        assert.equal(reopen.status, 0, reopen.stderr);
        assert.ok(existsSync(out));
    } finally { rmSync(out, { recursive: true, force: true }); }
});
