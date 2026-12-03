// Builds exam_apps/az-104/index.html from source/*.js, docs/study/az-104/labs.json and source/app.html.
// Usage: node exam_apps/az-104/source/build.mjs [--check] [--root <dir>]
//   --check  rebuild in memory and compare with the committed index.html (exit 1 if different)
//   --root   use <dir> instead of the repository root (the tests use this with fixture folders)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { htmlSelfCheck } from './scan.mjs';

const PLACEHOLDER = '/*__DATA__*/';
const LEARN = 'https://learn.microsoft.com/';
const DATA_FILES = ['store.js', 'h.js', 'd1.js', 'd2.js', 'd3.js', 'd4.js', 'd5.js'];
const SHIM = `<script>
if (typeof claude === 'undefined') {
  window.claude = { use: async function (name) {
    if (name !== 'downloads') return null;
    return { save: async function (o) {
      var blob = new Blob([o.data], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = o.filename;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
    } };
  } };
}
</script>`;

const lines = (text) => text.replace(/\r\n?/g, '\n');

/** Checks every question record. Returns problem messages; `counts` receives the per-domain totals. */
export function checkQuestions(questions, counts = {}) {
  const problems = [], seen = new Set();
  for (const q of questions) {
    const at = `question ${q.id}`;
    if (seen.has(q.id)) problems.push(`${at}: duplicate id`);
    seen.add(q.id);
    counts[q.d] = (counts[q.d] || 0) + 1;
    if (!(q.id > q.d * 1000 && q.id < q.d * 1000 + 1000)) problems.push(`${at}: id outside the range for domain D${q.d}`);
    if (typeof q.l !== 'string' || !q.l.startsWith(LEARN)) problems.push(`${at}: link must start with ${LEARN}`);
    if (q.type === 'order') continue;
    const longest = (list) => Math.max(...list.map((x) => String(x).length));
    if (longest(q.c) > longest(q.w)) problems.push(`${at}: LONG, a correct answer is the longest option`);
    if (q.c.length === 1 && q.w.length < 3) problems.push(`${at}: a single-answer question needs at least 3 wrong answers`);
  }
  return problems;
}

/** Checks the optional portal text: step objects with a portal key and brk items with a portal key. */
function checkPortal(lab, at, filled) {
  const problems = [];
  for (const part of Array.isArray(lab.parts) ? lab.parts : []) {
    for (const step of Array.isArray(part && part.s) ? part.s : []) {
      if (step && typeof step === 'object' && 'portal' in step && !filled(step.portal)) problems.push(`${at}: a portal step needs non-empty text`);
    }
  }
  for (const item of Array.isArray(lab.brk) ? lab.brk : []) {
    if (item && typeof item === 'object' && 'portal' in item && !filled(item.portal)) problems.push(`${at}: a brk portal needs non-empty text`);
  }
  return problems;
}

/** Checks the lab records read from labs.json. */
export function checkLabs(labs) {
  if (!Array.isArray(labs) || !labs.length) return ['labs.json must be a non-empty array'];
  const problems = [], filled = (v) => typeof v === 'string' && v.trim() !== '';
  labs.forEach((lab, index) => {
    const at = `lab #${index} (id ${lab && lab.id})`;
    if (!lab || !Number.isInteger(lab.id)) return problems.push(`${at}: id must be a number`);
    if (!filled(lab.cost)) problems.push(`${at}: cost is missing`);
    if (!Array.isArray(lab.brk) || !lab.brk.length || !lab.brk.every((b) => b && filled(b.sym) && filled(b.cause) && filled(b.fix))) problems.push(`${at}: brk needs at least one pair with sym, cause and fix`);
    problems.push(...checkPortal(lab, at, filled));
    if (!Array.isArray(lab.cleanup) || !lab.cleanup.length) problems.push(`${at}: cleanup is missing`);
    if (!Array.isArray(lab.parts)) problems.push(`${at}: parts must be an array`);
  });
  return problems;
}

function runData(scripts, problems) {
  const context = vm.createContext({});
  try {
    for (const [name, code] of scripts) vm.runInContext(code, context, { filename: name, timeout: 5000 });
    return vm.runInContext('Q', context);
  } catch (error) {
    const where = String(error.stack).split('\n').find((line) => /\.js:\d+/.test(line));
    problems.push(`data error: ${error.message}${where ? ` (${where.trim()})` : ''}`);
    return [];
  }
}

/** Wraps the app page in a full HTML document with the download shim, as md-102's assemble.sh does. */
export function standalone(page) {
  const title = (/<title>.*?<\/title>/s.exec(page) || ['<title>Practice Lab</title>'])[0];
  const head = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + title + '<style>:root{color-scheme:light}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>' + SHIM + '</head><body>';
  return head + page.replace(title, '') + '</body></html>';
}

/** Builds the page text. Returns { html, problems, counts }; html is null when problems were found. */
export function build(root) {
  const problems = [], source = join(root, 'exam_apps/az-104/source');
  const read = (path) => {
    if (existsSync(path)) return lines(readFileSync(path, 'utf8'));
    problems.push(`missing input file: ${path}`);
    return '';
  };
  const scripts = DATA_FILES.map((name) => [name, read(join(source, name))]);
  const labsText = read(join(root, 'docs/study/az-104/labs.json')), app = read(join(source, 'app.html'));
  if (problems.length) return { html: null, problems, counts: {} };
  let labs = [];
  try { labs = JSON.parse(labsText); } catch (error) { problems.push(`labs.json is not valid JSON: ${error.message}`); }
  const counts = {}, questions = runData(scripts, problems);
  problems.push(...checkQuestions(questions, counts), ...checkLabs(labs));
  const key = /const KEY = '([^']*)'/.exec(app);
  if (!key || key[1] !== 'az104.lab.v1') problems.push(`KEY in app.html must be az104.lab.v1 (found ${key ? key[1] : 'none'})`);
  if (app.split(PLACEHOLDER).length !== 2) problems.push(`app.html must contain ${PLACEHOLDER} exactly once`);
  const labsJson = JSON.stringify(labs).replace(/</g, '\\u003c');
  const data = scripts.map(([, code]) => code).join('\n') + `\nconst LABS = ${labsJson};\n`;
  if (/<\/script/i.test(data)) problems.push('data files must not contain </script');
  if (problems.length) return { html: null, problems, counts };
  const html = standalone(app.replace(PLACEHOLDER, () => data));
  problems.push(...htmlSelfCheck(html).map((message) => `HTML check: ${message}`));
  return { html: problems.length ? null : html, problems, counts };
}

function main(argv) {
  const rootIndex = argv.indexOf('--root');
  const root = rootIndex >= 0 ? resolve(argv[rootIndex + 1] ?? '') : resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
  const { html, problems, counts } = build(root);
  if (!html) {
    console.error(`Build failed:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
    return 1;
  }
  const target = join(root, 'exam_apps/az-104/index.html');
  if (argv.includes('--check')) {
    if (!existsSync(target) || lines(readFileSync(target, 'utf8')) !== html) {
      console.error('index.html is missing or out of date. Run: node exam_apps/az-104/source/build.mjs');
      return 1;
    }
    console.log('index.html is up to date.');
    return 0;
  }
  writeFileSync(target, html);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  console.log(`Wrote ${target}\nQuestions: ${total} (${[1, 2, 3, 4, 5].map((d) => `D${d} ${counts[d] || 0}`).join(', ')})\nLONG 0, nolink 0 (the build fails on either)`);
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
