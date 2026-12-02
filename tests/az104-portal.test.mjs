import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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

test('a portal step is a labelled item without a checkbox, and a brk portal shows a Portal line', () => {
    const evaluate = loadApp();
    const lab = { ...LAB, parts: [{ t: 'Build', s: ['a', { portal: 'Open it' }] }], brk: [{ sym: 's', cause: 'c', fix: 'f', portal: 'Click here' }] };
    const html = evaluate(`labView(${JSON.stringify(lab)})`);
    assert.match(html, /<li class="portal"><b>Portal:<\/b> Open it<\/li>/);
    assert.match(html, /<p><b>Portal:<\/b> Click here<\/p>/);
});

test('portal text is HTML-escaped in steps and break-it items', () => {
    const evaluate = loadApp();
    const lab = { ...LAB, parts: [{ t: 'Build', s: [{ portal: '<b>x</b>' }] }], brk: [{ sym: 's', cause: 'c', fix: 'f', portal: '<b>y</b>' }] };
    const html = evaluate(`labView(${JSON.stringify(lab)})`);
    assert.ok(!html.includes('<b>x</b>'));
    assert.ok(!html.includes('<b>y</b>'));
    assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'));
    assert.ok(html.includes('&lt;b&gt;y&lt;/b&gt;'));
});
