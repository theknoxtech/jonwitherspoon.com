import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';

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

test('QC az104: full bank (469), domain counts, unique ids, valid answers, learn links', () => {
    const { __Q: Q } = load();
    assert.equal(Q.length, 469);
    const counts = [0, 0, 0, 0, 0, 0];
    for (const q of Q) counts[q.d]++;
    assert.deepEqual(counts.slice(1), [117, 88, 108, 90, 66]);
    assert.equal(new Set(Q.map((q) => q.id)).size, Q.length);
    for (const q of Q) {
        assert.ok(q.l && q.l.startsWith('https://learn.microsoft.com/'), `link ${q.id}`);
        assert.ok(q.q && q.e, `text ${q.id}`);
        if (q.type === 'order') assert.ok(q.steps.length >= 2, `steps ${q.id}`);
        else assert.ok(q.c.length >= 1 && q.w.length >= (q.c.length === 1 ? 3 : 2) && q.c.every((a) => !q.w.includes(a)), `answers ${q.id}`);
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

// ---- Round 2: lab safety (no default SSH/RDP exposure) and Lab 12 clean-up order ----
const labsData = JSON.parse(readFileSync(join(repo, 'docs/study/az-104/labs.json'), 'utf8'));

/** Every command string in the labs data, with its lab id. */
function allCommands() {
    const found = [];
    const walk = (node, labId) => {
        if (Array.isArray(node)) node.forEach((item) => walk(item, labId));
        else if (node && typeof node === 'object') {
            if (typeof node.cmd === 'string') found.push({ labId, cmd: node.cmd });
            Object.values(node).forEach((value) => walk(value, labId));
        }
    };
    labsData.forEach((lab) => walk(lab, lab.id));
    return found;
}

const BLANK_PUBLIC_IP = /--public-ip-address\s+(""|'')(\s|$)/;
const BLANK_LOAD_BALANCER = /--lb\s+(""|'')(\s|$)/;

test('QC az104 round 2: every az vm create has --nsg-rule NONE and a blank public IP', () => {
    const creates = allCommands().filter((c) => /\baz vm create\b/.test(c.cmd));
    assert.ok(creates.length >= 10, `expected at least 10 az vm create commands, found ${creates.length}`);
    for (const { labId, cmd } of creates) {
        assert.match(cmd, /--nsg-rule\s+NONE(\s|$)/, `lab ${labId} lacks --nsg-rule NONE: ${cmd}`);
        assert.match(cmd, BLANK_PUBLIC_IP, `lab ${labId} lacks a blank --public-ip-address: ${cmd}`);
    }
});

test('QC az104 round 2: every az vmss create has a blank public IP and a blank load balancer', () => {
    const creates = allCommands().filter((c) => /\baz vmss create\b/.test(c.cmd));
    assert.ok(creates.length >= 1);
    for (const { labId, cmd } of creates) {
        assert.match(cmd, BLANK_PUBLIC_IP, `lab ${labId} lacks a blank --public-ip-address: ${cmd}`);
        assert.match(cmd, BLANK_LOAD_BALANCER, `lab ${labId} lacks a blank --lb: ${cmd}`);
    }
});

test('QC az104 round 2: no lab command opens 22 or 3389 from Any, Internet or *', () => {
    for (const { labId, cmd } of allCommands()) {
        if (!/\baz network nsg rule create\b/.test(cmd)) continue;
        if (/--access\s+Deny/i.test(cmd)) continue;
        const ports = (cmd.match(/--destination-port-ranges?\s+(\S+(?:\s+\d+(?:-\d+)?)*)/) || [, ''])[1].split(/\s+/);
        const opensRemoteAccess = ports.some((range) => {
            const [low, high = low] = range.split('-').map(Number);
            return [22, 3389].some((port) => port >= low && port <= high) || range === '*';
        });
        if (!opensRemoteAccess) continue;
        const source = (cmd.match(/--source-address-prefix(?:es)?\s+(\S+)/) || [, '*'])[1].replace(/["']/g, '');
        const fromAsg = /--source-asgs\s+\S+/.test(cmd);
        const wide = !fromAsg && ['*', 'Any', 'Internet', '0.0.0.0/0', '0.0.0.0'].includes(source);
        assert.equal(wide, false, `lab ${labId} opens remote access to ${source}: ${cmd}`);
    }
    // The text never tells the learner to open it either (prose only warns against it).
    const prose = JSON.stringify(labsData);
    assert.doesNotMatch(prose, /--source-address-prefixes? (\*|Internet|Any)[^"]*--destination-port-ranges? (22|3389)/);
});

test('QC az104 SEC-013: no step outside clean-up contains az group delete', () => {
    for (const lab of labsData) {
        const { cleanup, ...rest } = lab;
        assert.doesNotMatch(JSON.stringify(rest), /az group delete/, `lab ${lab.id} has az group delete outside clean-up`);
    }
});

/** Positions of the Lab 12 clean-up steps in the order they are written. */
const CLEANUP_MARKERS = [
    'Stop protection and delete the backup data',
    'Undelete it, disable soft delete',
    'Delete the vault',
    'Delete the VM group rg-az104-lab12 ',
    'Delete the resource group rg-az104-lab12-vault'
];

test('QC az104 round 2: Lab 12 clean-up order in labs.json', () => {
    const lab = labsData.find((entry) => entry.id === 12);
    const positions = CLEANUP_MARKERS.map((marker) => {
        const index = lab.cleanup.findIndex((step) => step.includes(marker));
        assert.ok(index >= 0, `missing clean-up step: ${marker}`);
        return index;
    });
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b), 'clean-up steps out of order');
    assert.equal(new Set(positions).size >= 4, true);
    // Vault delete must come before either resource group delete.
    assert.ok(positions[2] < positions[3] && positions[2] < positions[4]);
});

test('QC az104 round 2: Lab 12 clean-up order in labs.docx (python-docx read-back)', (t) => {
    const python = process.env.AZ104_PYTHON;
    if (!python) { t.skip('AZ104_PYTHON not set'); return; }
    const script = [
        'import sys, json, docx',
        'doc = docx.Document(sys.argv[1])',
        'text = chr(10).join(p.text for p in doc.paragraphs)',
        'for table in doc.tables:',
        '    for row in table.rows:',
        '        for cell in row.cells:',
        '            text += chr(10) + cell.text',
        'print(json.dumps(text))'
    ].join('\n');
    const run = spawnSync(python, ['-I', '-c', script, join(repo, 'docs/study/az-104/labs.docx')], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    assert.equal(run.status, 0, run.stderr);
    const text = JSON.parse(run.stdout);
    const lab12 = text.slice(text.indexOf('Lab 12'));
    const positions = CLEANUP_MARKERS.map((marker) => {
        const index = lab12.lastIndexOf(marker);
        assert.ok(index >= 0, `missing in docx: ${marker}`);
        return index;
    });
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b), 'docx clean-up steps out of order');
});
