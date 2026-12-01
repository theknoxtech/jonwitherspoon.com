import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, appendFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { build } from '../exam_apps/az-104/source/build.mjs';

// QC round 4: the ordering-question notes fix (empty notes show no "why" line; bad notes fail the build).
const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(repo, 'exam_apps/az-104/index.html'), 'utf8');

function makeElement() {
    return { innerHTML: '', textContent: '', value: '', hidden: false, dataset: {}, style: {}, classList: { toggle() {} }, setAttribute() {}, addEventListener() {}, closest() { return makeElement(); }, select() {}, click() {} };
}

function loadPage() {
    const elements = new Map();
    const listeners = {};
    const storage = new Map();
    const element = (key) => { if (!elements.has(key)) elements.set(key, makeElement()); return elements.get(key); };
    const document = {
        querySelector: (selector) => element(selector), getElementById: (id) => element('#' + id), querySelectorAll: () => [],
        addEventListener: (type, handler) => { (listeners[type] = listeners[type] || []).push(handler); }, visibilityState: 'visible'
    };
    const context = { document, window: { addEventListener() {}, scrollTo() {} }, location: { hash: '' }, setInterval: () => 1, clearInterval() {}, console };
    context.localStorage = { getItem: (k) => (storage.has(k) ? storage.get(k) : null), setItem: (k, v) => { storage.set(k, String(v)); } };
    vm.createContext(context);
    vm.runInContext(html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>')), context);
    return { evaluate: (code) => vm.runInContext(code, context) };
}

// Checks one ordering question with a given answer order; returns the rendered result body and the score.
function checkOrder(page, id, mode) {
    return page.evaluate(`(() => {
        const q = Q.find(x => x.id === ${id});
        const it = buildItem(q);
        S = {mode: 'seq', label: 'Setup sequences', items: [it], i: 0, instant: true, limit: 0, left: 0, checked: false, started: Date.now(), endless: false, pickId: ''};
        const mode = ${JSON.stringify(mode)};
        it.seq = mode === 'right' ? q.steps.slice() : mode === 'wrong' ? q.steps.slice().reverse() : [it.pool.find(t => !q.steps.includes(t)) || q.steps[1]];
        submit();
        return JSON.stringify({ ok: it.ok, done: it.done, checked: S.checked, body: orderBody(it), steps: q.steps, notesLen: q.notes.length });
    })()`);
}

test('QC4 orders: all 28 ordering questions render checked answers cleanly, right and wrong, scoring unchanged', () => {
    const page = loadPage();
    const ids = JSON.parse(page.evaluate('JSON.stringify(Q.filter(q => q.type === "order").map(q => q.id))'));
    assert.equal(ids.length, 28);
    for (const id of ids) {
        for (const mode of ['right', 'wrong', 'partial']) {
            const result = JSON.parse(checkOrder(page, id, mode));
            assert.ok(result.done && result.checked, `${id} ${mode} checked`);
            const text = result.body;
            assert.doesNotMatch(text, /undefined|null|NaN/, `${id} ${mode}: bad word in body`);
            assert.doesNotMatch(text, /<span class="why"><\/span>/, `${id} ${mode}: empty why span`);
            assert.doesNotMatch(text, /class="why"/, `${id} ${mode}: why span present though no notes exist (${result.notesLen} notes)`);
            assert.match(text, /Correct sequence/);
            assert.match(text, /Your sequence/);
            // every correct step is shown in the order, escaped as the page escapes it
            let from = text.indexOf('Correct sequence');
            for (const step of result.steps) {
                const escaped = step.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
                const at = text.indexOf(escaped, from);
                assert.ok(at >= 0, `${id}: correct step missing or out of order: ${step}`);
                from = at + escaped.length;
            }
            if (mode === 'right') assert.equal(result.ok, true, `${id} right order must score right`);
            if (mode === 'partial') assert.equal(result.ok, false, `${id} one-step answer must score wrong`);
            if (mode === 'wrong') {
                // reversed order: wrong unless the question lists swappable groups that make it equal
                const swap = page.evaluate(`JSON.stringify(Q.find(x => x.id === ${id}).swap || null)`);
                if (swap === 'null') assert.equal(result.ok, false, `${id} reversed order must score wrong`);
            }
        }
    }
});

test('QC4 orders: a question with notes still shows each note, and the Plan page panel text is the new one', () => {
    const page = loadPage();
    const body = page.evaluate(`(() => {
        const q = {id: 9, d: 1, steps: ['one', 'two'], extra: [], notes: ['why one', 'why two'], swap: null};
        const it = {q, type: 'order', pool: ['one', 'two'], seq: ['one', 'two'], picked: [], done: true, ok: true};
        S = {checked: true, items: [it], i: 0};
        return orderBody(it);
    })()`);
    assert.equal((body.match(/<span class="why">/g) || []).length, 2);
    assert.match(body, /why one/);
    // partial notes (a non-string entry) must not print the word undefined or null
    const odd = page.evaluate(`(() => {
        const q = {id: 9, d: 1, steps: ['one', 'two', 'three'], extra: [], notes: ['why one', 7, null]};
        const it = {q, type: 'order', pool: q.steps, seq: q.steps.slice(), picked: [], done: true, ok: true};
        S = {checked: true, items: [it], i: 0};
        return orderBody(it);
    })()`);
    assert.doesNotMatch(odd, /undefined|null|NaN|>7</);
    assert.equal((odd.match(/<span class="why">/g) || []).length, 1);
    assert.ok(html.includes('The order Microsoft documents. Practice them in Setup sequences.'));
    assert.ok(!html.includes('interchangeable in the notes'));
});

// ---------------------------------------------------------------- build rule for notes
function tempRoot() {
    const root = mkdtempSync(join(tmpdir(), 'az104-qc4-'));
    mkdirSync(join(root, 'exam_apps/az-104'), { recursive: true });
    mkdirSync(join(root, 'docs/study/az-104'), { recursive: true });
    cpSync(join(repo, 'exam_apps/az-104/source'), join(root, 'exam_apps/az-104/source'), { recursive: true });
    cpSync(join(repo, 'docs/study/az-104/labs.json'), join(root, 'docs/study/az-104/labs.json'));
    return root;
}

function buildWith(notesExpression, omit = false) {
    const root = tempRoot();
    try {
        const link = "'https://learn.microsoft.com/en-us/azure/test'";
        const call = omit
            ? `\naddo(5990, 5, 'Test', 'Place the steps in order.', ['a', 'b', 'c'], [], undefined, 'Because.', ${link});\n`
            : `\naddo(5990, 5, 'Test', 'Place the steps in order.', ['a', 'b', 'c'], [], ${notesExpression}, 'Because.', ${link});\n`;
        appendFileSync(join(root, 'exam_apps/az-104/source/d5.js'), call);
        return build(root);
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
}

test('QC4 build: notes of the right length, an empty list, undefined and null all build', () => {
    for (const expression of ["['x', 'y', 'z']", '[]', 'undefined', 'null']) {
        const result = buildWith(expression);
        assert.deepEqual(result.problems, [], `notes ${expression}`);
        assert.ok(result.html, `notes ${expression} should build`);
    }
    assert.ok(buildWith('', true).html, 'notes left out');
});

test('QC4 build: wrong-length notes, a number note, a non-array and an empty-string note array behave by the rule', () => {
    for (const expression of ["['x', 'y']", "['x', 'y', 'z', 'w']", "['x', 7, 'z']", "['x', null, 'z']", "'text'", '5', '{}']) {
        const result = buildWith(expression);
        assert.equal(result.html, null, `notes ${expression} must fail the build`);
        assert.match(result.problems.join('\n'), /5990.*notes must be empty or hold one string per step \(3 steps\)/, `notes ${expression}: ${result.problems.join(' | ')}`);
    }
    // all-empty-string notes of full length are strings, so allowed by the rule; the page then shows no why span
    assert.ok(buildWith("['', '', '']").html);
});

test('the app links back to the Labs page and the site home', () => {
    assert.match(html, /<nav class="crumbs"[^>]*>\s*<a href="\/labs\/">[^<]*All labs<\/a>\s*<a href="\/">jonwitherspoon\.com<\/a>\s*<\/nav>/);
});
