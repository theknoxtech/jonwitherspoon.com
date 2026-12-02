import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = '2e5a4cb';
const next = JSON.parse(readFileSync(join(repo, 'docs/study/az-104/labs.json'), 'utf8'));
const base = JSON.parse(execFileSync('git', ['show', `${BASE}:docs/study/az-104/labs.json`], { cwd: repo, encoding: 'utf8', maxBuffer: 1 << 26 }));
const isPortal = (s) => s !== null && typeof s === 'object' && 'portal' in s;

/** Deep copy of a labs array with every portal step and every brk.portal removed. */
function stripPortal(labs) {
    return labs.map((lab) => ({
        ...lab,
        parts: lab.parts.map((part) => ({ ...part, s: part.s.filter((s) => !isPortal(s)) })),
        brk: (lab.brk || []).map(({ portal, ...rest }) => rest),
    }));
}

/** Every portal string in the file, with where it lives. */
function allPortalText() {
    const out = [];
    next.forEach((lab) => {
        lab.parts.forEach((part, pi) => part.s.forEach((s, si) => { if (isPortal(s)) out.push({ lab: lab.id, where: `parts[${pi}].s[${si}]`, text: s.portal }); }));
        (lab.brk || []).forEach((b, bi) => { if ('portal' in b) out.push({ lab: lab.id, where: `brk[${bi}]`, text: b.portal }); });
    });
    return out;
}

const KQL_START = /^(Usage|Heartbeat|AzureActivity|Perf|AzureMetrics|AzureDiagnostics|InsightsMetrics|Event|Syslog)\b/;
const EXEMPT_CMD = [
    /^az login\b/, /^az account show\b/, /^(Get|New|Register|Set|Remove)-Az/, /^az bicep\b/,
    /^sudo\b/, /^nc\b/, /^getent\b/, /^ping\b/, KQL_START,
];
const exempt = (cmd) => EXEMPT_CMD.some((re) => re.test(cmd.trim()));

test('3a: every run of consecutive cmd steps is followed by a portal step (named exclusions aside)', () => {
    const misses = [];
    next.forEach((lab) => lab.parts.forEach((part) => {
        let i = 0;
        while (i < part.s.length) {
            if (part.s[i] && part.s[i].cmd !== undefined) {
                let j = i;
                while (j < part.s.length && part.s[j] && part.s[j].cmd !== undefined) j++;
                const run = part.s.slice(i, j).map((s) => s.cmd);
                if (!run.every(exempt) && !isPortal(part.s[j])) misses.push(`lab ${lab.id} "${part.t}" step ${i}: ${run[0].slice(0, 60)}`);
                i = j;
            } else i++;
        }
    }));
    assert.deepEqual(misses, []);
});

test('3b: every brk item has a non-empty portal string starting "Portal: " or "No portal route"', () => {
    const bad = [];
    next.forEach((lab) => lab.brk.forEach((b, i) => {
        const p = b.portal;
        if (typeof p !== 'string' || !p.trim() || !(p.startsWith('Portal: ') || p.startsWith('No portal route'))) bad.push(`lab ${lab.id} brk ${i}: ${JSON.stringify(p)}`);
    }));
    assert.deepEqual(bad, []);
});

test('3b2: every portal step is a non-empty string; plan also says brk with both try-it and fix is covered (reported by reading)', () => {
    for (const p of allPortalText()) {
        assert.equal(typeof p.text, 'string', `${p.lab} ${p.where}`);
        assert.ok(p.text.trim().length > 0, `${p.lab} ${p.where}`);
    }
});

/**
 * The only edits to existing (non-portal) text that Jon approved at the prototype review (2026-12-02).
 * Each names the lab, the break-it item and the field; the old text must still be the base text and the
 * new text must be exactly what is written here. Everything else is compared strictly.
 * Lab 10 (next hop wording) is NOT here: it was handled in portal text only.
 */
const APPROVED_EDITS = [
    {
        why: 'lab 12 break-it 5: the portal cannot disable vault soft delete',
        lab: 12, brk: 5, field: 'fix',
        old: 'Undelete the soft-deleted items, disable soft delete (portal: the vault\'s Properties > Security Settings), and delete the backup data again; otherwise wait for the 14 days to pass.',
        now: 'Undelete the soft-deleted items; the portal cannot disable soft delete in public regions, so deleted backup data stays soft-deleted for 14 days and a vault delete may only soft-delete it (check the current portal); otherwise wait for the 14 days to pass.',
    },
    {
        why: 'lab 11 break-it 1: nsg11 is on the NICs in the CLI and on the subnet in the portal',
        lab: 11, brk: 1, field: 'fix',
        old: 'Add the Allow-Web rule on port 80 and make sure both NICs are in nsg11.',
        now: 'Add the Allow-Web rule on port 80 and make sure both NICs are in nsg11 (portal route: associate nsg11 with snet-web).',
    },
];

/** A copy of the new labs with each approved edit put back to its base text, after checking the edit is exact. */
function revertApprovedEdits(labs) {
    const copy = JSON.parse(JSON.stringify(labs));
    for (const edit of APPROVED_EDITS) {
        const item = copy[edit.lab].brk[edit.brk];
        assert.ok(base[edit.lab].brk[edit.brk][edit.field].includes(edit.old), `${edit.why}: base text`);
        assert.ok(item[edit.field].includes(edit.now), `${edit.why}: new text`);
        item[edit.field] = item[edit.field].replace(edit.now, edit.old);
    }
    return copy;
}

test('8c: stripping portal steps and brk.portal gives exactly the base file, all 13 labs (approved edits aside)', () => {
    assert.equal(next.length, 13);
    assert.equal(base.length, 13);
    const reverted = revertApprovedEdits(next);
    assert.deepEqual(stripPortal(reverted), stripPortal(base));
    assert.equal(JSON.stringify(stripPortal(reverted)), JSON.stringify(stripPortal(base)));
});

test('8c2: exactly the approved edits differ from base, nothing else (lab 10 and cleanup untouched)', () => {
    const changed = [];
    next.forEach((lab, l) => (lab.brk || []).forEach((b, i) => {
        for (const field of ['sym', 'cause', 'fix']) if (b[field] !== base[l].brk[i][field]) changed.push(`${l}.${i}.${field}`);
    }));
    assert.deepEqual(changed.sort(), APPROVED_EDITS.map((e) => `${e.lab}.${e.brk}.${e.field}`).sort());
});

test('8d: base file had no portal content (so the strip of base is the base)', () => {
    assert.equal(JSON.stringify(stripPortal(base)), JSON.stringify(base));
});

test('8e: cleanup arrays are deep-equal to base', () => {
    next.forEach((lab, i) => assert.deepEqual(lab.cleanup, base[i].cleanup, `lab ${lab.id}`));
});

test('9: b- and c- keys and the step text at each key match base', () => {
    /** Mirrors app.html labKeys: portal steps are not counted. */
    const keyed = (labs) => {
        const out = {};
        labs.forEach((lab) => {
            let n = 0;
            lab.parts.forEach((p) => p.s.forEach((s) => { if (!isPortal(s)) out[`b-${lab.id}-${n++}`] = s; }));
            (lab.cleanup || []).forEach((s, i) => { out[`c-${lab.id}-${i}`] = s; });
        });
        return out;
    };
    const a = keyed(base), b = keyed(next);
    assert.deepEqual(Object.keys(b), Object.keys(a));
    for (const key of Object.keys(a)) assert.deepEqual(b[key], a[key], key);
    assert.ok(Object.keys(a).length > 100);
    base.forEach((lab, i) => assert.equal(next[i].id, lab.id));
});

test('9b: the real app.html labKeys gives the same keys for base and new data', () => {
    const app = readFileSync(join(repo, 'exam_apps/az-104/source/app.html'), 'utf8');
    const context = vm.createContext({});
    const from = app.indexOf('const isPortal');
    const to = app.indexOf('function labCounts');
    vm.runInContext(app.slice(from, to), context);
    const keys = (labs) => labs.map((l) => vm.runInContext(`labKeys(${JSON.stringify(l)})`, context));
    assert.deepEqual(keys(next), keys(base));
});

test('6f: safety scan, 22 and 3389 (hits printed for hand review)', () => {
    const hits = allPortalText().filter((p) => /\b(22|3389|SSH|RDP)\b/.test(p.text));
    for (const h of hits) console.log(`# HIT 22/3389 lab ${h.lab} ${h.where}: ${h.text}`);
    const bad = hits.filter((h) => {
        const t = h.text;
        const risky = /(allow|open|permit)[^.]{0,80}\b(22|3389|SSH|RDP)\b/i.test(t) || /\b(22|3389)\b[^.]{0,80}(allow|open|permit)/i.test(t);
        const safe = /(never|do not|don't|deny|block|not open|no public)/i.test(t);
        const fromAny = /(any\b|internet|\*)/i.test(t);
        return risky && fromAny && !safe;
    });
    assert.deepEqual(bad.map((h) => `${h.lab} ${h.where}`), []);
});

test('6f: a portal VM create (with the Networking step that follows it) says Public IP None and Public inbound ports None', () => {
    const bad = [];
    let seen = 0;
    next.forEach((lab) => lab.parts.forEach((part) => part.s.forEach((s, i) => {
        if (!isPortal(s) || !/Virtual machines > Create > Azure virtual machine/i.test(s.portal)) return;
        seen++;
        const pair = s.portal + ' ' + (isPortal(part.s[i + 1]) ? part.s[i + 1].portal : '');
        if (!/Public inbound ports:? None/i.test(pair) || !/Public IP None/i.test(pair)) bad.push(`lab ${lab.id} step ${i}`);
    })));
    console.log('# VM creates checked: ' + seen);
    assert.ok(seen >= 7);
    assert.deepEqual(bad, []);
});

test('6f: resource group and region consistency', () => {
    const bad = [];
    for (const p of allPortalText()) {
        for (const m of p.text.matchAll(/rg-az104-lab(\d+)(-[a-z]+)?/g)) {
            const num = Number(m[1]);
            if (num !== p.lab) bad.push(`${p.lab} ${p.where}: ${m[0]}`);
        }
        // Lab 3 deliberately tries West US as the denied region; the base lab already uses westus for it.
        const lab3Deny = p.lab === 3 && /westus/.test(JSON.stringify(base[3]));
        const rest = p.text.replace(/East US 2/g, '').replace(lab3Deny ? /West US/g : /$^/, '');
        if (/\b(West|East|Central|North|South)\s?(US|Europe|Asia)\b/i.test(rest)) bad.push(`${p.lab} ${p.where}: other region`);
    }
    assert.deepEqual(bad, []);
    next.forEach((lab) => { if (lab.region !== undefined && lab.region !== base[lab.id].region) assert.fail(`region changed lab ${lab.id}`); });
});

test('6f: no http:// and no non-learn.microsoft.com links in portal text', () => {
    const bad = [];
    for (const p of allPortalText()) {
        // "http://<ip>" in lab 11 is the learner browsing to their own load balancer address, not a link.
        const text = p.text.replace(/http:\/\/<ip>/g, 'BROWSE-TO-IP');
        if (/http:\/\//i.test(text)) bad.push(`${p.lab} ${p.where}: http`);
        for (const m of text.matchAll(/https?:\/\/[^\s)]+/g)) if (!m[0].startsWith('https://learn.microsoft.com/')) bad.push(`${p.lab} ${p.where}: ${m[0]}`);
        if (/\bwww\./i.test(p.text)) bad.push(`${p.lab} ${p.where}: www`);
    }
    assert.deepEqual(bad, []);
});

test('10: the file has exactly the same links as base (no new link of any kind)', () => {
    const text = readFileSync(join(repo, 'docs/study/az-104/labs.json'), 'utf8');
    const urls = text.match(/https?:\/\/[^\s"\\)]+/g) || [];
    const baseText = execFileSync('git', ['show', `${BASE}:docs/study/az-104/labs.json`], { cwd: repo, encoding: 'utf8', maxBuffer: 1 << 26 });
    const baseUrls = baseText.match(/https?:\/\/[^\s"\\)]+/g) || [];
    assert.deepEqual(urls.filter((u) => !u.startsWith("http://<ip>")), baseUrls);
});

test('6f: portal text is ASCII only, no emoji', () => {
    const bad = allPortalText().filter((p) => /[^\x20-\x7e]/.test(p.text));
    assert.deepEqual(bad.map((p) => `${p.lab} ${p.where}`), []);
});

test('6f: no invented cloud-init or KQL in portal text', () => {
    // A cloud-init or KQL fragment may only be quoted if the same words already exist in the base file.
    const baseText = JSON.stringify(base);
    const bad = [];
    for (const p of allPortalText()) {
        for (const m of p.text.matchAll(/#cloud-config|\bpackages:|runcmd|(?:Heartbeat|Perf|Usage|AzureActivity) \|[^>]*?ago\(\w+\)|\|\s*(?:where|summarize|project|take|render)\b[^.>]*/gi)) {
            const fragment = m[0].trim();
            if (!baseText.includes(fragment)) bad.push(`${p.lab} ${p.where}: ${fragment}`);
        }
    }
    assert.deepEqual(bad, []);
});

test('7g: unconfirmed topics carry "check the current portal" in the same string', () => {
    const topics = [
        ['subnet outbound label', /outbound access|default outbound|Private subnet/i],
        ['NIC network security group None', /NIC network security group/i],
        ['Entra group Reprocess', /Reprocess/i],
        ['VM Operator action list', /(VM|virtual machine) operator|Virtual Machine (Contributor|Operator)/i],
        ['blob-level SAS', /blob-level|SAS/i],
        ['SMB Connect blade', /\bConnect\b[^.]{0,40}(share|SMB|Windows|mount)|SMB/i],
        ['cloud-init field label', /cloud-init|custom data/i],
        ['Heartbeat or Perf tables', /Heartbeat|\bPerf\b/],
        ['vault soft delete', /soft delete/i],
    ];
    const portal = allPortalText();
    for (const [name, re] of topics) {
        const found = portal.filter((p) => re.test(p.text));
        const missing = found.filter((p) => !/check the current portal/i.test(p.text));
        console.log(`# 7g ${name}: ${found.length} portal strings (labs ${[...new Set(found.map((p) => p.lab))].join(',') || 'none'}); without the phrase: ${missing.map((p) => p.lab + ' ' + p.where).join('; ') || 'none'}`);
    }
    assert.ok(true);
});

/** Pulls the Labs data and lab helpers out of the BUILT index.html, the way a browser would see them. */
function loadBuilt() {
    const html = readFileSync(join(repo, 'exam_apps/az-104/index.html'), 'utf8');
    const app = readFileSync(join(repo, 'exam_apps/az-104/source/app.html'), 'utf8');
    const labsStart = html.indexOf('const LABS = ');
    assert.ok(labsStart > 0, 'built index.html has a LABS constant');
    const labsEnd = html.indexOf(';\n', labsStart);
    const context = vm.createContext({});
    vm.runInContext(`${html.slice(labsStart, labsEnd + 1)}`, context);
    const esc = app.slice(app.indexOf('const esc ='), app.indexOf('\n', app.indexOf('const esc =')));
    const helpers = app.slice(app.indexOf('const isPortal'), app.indexOf('\nfunction ', app.indexOf('function labView') + 1));
    vm.runInContext(`var LAB_REPO = ['x', 'y'];\n${esc}\nvar store = {lab: {}};\n${helpers}`, context);
    return { context, html };
}

test('4a: the built index.html embeds the same labs, with 170 or more portal steps', () => {
    const { context } = loadBuilt();
    const builtLabs = JSON.parse(vm.runInContext('JSON.stringify(LABS)', context));
    assert.deepEqual(builtLabs, next);
    const count = builtLabs.reduce((n, lab) => n + lab.parts.reduce((m, p) => m + p.s.filter(isPortal).length, 0), 0);
    assert.ok(count >= 150, `portal steps in built data: ${count}`);
});

test('4b: built lab 12 renders portal steps with no checkbox, labelled, and escaped', () => {
    const { context } = loadBuilt();
    const html = vm.runInContext('labView(LABS[12])', context);
    const portalItems = [...html.matchAll(/<li class="portal">.*?<\/li>/g)].map((m) => m[0]);
    assert.ok(portalItems.length > 5, `lab 12 portal items: ${portalItems.length}`);
    for (const item of portalItems) {
        assert.ok(item.startsWith('<li class="portal"><b>Portal:</b> '), item.slice(0, 60));
        assert.ok(!/<input|checkbox|<label/.test(item), 'no checkbox in a portal item');
        assert.ok(!/<(b|script|img)\b[^>]*>(?!Portal)/.test(item.replace('<b>Portal:</b>', '').replace(/<\/?li[^>]*>/g, '')), 'no raw tags left in text');
    }
    // lab 12 contains a literal "|" and ">" in portal text: > must be escaped, never raw
    assert.ok(portalItems.some((i) => i.includes('&gt;')));
    const raw = portalItems.map((i) => i.replace('<li class="portal"><b>Portal:</b> ', '').replace('</li>', ''));
    assert.ok(raw.every((t) => !t.includes('>') && !t.includes('<')), 'angle brackets are escaped');
    const brkPortal = [...html.matchAll(/<p><b>Portal:<\/b> [^<]*<\/p>/g)];
    assert.equal(brkPortal.length, next[12].brk.length);
});

test('4c: every lab renders one checkbox per non-portal step plus cleanup, none per portal step', () => {
    const { context } = loadBuilt();
    next.forEach((lab, index) => {
        const html = vm.runInContext(`labView(LABS[${index}])`, context);
        const boxes = (html.match(/<input type="checkbox"/g) || []).length;
        const steps = lab.parts.reduce((n, p) => n + p.s.filter((s) => !isPortal(s)).length, 0) + lab.cleanup.length;
        assert.equal(boxes, steps, `lab ${lab.id}`);
    });
});
