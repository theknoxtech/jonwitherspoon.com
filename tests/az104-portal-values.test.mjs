import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Value cross-check for the portal steps in docs/study/az-104/labs.json.
 *
 * For every portal step, this pulls out the concrete values (resource names, address prefixes and IPs,
 * ports, VM sizes, times, thresholds, priorities, minutes, regions) and looks for each one in
 *   1. the run of cmd steps just before it (portal steps in between are skipped), and
 *   2. the rest of the same lab's text (prose, cmd, break-it, clean-up, exam notes; never portal text).
 * A value found in neither is a mismatch. A mismatch is either fixed in the portal text or listed
 * in DELIBERATE with the reason.
 */

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const labs = JSON.parse(readFileSync(join(repo, 'docs/study/az-104/labs.json'), 'utf8'));
const isPortal = (s) => s !== null && typeof s === 'object' && 'portal' in s;

const NAME = /\b(?:(?:rg|snet|asg|vm|vnet|rt|link|lab|aci|to|web)-[a-z0-9-]*[a-z0-9]|(?:vnet|nsg|ss|lb)\d+)\b/g;
const ADDRESS = /\b\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?/g;
const PREFIX_SIZE = /subnet size (\/\d{1,2})\b/g;
const PORT = /\bports?\s+(\d{2,5}(?![\d:]|\.\d)(?:(?:,| or| and)\s+\d{2,5}(?![\d:]|\.\d))*)/gi;
const SIZE = /\bStandard_\w+/g;
const TIME = /\b(\d{1,2}):(\d{2})\b/g;
const THRESHOLD = /(?:threshold(?: value)?|Percentage CPU)\s*[<>]?\s*(\d+)\b|[<>]=?\s*(\d+)\b/gi;
const PRIORITY = /\bpriority\s+(\d+)\b/gi;
const MINUTES = /\b(\d+)\s+minutes?\b/gi;
const REGION = /\b(?:East US 2|West US 2|West US|eastus2|westus2|westus)\b/g;

/** Every concrete value in a portal string, as { kind, value, found(poolText) }. */
export function extractValues(text) {
    const values = [];
    const add = (kind, value, test) => values.push({ kind, value, test });
    const inPool = (value) => (pool) => pool.includes(value);
    for (const m of text.matchAll(NAME)) add('name', m[0], inPool(m[0]));
    for (const m of text.matchAll(ADDRESS)) add('address', m[0], inPool(m[0]));
    for (const m of text.matchAll(PREFIX_SIZE)) add('prefix size', m[1], inPool(m[1]));
    for (const m of text.matchAll(SIZE)) add('vm size', m[0], inPool(m[0]));
    for (const m of text.matchAll(PORT)) {
        for (const port of m[1].match(/\d+/g)) add('port', port, (pool) => new RegExp(`\\b${port}\\b`).test(pool));
    }
    for (const m of text.matchAll(TIME)) {
        const [, hours, minutes] = m;
        add('time', m[0], (pool) => pool.includes(m[0]) || pool.includes(`${hours.padStart(2, '0')}${minutes}`));
    }
    for (const m of text.matchAll(THRESHOLD)) {
        const number = m[1] ?? m[2];
        add('threshold', number, (pool) => new RegExp(`\\b${number}\\b`).test(pool));
    }
    for (const m of text.matchAll(PRIORITY)) add('priority', m[1], (pool) => new RegExp(`priority[ =]+${m[1]}\\b`, 'i').test(pool));
    for (const m of text.matchAll(MINUTES)) {
        add('minutes', `${m[1]} minutes`, (pool) => new RegExp(`\\b${m[1]}\\s?(?:m|min|minutes?)\\b`).test(pool));
    }
    for (const m of text.matchAll(REGION)) {
        const squash = (s) => s.toLowerCase().replace(/\s/g, '');
        add('region', m[0], (pool) => squash(pool).includes(squash(m[0])));
    }
    return values;
}

/** All text of a lab except portal strings, one string. */
function labText(lab) {
    const parts = [];
    const walk = (node) => {
        if (typeof node === 'string') parts.push(node);
        else if (Array.isArray(node)) node.forEach(walk);
        else if (node && typeof node === 'object') for (const [key, value] of Object.entries(node)) if (key !== 'portal') walk(value);
    };
    walk(lab);
    return parts.join('\n');
}

/** The cmd steps just before index `at` in a step list; portal steps in between are skipped. */
function precedingCommands(steps, at) {
    let i = at - 1;
    while (i >= 0 && isPortal(steps[i])) i--;
    const run = [];
    while (i >= 0 && steps[i] && steps[i].cmd !== undefined) run.unshift(steps[i--].cmd);
    return run.join('\n');
}

/** Values in any portal string of the given labs that appear neither in the neighbouring commands nor in the lab text. */
export function findMismatches(allLabs) {
    const found = [];
    for (const lab of allLabs) {
        const wholeLab = labText(lab);
        const check = (where, text, neighbours) => {
            for (const { kind, value, test: seen } of extractValues(text)) {
                if (!seen(neighbours) && !seen(wholeLab)) found.push({ lab: lab.id, where, kind, value });
            }
        };
        lab.parts.forEach((part, pi) => part.s.forEach((step, si) => {
            if (isPortal(step)) check(`parts[${pi}].s[${si}]`, step.portal, precedingCommands(part.s, si));
        }));
        (lab.brk || []).forEach((item, bi) => {
            if (typeof item.portal === 'string') check(`brk[${bi}]`, item.portal, [item.sym, item.cause, item.fix].join('\n'));
        });
    }
    return found;
}

/**
 * Differences that are deliberate: the portal and the CLI genuinely do different things, and the portal text
 * says so. Each is checked to still be in the text, so a stale entry fails the test.
 * Values that are not found anywhere (a value only the portal needs) go in ALLOWED_VALUES with the reason.
 */
const DELIBERATE = [
    { lab: 10, mustSay: /CLI shows VirtualNetworkPeering; the portal Next hop shows VirtualNetwork with route table ID System Route/,
      reason: 'next hop before the route: CLI VirtualNetworkPeering, portal VirtualNetwork / System Route (Recon L10e)' },
    { lab: 11, mustSay: /associates it with the subnet|covers both NICs through the subnet/,
      reason: 'nsg11 is attached to each NIC by the CLI but associated with snet-web by the portal route (Recon: NIC NSG option unconfirmed)' },
    { lab: 12, mustSay: /the lab wants a check every 1 minute, but Learn names only 5 minutes/,
      reason: 'metric alert: CLI evaluates every 1 minute, Recon names only a 5 minute check (L12e)' },
];

/** Values that are in a portal string only, with the reason. Matching is on lab, kind and value. */
const ALLOWED_VALUES = [
    { lab: 8, kind: 'name', value: 'aci-helloworld', reason: 'Learn quickstart image named in Recon L8; the lab CLI step is only "az container create -h"' },
    { lab: 10, kind: 'address', value: '169.254.169.254', reason: 'Azure metadata address, the Connection troubleshoot prerequisite in Recon L10f' },
    { lab: 10, kind: 'address', value: '168.63.129.16', reason: 'Azure platform address, the Connection troubleshoot prerequisite in Recon L10f' },
    { lab: 11, kind: 'minutes', value: '10 minutes', reason: 'Data Path Availability delay stated in Recon L11 (a Learn fact, not a lab value)' },
    { lab: 12, kind: 'minutes', value: '15 minutes', reason: 'Metrics availability delay "10 to 15 minutes" in Recon L12e (a Learn fact, not a lab value)' },
];

const key = (m) => `${m.lab}|${m.kind}|${m.value}`;
const allowed = new Set(ALLOWED_VALUES.map(key));

test('every deliberate difference is still stated in the portal text of its lab', () => {
    for (const entry of DELIBERATE) {
        const lab = labs.find((candidate) => candidate.id === entry.lab);
        const portalText = JSON.stringify(lab, (k, v) => v).match(/"portal":"[^"]*(?:\\"[^"]*)*"/g).join('\n');
        assert.match(portalText, entry.mustSay, `lab ${entry.lab}: ${entry.reason}`);
    }
});

test('every value in a portal step appears in the neighbouring commands or the lab text', () => {
    const left = findMismatches(labs).filter((m) => !allowed.has(key(m)));
    assert.deepEqual(left, []);
});

test('every allowed value is still needed (no stale entries)', () => {
    const present = new Set(findMismatches(labs).map(key));
    for (const entry of ALLOWED_VALUES) assert.ok(present.has(key(entry)), `stale: ${key(entry)} (${entry.reason})`);
});

test('the checker catches a wrong prefix, name, port, size, time, threshold, priority and region', () => {
    const lab = {
        id: 99,
        parts: [{ t: 'x', s: [
            { cmd: 'az network vnet create -g rg-az104-lab99 -n vnet99 --address-prefixes 10.99.0.0/16 --subnet-prefixes 10.99.1.0/24' },
            { portal: 'Portal: vnet99 in rg-az104-lab99 with 10.99.0.0/16 and 10.99.1.0, subnet size /24, Standard_B2s, port 80, 18:00, Threshold value 90, Priority 200, East US 2.' },
        ] }],
        brk: [],
    };
    const wrong = (text) => findMismatches([{ ...lab, parts: [{ t: 'x', s: [lab.parts[0].s[0], { portal: text }] }] }]).map((m) => m.value);
    assert.deepEqual(wrong('10.98.0.0/16'), ['10.98.0.0/16']);
    assert.deepEqual(wrong('Create vnet98'), ['vnet98']);
    assert.deepEqual(wrong('Create rg-az104-lab98'), ['rg-az104-lab98']);
    assert.deepEqual(wrong('allow port 3389'), ['3389']);
    assert.deepEqual(wrong('Size Standard_D4s_v5'), ['Standard_D4s_v5']);
    assert.deepEqual(wrong('Set the time to 07:30'), ['07:30']);
    assert.deepEqual(wrong('Threshold value 95'), ['95']);
    assert.deepEqual(wrong('Priority 310'), ['310']);
    assert.deepEqual(wrong('Region West US 2'), ['West US 2']);
    const everything = findMismatches([lab]).map((m) => m.value).sort();
    assert.deepEqual(everything, ['18:00', '200', '80', '90', 'East US 2', 'Standard_B2s']);
});
