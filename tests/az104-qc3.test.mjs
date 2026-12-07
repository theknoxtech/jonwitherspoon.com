import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';

// QC round 3 (full 470-question bank): bank quality, draws, restore edge cases, storage failures, Word files.
const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(repo, 'exam_apps/az-104/index.html'), 'utf8');

/** The data and restore part of the page, in a bare context. */
function loadData() {
    const start = html.indexOf('const BACKUP_MAX_LENGTH');
    const end = html.indexOf('const freshStore');
    const context = vm.createContext({});
    vm.runInContext(html.slice(start, end) + '\nthis.__Q = Q; this.__LABS = LABS; this.__clean = (text, keepRun) => cleanBackup(text, Q.map(q => q.id), {keepRun: !!keepRun});', context);
    return context;
}

// ---------------------------------------------------------------- bank quality
const WORD_COUNT = { two: 2, three: 3, four: 4, five: 5 };
const MARKERS = /unverified|not verified|\bTODO\b|\bTBD\b|FIXME|\bXXX\b|verify (this|before)|\[check\]|\?\?\?|lorem ipsum|placeholder/i;

test('QC3 bank: counts, weights, unique ids and stems, links, markers', () => {
    const { __Q: Q } = loadData();
    assert.equal(Q.length, 470);
    const counts = [0, 0, 0, 0, 0, 0];
    for (const q of Q) counts[q.d]++;
    assert.deepEqual(counts.slice(1), [118, 88, 108, 90, 66]);
    const target = [0.24, 0.19, 0.24, 0.19, 0.14];
    counts.slice(1).forEach((n, i) => assert.ok(Math.abs(n / Q.length - target[i]) < 0.03, `weight D${i + 1}: ${n / Q.length}`));
    assert.equal(new Set(Q.map((q) => q.id)).size, Q.length);
    for (const q of Q) assert.ok(q.id > q.d * 1000 && q.id < q.d * 1000 + 1000, `range ${q.id}`);
    const stems = Q.map((q) => q.q.toLowerCase().replace(/\s+/g, ' ').trim());
    const duplicates = stems.filter((s, i) => stems.indexOf(s) !== i);
    assert.equal(duplicates.length, 0, `duplicate stems: ${duplicates.join(' | ')}`);
    for (const q of Q) {
        assert.match(q.l, /^https:\/\/learn\.microsoft\.com\/en-us\//, `link ${q.id}: ${q.l}`);
        const everything = [q.q, q.e, q.t, ...(q.c || []), ...(q.w || []), ...(q.steps || []), ...(q.extra || []), ...(q.notes || [])].join('\n');
        assert.doesNotMatch(everything, MARKERS, `marker in ${q.id}`);
        assert.ok(!/\s{2,}$|^\s/.test(q.q), `stem whitespace ${q.id}`);
    }
});

test('QC3 bank: answers valid, correct answer never the longest, multi-answer stems state the count', () => {
    const { __Q: Q } = loadData();
    const ties = [];
    for (const q of Q.filter((x) => x.type !== 'order')) {
        // build.mjs asks for 3 wrong answers on single-answer questions; multi-answer ones need at least 2.
        assert.ok(q.c.length >= 1 && q.w.length >= (q.c.length === 1 ? 3 : 2), `answer lists ${q.id}`);
        assert.ok(q.c.length < 8 && q.c.length + q.w.length <= 8, `keyboard letters A-H ${q.id}`);
        const all = [...q.c, ...q.w];
        assert.equal(new Set(all.map((a) => a.toLowerCase())).size, all.length, `duplicate options ${q.id}`);
        assert.ok(all.every((a) => typeof a === 'string' && a.trim().length > 0), `blank option ${q.id}`);
        const longestCorrect = Math.max(...q.c.map((a) => a.length));
        const longestWrong = Math.max(...q.w.map((a) => a.length));
        assert.ok(longestCorrect <= longestWrong, `correct is longest ${q.id}`);
        if (longestCorrect === longestWrong) ties.push(q.id);
        const named = (q.q.match(/\b(two|three|four|five)\b/i) || [])[1];
        if (q.c.length > 1) {
            assert.ok(named, `multi-answer stem has no count ${q.id}: ${q.q}`);
            assert.equal(WORD_COUNT[named.toLowerCase()], q.c.length, `count mismatch ${q.id}`);
        }
    }
    // Ties are allowed by build.mjs (it fails only on strictly longer); recorded here so the report can quote the number.
    console.log(`QC3 info: ${ties.length} single or multi questions where the correct answer ties for longest`);
});

test('QC3 bank: ordering questions have no notes or exactly one string note per step', () => {
    const { __Q: Q } = loadData();
    const orders = Q.filter((q) => q.type === 'order');
    assert.ok(orders.length > 0);
    // Array.isArray works across the vm boundary; deepEqual against a local [] does not, so compare lengths.
    const bad = orders.filter((q) => !Array.isArray(q.notes) || (q.notes.length !== 0 && (q.notes.length !== q.steps.length || !q.notes.every((n) => typeof n === 'string')))).map((q) => q.id);
    assert.equal(bad.length, 0, `ordering questions with a broken notes list: ${bad.join(',')}`);
});

// ---------------------------------------------------------------- page harness
/** Makes a stand-in page element that records what the app writes into it. */
function makeElement() {
    return { innerHTML: '', textContent: '', value: '', hidden: false, dataset: {}, style: {}, classList: { toggle() {} }, setAttribute() {}, addEventListener() {}, closest() { return makeElement(); }, select() {}, click() {} };
}

/** Runs the page script against a fake document. `storage` is a Map, 'missing', 'throws' or 'quota'. */
function loadPage({ storage = new Map(), hash = '', mode = 'map' } = {}) {
    const elements = new Map();
    const listeners = {};
    const element = (key) => { if (!elements.has(key)) elements.set(key, makeElement()); return elements.get(key); };
    const document = {
        querySelector: (selector) => element(selector), getElementById: (id) => element('#' + id), querySelectorAll: () => [],
        addEventListener: (type, handler) => { (listeners[type] = listeners[type] || []).push(handler); }, visibilityState: 'visible'
    };
    const context = { document, window: { addEventListener() {}, scrollTo() {} }, location: { hash }, setInterval: () => 1, clearInterval() {}, console };
    if (mode === 'map') context.localStorage = { getItem: (k) => (storage.has(k) ? storage.get(k) : null), setItem: (k, v) => { storage.set(k, String(v)); } };
    if (mode === 'throws') Object.defineProperty(context, 'localStorage', { get() { throw new Error('SecurityError: storage denied'); } });
    if (mode === 'quota') context.localStorage = { getItem: () => null, setItem() { throw new Error('QuotaExceededError'); } };
    vm.createContext(context);
    const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
    vm.runInContext(script, context);
    const click = (act, dataset = {}) => {
        const target = { closest: () => ({ dataset: { act, ...dataset } }) };
        (listeners.click || []).forEach((handler) => handler({ target }));
    };
    const evaluate = (code) => vm.runInContext(code, context);
    return { context, storage, view: () => element('#view').innerHTML, element, click, evaluate };
}

const store = (page) => JSON.parse(page.storage.get('az104.lab.v1'));

test('QC3 draws: mock is 50 questions, 100 minutes, weighted, multiple choice only, no repeats', () => {
    const page = loadPage();
    for (let round = 0; round < 40; round++) {
        page.click('start', { mode: 'mock' });
        const items = page.evaluate('S.items.map(i => ({id: i.q.id, d: i.q.d, order: i.q.type === "order"}))');
        assert.equal(items.length, 50);
        assert.equal(page.evaluate('S.limit'), 6000);
        assert.equal(page.evaluate('S.label'), 'Full practice exam');
        assert.equal(new Set(items.map((i) => i.id)).size, 50);
        assert.ok(items.every((i) => !i.order));
        const byDomain = [0, 0, 0, 0, 0, 0];
        items.forEach((i) => byDomain[i.d]++);
        assert.equal(byDomain.slice(1).reduce((a, b) => a + b), 50);
        [0.24, 0.19, 0.24, 0.19, 0.14].forEach((w, i) => assert.ok(Math.abs(byDomain[i + 1] - 50 * w) < 1.01, `D${i + 1} got ${byDomain[i + 1]}`));
        page.click('end');
    }
});

test('QC3 draws: diagnostic draws 60 questions across the five domains', () => {
    const page = loadPage();
    const topics = page.evaluate('new Set(Q.filter(q => q.type !== "order").map(q => q.t)).size');
    page.click('start', { mode: 'diagnostic' });
    const items = page.evaluate('S.items.map(i => ({id: i.q.id, d: i.q.d, t: i.q.t}))');
    const byDomain = [0, 0, 0, 0, 0, 0];
    items.forEach((i) => byDomain[i.d]++);
    console.log(`QC3 info: diagnostic drew ${items.length} questions over ${topics} distinct topics; per domain ${byDomain.slice(1)}`);
    assert.equal(page.evaluate('S.limit'), 0, 'diagnostic has no clock');
    assert.equal(new Set(items.map((i) => i.id)).size, items.length);
    assert.equal(items.length, 60, `diagnostic drew ${items.length} (the page promises 60; ${topics} topics exist)`);
});

test('QC3 draws: unseen questions are drawn before seen ones', () => {
    const seed = new Map();
    const probe = loadPage();
    const d1 = probe.evaluate('Q.filter(q => q.d === 1 && q.type !== "order").map(q => q.id)');
    const seen = {};
    d1.slice(0, 60).forEach((id) => { seen[id] = { seen: 2, right: 1, last: true }; });
    seed.set('az104.lab.v1', JSON.stringify({ q: seen }));
    const page = loadPage({ storage: seed });
    page.click('start', { mode: 'mock' });
    const picked = page.evaluate('S.items.filter(i => i.q.d === 1).map(i => i.q.id)');
    assert.ok(picked.every((id) => !(id in seen)), 'a seen D1 question was drawn while unseen ones remained');
});

test('QC3 banner: hidden on the full bank, shown when a domain is short', () => {
    const page = loadPage();
    assert.equal(page.evaluate('bankNotice()'), '');
    page.evaluate('route()');
    assert.ok(!page.view().includes('Bank has'));
    page.evaluate('Q.splice(0, Q.length, ...Q.filter(q => q.d !== 5 || q.id < 5006))');
    assert.match(page.evaluate('bankNotice()'), /Bank has \d+ questions/);
});

test('QC3 restore round trip: a mock in progress is saved to the store and resumed', () => {
    const first = loadPage();
    first.click('start', { mode: 'mock' });
    for (let n = 0; n < 3; n++) { first.click('pick', { i: '0' }); first.click('submit'); }
    first.evaluate('persistRun()');
    const saved = store(first);
    assert.equal(saved.run.items.length, 50);
    assert.equal(saved.run.i, 3);
    const second = loadPage({ storage: first.storage });
    assert.match(second.view(), /Saved quiz/);
    second.click('resume');
    assert.equal(second.evaluate('S.items.length'), 50);
    assert.equal(second.evaluate('S.i'), 3);
    assert.equal(second.evaluate('S.limit'), 6000);
    assert.equal(second.evaluate('S.items.filter(i => i.done).length'), 3);
    assert.equal(second.evaluate('view'), 'q');
});

test('QC3 restore: a saved run with a removed question id is ignored and the page still opens', () => {
    const seed = new Map([['az104.lab.v1', JSON.stringify({ q: { 99999: { seen: 1, right: 1, last: true }, 1001: { seen: 2, right: 1, last: false } }, run: { mode: 'mock', label: 'x', i: 0, items: [{ id: 99999, type: '', opts: null, picked: [], done: false, ok: false }] } })]]);
    const page = loadPage({ storage: seed });
    assert.ok(!page.view().includes('Saved quiz'));
    assert.deepEqual(Object.keys(page.evaluate('JSON.parse(JSON.stringify(store.q))')), ['1001']);
    page.click('start', { mode: 'mock' });
    assert.equal(page.evaluate('S.items.length'), 50);
});

// ---------------------------------------------------------------- restore edge cases
const GOOD_ATTEMPT = { ts: 1, mode: 'mock', label: 'Mock', right: 1, total: 2, dom: { 1: [1, 2] } };

test('QC3 cleanBackup: 512 KB boundary is exact', () => {
    const { __clean: clean } = loadData();
    const body = '{"plan":{"1-0":true}}';
    const limit = 512 * 1024;
    assert.ok(clean(body + ' '.repeat(limit - body.length), false) !== null, 'exactly 512 KB accepted');
    assert.equal(clean(body + ' '.repeat(limit - body.length + 1), false), null, '512 KB + 1 rejected');
});

test('QC3 cleanBackup: __proto__ and constructor keys never reach the result or Object.prototype', () => {
    const { __clean: clean, __Q: Q } = loadData();
    const id = Q[0].id;
    const text = `{"__proto__":{"polluted":"yes"},"constructor":{"prototype":{"polluted":"yes"}},"q":{"__proto__":{"seen":1,"right":1,"last":true},"${id}":{"seen":1,"right":1,"last":true,"__proto__":{"polluted":"yes"}}},"plan":{"__proto__":true,"1-0":true},"lab":{"__proto__":true},"attempts":[{"ts":1,"mode":"m","label":"l","right":1,"total":1,"dom":{"__proto__":[1,1],"1":[1,1]},"__proto__":{"polluted":"yes"}}]}`;
    const result = clean(text, false);
    assert.equal(({}).polluted, undefined);
    assert.ok(result !== null);
    assert.equal(result.polluted, undefined);
    assert.deepEqual(Object.keys(result.q), [String(id)]);
    assert.deepEqual(Object.keys(result.plan), ['1-0']);
    assert.deepEqual(Object.keys(result.lab), []);
    assert.deepEqual(Object.keys(result.attempts[0].dom), ['1']);
    assert.equal(result.q[id].polluted, undefined);
});

test('QC3 cleanBackup: huge attempt arrays are cut to the last 60 and cannot exceed the size cap', () => {
    const { __clean: clean } = loadData();
    const many = Array.from({ length: 5000 }, (_, i) => ({ ...GOOD_ATTEMPT, ts: i + 1 }));
    const text = JSON.stringify({ attempts: many });
    assert.ok(text.length < 512 * 1024, 'fixture fits under the cap');
    const result = clean(text, false);
    assert.equal(result.attempts.length, 60);
    assert.equal(result.attempts[59].ts, 5000);
    assert.equal(result.attempts[0].ts, 4941);
    const tooBig = JSON.stringify({ attempts: Array.from({ length: 20000 }, (_, i) => ({ ...GOOD_ATTEMPT, ts: i + 1 })) });
    assert.ok(tooBig.length > 512 * 1024);
    assert.equal(clean(tooBig, false), null);
    assert.equal(clean(JSON.stringify({ attempts: [...many.slice(0, 5), { ts: 'x' }] }), false), null, 'a bad attempt in the kept window rejects');
});

test('QC3 cleanBackup: labels and modes are capped at 80 characters', () => {
    const { __clean: clean } = loadData();
    const attempt = (label, mode = 'm') => JSON.stringify({ attempts: [{ ...GOOD_ATTEMPT, label, mode }] });
    assert.equal(clean(attempt('x'.repeat(80)), false).attempts[0].label.length, 80);
    assert.equal(clean(attempt('x'.repeat(81)), false), null);
    assert.equal(clean(attempt('ok', 'm'.repeat(81)), false), null);
    assert.equal(clean(attempt('<img src=x onerror=alert(1)>'), false).attempts[0].label, '<img src=x onerror=alert(1)>');
});

test('QC3 cleanBackup: attempts keep only dom keys 1 to 5 as [int, int]; right never above total', () => {
    const { __clean: clean } = loadData();
    const make = (change) => { const a = structuredClone(GOOD_ATTEMPT); change(a); return JSON.stringify({ attempts: [a] }); };
    assert.equal(clean(make((a) => { a.dom = { 6: [1, 1] }; }), false).attempts[0].dom[6], undefined);
    for (const change of [(a) => { a.dom = { 1: [1] }; }, (a) => { a.dom = { 1: [-1, 2] }; }, (a) => { a.dom = { 1: [1.5, 2] }; }, (a) => { a.right = 3; }, (a) => { a.total = -1; }, (a) => { a.ts = null; }, (a) => { a.dom = []; }]) {
        assert.equal(clean(make(change), false), null);
    }
});

// ---------------------------------------------------------------- XSS in every store field
const PAYLOADS = ['<img src=x onerror=alert(1)>', '"><script>alert(1)</script>', "'\"><svg onload=alert(1)>"];

test('QC3 XSS: hostile strings in every store field render as text on every tab', () => {
    for (const payload of PAYLOADS) {
        const label = payload.slice(0, 80);
        const hostile = {
            q: {}, plan: { [payload]: true, '1-0': true }, lab: { [payload]: true, 'b-0-0': true },
            attempts: [{ ts: 1, mode: payload.slice(0, 80), label, right: 1, total: 2, dom: {} }],
            exam: '2027-01-01', planStart: '2026-12-01',
            run: { mode: payload.slice(0, 80), label: payload.slice(0, 80), pickId: payload, i: 0, items: [] }
        };
        const probe = loadPage();
        const id = probe.evaluate('Q.find(q => q.type !== "order").id');
        const orderId = probe.evaluate('Q.find(q => q.type === "order").id');
        hostile.run.items = [
            { id, type: '', opts: [{ t: payload, ok: true }, { t: 'b', ok: false }], pool: [payload], seq: [payload], picked: [0], done: false, ok: false },
            { id: orderId, type: 'order', opts: null, pool: [payload, 'x'], seq: [payload], picked: [], done: false, ok: false }
        ];
        const seed = new Map([['az104.lab.v1', JSON.stringify(hostile)]]);
        for (const hash of ['', '#plan', '#labs', '#progress']) {
            const page = loadPage({ storage: new Map(seed), hash });
            const shown = [page.view()];
            if (hash === '') {
                page.click('resume');
                shown.push(page.view());
                page.evaluate('S.i = 1; render()');
                shown.push(page.view());
                page.click('end');
                shown.push(page.view());
            }
            for (const output of shown) {
                assert.ok(!output.includes(payload), `raw payload on tab "${hash}": ${payload}`);
                assert.doesNotMatch(output, /<(img|svg)\b[^>]*(onerror|onload)/i);
                assert.doesNotMatch(output, /<script>alert/i);
            }
            if (hash === '#progress') assert.ok(shown[0].includes(payload.slice(0, 80).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')), 'label shown as escaped text');
        }
    }
});

test('QC3 XSS: restore through the paste box stores the label as text and drops non-matching keys', () => {
    const page = loadPage({ hash: '#progress' });
    const text = JSON.stringify({ plan: { '<img src=x onerror=1>': true, '2-1': true }, attempts: [{ ts: 1, mode: 'm', label: '<img src=x onerror=alert(1)>', right: 1, total: 2, dom: {} }] });
    page.element('#imp').value = text;
    page.click('import');
    const saved = store(page);
    assert.deepEqual(Object.keys(saved.plan), ['2-1']);
    assert.equal(saved.attempts[0].label, '<img src=x onerror=alert(1)>');
    assert.ok(!page.view().includes('<img src=x'));
    page.element('#imp').value = '{"attempts":[{"ts":1,"mode":"m","label":"' + 'y'.repeat(81) + '","right":1,"total":2,"dom":{}}]}';
    const before = page.storage.get('az104.lab.v1');
    page.click('import');
    assert.equal(page.element('#impmsg').textContent, 'Not a valid backup');
    assert.equal(page.storage.get('az104.lab.v1'), before, 'a rejected restore leaves the store untouched');
});

// ---------------------------------------------------------------- storage unavailable
for (const mode of ['missing', 'throws', 'quota']) {
    test(`QC3 storage ${mode}: the app opens, starts a mock, finishes it and shows every tab`, () => {
        for (const hash of ['', '#plan', '#labs', '#progress']) {
            const page = loadPage({ mode, hash });
            assert.ok(page.view().length > 500, `tab ${hash || 'practice'} rendered`);
        }
        const page = loadPage({ mode });
        assert.ok(page.view().includes('Baseline diagnostic'));
        page.click('start', { mode: 'mock' });
        page.click('pick', { i: '0' });
        page.click('submit');
        page.click('end');
        assert.equal(page.evaluate('view'), 'result');
    });
}

// ---------------------------------------------------------------- ordering question display
test('QC3 sequences: checked ordering answer shows no literal "undefined"', () => {
    const page = loadPage();
    page.click('start', { mode: 'seq' });
    page.evaluate('S.items.forEach(it => { it.seq = it.q.steps.slice(); })');
    page.click('submit');
    assert.ok(page.evaluate('S.checked'));
    assert.doesNotMatch(page.view(), /undefined/);
    assert.doesNotMatch(page.view(), /<span class="why"><\/span>/, 'no empty why span');
});

// ---------------------------------------------------------------- Word files and labs.json
test('QC3 labs: the labs inside index.html equal docs/study/az-104/labs.json', () => {
    const { __LABS: labs } = loadData();
    const source = JSON.parse(readFileSync(join(repo, 'docs/study/az-104/labs.json'), 'utf8'));
    assert.deepEqual(JSON.parse(JSON.stringify(labs)), source);
});

test('QC3 docs: make_docs.py regenerates both Word files byte-identically (needs AZ104_PYTHON)', (t) => {
    const python = process.env.AZ104_PYTHON;
    if (!python) { t.skip('AZ104_PYTHON not set'); return; }
    const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
    const outputs = [];
    try {
        for (let round = 0; round < 2; round++) {
            const out = mkdtempSync(join(tmpdir(), 'az104-docs3-'));
            outputs.push(out);
            const run = spawnSync(python, [join(repo, 'docs/study/az-104/make_docs.py'), '--out-dir', out], { encoding: 'utf8' });
            assert.equal(run.status, 0, run.stderr);
            assert.deepEqual(readdirSync(out).sort(), ['labs.docx', 'study-plan.docx']);
            for (const name of ['labs.docx', 'study-plan.docx']) {
                assert.equal(hash(join(out, name)), hash(join(repo, 'docs/study/az-104', name)), `${name} differs from the committed file (run ${round + 1})`);
            }
        }
    } finally { outputs.forEach((out) => rmSync(out, { recursive: true, force: true })); }
});
