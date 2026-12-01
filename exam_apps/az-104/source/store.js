/* Restore validation for the progress store. Plain script: injected inline in the page and run in node:vm by the tests. */
const BACKUP_MAX_LENGTH = 512 * 1024;
const BACKUP_DATE = /^\d{4}-\d{2}-\d{2}$/;
const RUN_SCALARS = { mode: 'string', label: 'string', pickId: 'string', i: 'number', limit: 'number', left: 'number', started: 'number', saved: 'number', instant: 'boolean', checked: 'boolean', endless: 'boolean' };

function backupIsObject(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function backupInt(value, max) { return Number.isInteger(value) && value >= 0 && (max === undefined || value <= max); }
function backupText(value, max) { return typeof value === 'string' && value.length <= max; }
function backupDate(value) {
  if (typeof value !== 'string' || !BACKUP_DATE.test(value)) return false;
  const p = value.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
  return d.getUTCFullYear() === p[0] && d.getUTCMonth() === p[1] - 1 && d.getUTCDate() === p[2];
}

function cleanAttempt(a) {
  if (!backupIsObject(a) || !Number.isFinite(a.ts) || !backupText(a.mode, 80) || !backupText(a.label, 80)) return null;
  if (!backupInt(a.right) || !backupInt(a.total) || a.right > a.total || !backupIsObject(a.dom)) return null;
  const dom = {};
  for (const k of ['1', '2', '3', '4', '5']) {
    if (!(k in a.dom)) continue;
    const v = a.dom[k];
    if (!Array.isArray(v) || v.length !== 2 || !backupInt(v[0]) || !backupInt(v[1])) return null;
    dom[k] = [v[0], v[1]];
  }
  return { ts: a.ts, mode: a.mode, label: a.label, right: a.right, total: a.total, dom };
}

function cleanRunItem(x, known) {
  if (!backupIsObject(x) || !known.has(x.id)) return null;
  const strings = (v) => v === null || v === undefined || (Array.isArray(v) && v.length <= 60 && v.every((s) => backupText(s, 1000)));
  const opts = x.opts === null || x.opts === undefined ? null : x.opts;
  if (opts && !(Array.isArray(opts) && opts.length <= 20 && opts.every((o) => backupIsObject(o) && backupText(o.t, 1000) && typeof o.ok === 'boolean'))) return null;
  if (!strings(x.pool) || !strings(x.seq) || !(Array.isArray(x.picked) && x.picked.length <= 20 && x.picked.every((n) => backupInt(n)))) return null;
  return { id: x.id, type: x.type === 'order' ? 'order' : '', opts: opts && opts.map((o) => ({ t: o.t, ok: o.ok })), pool: x.pool || null, seq: x.seq ? x.seq.slice() : null, picked: x.picked.slice(), done: x.done === true, ok: x.ok === true };
}

/* A saved quiz in progress. Only kept when the caller trusts its source (the browser's own storage). */
function cleanRun(run, known) {
  if (!backupIsObject(run) || !Array.isArray(run.items) || run.items.length === 0 || run.items.length > 200) return null;
  const out = {};
  for (const k of Object.keys(RUN_SCALARS)) {
    if (run[k] === undefined) continue;
    if (typeof run[k] !== RUN_SCALARS[k] || (RUN_SCALARS[k] === 'number' && !Number.isFinite(run[k])) || (RUN_SCALARS[k] === 'string' && run[k].length > 200)) return null;
    out[k] = run[k];
  }
  out.items = run.items.map((x) => cleanRunItem(x, known));
  return out.items.includes(null) ? null : out;
}

/**
 * Validates restored progress text. Returns a fresh plain object holding only known, well-formed
 * fields, or null when anything is wrong. Unknown keys (including __proto__) are dropped.
 * options.keepRun keeps a valid saved quiz; backups from files or pasted text leave it out.
 */
function cleanBackup(text, knownQuestionIds, options) {
  if (typeof text !== 'string' || text.length > BACKUP_MAX_LENGTH) return null;
  let data;
  try { data = JSON.parse(text); } catch (e) { return null; }
  if (!backupIsObject(data)) return null;
  const known = new Set(knownQuestionIds), out = { attempts: [], q: {}, plan: {}, lab: {} };
  let found = false;
  const group = (name, pattern, keep) => {
    if (data[name] === undefined) return true;
    if (!backupIsObject(data[name])) return false;
    found = true;
    for (const k of Object.keys(data[name])) {
      if (!pattern(k)) continue;
      const v = keep(data[name][k]);
      if (v === undefined) return false;
      out[name][k] = v;
    }
    return true;
  };
  const question = (v) => (backupIsObject(v) && backupInt(v.seen) && backupInt(v.right, v.seen) && (v.last === true || v.last === false || v.last === null) ? { seen: v.seen, right: v.right, last: v.last } : undefined);
  if (!group('q', (k) => /^\d+$/.test(k) && known.has(Number(k)), question)) return null;
  if (!group('plan', (k) => /^\d+-\d+$/.test(k), (v) => !!v)) return null;
  if (!group('lab', (k) => /^[a-z0-9]+-\d+-\d+$/.test(k), (v) => (v === true ? true : undefined))) return null;
  if (data.attempts !== undefined) {
    if (!Array.isArray(data.attempts)) return null;
    out.attempts = data.attempts.slice(-60).map(cleanAttempt);
    if (out.attempts.includes(null)) return null;
    found = true;
  }
  for (const name of ['exam', 'planStart']) {
    if (data[name] === undefined) continue;
    if (!backupDate(data[name])) return null;
    out[name] = data[name]; found = true;
  }
  if (data.drillN !== undefined) { if (!backupInt(data.drillN, 100)) return null; out.drillN = data.drillN; found = true; }
  if (data.drillP !== undefined) { if (data.drillP !== 'rand' && data.drillP !== 'weak') return null; out.drillP = data.drillP; found = true; }
  if (options && options.keepRun && data.run !== undefined) { const run = cleanRun(data.run, known); if (run) out.run = run; }
  return found ? out : null;
}
