import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(repo, 'exam_apps/az-104/index.html'), 'utf8');

/** Runs the data and restore part of the built page (before the DOM code) in a bare vm context. */
function load() {
    const start = html.indexOf('const BACKUP_MAX_LENGTH');
    const end = html.indexOf('const freshStore');
    assert.ok(start > 0 && end > start);
    const context = vm.createContext({});
    vm.runInContext(html.slice(start, end) + '\nthis.__Q = Q; this.__LABS = LABS; this.__KEY = KEY; this.__parse = (text, keepRun) => cleanBackup(text, Q.map(q => q.id), {keepRun: !!keepRun});', context);
    return context;
}

test('QC az104: 100 questions, domain counts, unique ids, valid answers, learn links', () => {
    const { __Q: Q } = load();
    assert.equal(Q.length, 100);
    const counts = [0, 0, 0, 0, 0, 0];
    for (const q of Q) counts[q.d]++;
    assert.deepEqual(counts.slice(1), [24, 19, 24, 19, 14]);
    assert.equal(new Set(Q.map((q) => q.id)).size, 100);
    for (const q of Q) {
        assert.ok(q.l && q.l.startsWith('https://learn.microsoft.com/'), `link ${q.id}`);
        assert.ok(q.q && q.e, `text ${q.id}`);
        if (q.type === 'order') assert.ok(q.steps.length >= 2, `steps ${q.id}`);
        else assert.ok(q.c.length >= 1 && q.w.length >= 3 && q.c.every((a) => !q.w.includes(a)), `answers ${q.id}`);
    }
});

test('QC az104: store key and restore validation', () => {
    const c = load();
    assert.equal(c.__KEY, 'az104.lab.v1');
    const ids = c.__Q.map((q) => q.id);
    assert.equal(c.__parse('{bad', false), null);
    assert.equal(c.__parse(' '.repeat(512 * 1024 + 1), false), null);
    assert.equal(c.__parse(JSON.stringify({ q: { 1001: { seen: 1, right: 1, last: true } } }), false) !== null, true);
    const unknown = c.__parse(JSON.stringify({ q: { 99999: { seen: 1, right: 1, last: true }, [ids[0]]: { seen: 1, right: 1, last: true } } }), false);
    assert.deepEqual(Object.keys(unknown.q), [String(ids[0])]);
    const label = '<img src=x onerror=alert(1)>';
    const kept = c.__parse(JSON.stringify({ attempts: [{ ts: 1, mode: 'm', label, right: 1, total: 2, dom: {} }] }), false);
    assert.equal(kept.attempts[0].label, label, 'stored as plain text');
    // Render path: the progress table passes label through esc(); check the source does.
    assert.match(html, /const esc = s => String\(s\)\.replace\(\/\[&<>"'\]\/g/);
    assert.match(html, /'<\/td><td>' \+ esc\(a\.label\) \+ '<\/td>/);
});

test('QC az104: 13 labs with required sections and resource group name', () => {
    const { __LABS: labs } = load();
    assert.equal(labs.length, 13);
    labs.forEach((lab, i) => {
        const text = JSON.stringify(lab);
        assert.equal(lab.id, i);
        assert.ok(lab.cost && lab.cost.length > 0, `cost ${i}`);
        assert.ok(lab.brk.length > 0 && lab.brk.every((b) => b.sym && b.cause && b.fix), `break/fix ${i}`);
        assert.ok(lab.cleanup.length > 0, `cleanup ${i}`);
        if (i > 0) assert.ok(text.includes(`rg-az104-lab${String(i).padStart(2, '0')}`), `rg ${i}`);
    });
});
