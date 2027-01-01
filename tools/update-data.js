/* Turns the research JSON files into the data/*.js files the planner opens.
   node tools/update-data.js <folder with json files> */
const fs = require('fs'), path = require('path');
const src = process.argv[2], out = path.join(__dirname, '..', 'data');
const KINDS = { meta: {}, stats: { stats: [], attributes: [], base: [], formulas: [] }, slots: [], weapons: [], skills: [], items: [], sets: [], stones: [], consumables: [], guide: {}, workers: {}, early: {} };
const data = {}, problems = [];
for (const [k, empty] of Object.entries(KINDS)) {
  const f = path.join(src, k + '.json');
  data[k] = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : empty;
  if (Array.isArray(empty) !== Array.isArray(data[k])) { console.error(k + '.json has the wrong shape'); process.exit(1); }
}
/* Online research adds patch history, issues, conflicts and rules. Numbers read in game always win. */
const research = k => { const f = path.join(src, 'research', k + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; };
const reports = JSON.parse(fs.readFileSync(path.join(__dirname, 'player-reports.json'), 'utf8'));
/* Conflicts settled by later developer notes. */
for (const s of data.skills) if (reports.dropConflicts.includes(s.id)) { delete s.conflicts; s.status = 'verified'; }
for (const r of research('skills') || []) {
  const s = data.skills.find(x => x.id === r.id || (x.name === r.name && x.weapon === r.weapon));
  if (!s) { problems.push(`research skill not matched: ${r.id}`); continue; }
  if (r.history) s.history = r.history;
  if (r.note) s.notes = [...(s.notes || []), r.note];
  s.issues = [...(s.issues || []), ...(r.issues || [])];
  const patch = c => (/v[\d.]+\d/.exec(String(c.values[1] && c.values[1].source)) || [''])[0];
  const fresh = (r.conflicts || []).filter(c => !(s.conflicts || []).some(o => patch(o) === patch(c)));
  s.conflicts = [...(s.conflicts || []), ...fresh];
  if (s.conflicts.length) s.status = 'conflicting';
  const urls = new Set((s.sources || []).map(x => x.url).filter(Boolean));
  s.sources = [...(s.sources || []), ...(r.sources || []).filter(x => !urls.has(x.url))];
}
for (const s of data.skills) s.issues = [...(s.issues || []), ...(reports.skills[s.id] || [])];
for (const s of data.stats.stats || []) if (reports.stats[s.id]) s.report = reports.stats[s.id];
data.meta.notes = [...(data.meta.notes || []), ...reports.notes];
data.consumables.sort((a, b) => a.name.localeCompare(b.name));
/* Notes about our own bookkeeping are not problems a player needs to read. */
const keep = n => !/^(Fully reworked in|Not a conflict|Icon shown)|not (treated as|a) conflict|150% base x 1\.3|exactly 1\.3 times/.test(n);
for (const k of ['skills', 'sets', 'stones', 'items']) for (const x of data[k]) if (x.notes) x.notes = x.notes.filter(keep);
/* Short texts for tooltips and the Start Here page: research first, then our own additions. */
const short = JSON.parse(fs.readFileSync(path.join(__dirname, 'short-notes.json'), 'utf8')), beginner = research('beginner') || { problems: [], terms: [], firstSteps: [] };
const known = { skill: {}, set: {}, stat: {}, general: [] };
const note = (scope, id, kind, text, url, source, date) => (known[scope][id] = known[scope][id] || []).push({ kind, text, url, source, date });
/* Measured in game on 2027-01-01, so these older notes are settled. */
beginner.problems = beginner.problems.filter(p => !reports.dropNotes.includes(p.targetId || p.skillId));
for (const t of beginner.terms) if (short.termTexts[t.id]) { t.text = short.termTexts[t.id]; if (t.id === 'power-stone') continue; t.source = 'Measured in game, v1.6.0.1'; t.date = '2027-01-01'; delete t.unknown; delete t.url; }
for (const p of beginner.problems) p.scope === 'general' ? known.general.push({ id: p.targetId, kind: p.kind, text: p.line, url: p.url, source: p.source, date: p.date }) : note(p.scope, p.skillId || p.targetId, p.kind, p.line, p.url, p.source, p.date);
for (const [scope, list] of [['skill', short.skills], ['set', short.sets], ['stat', short.statProblems]]) for (const [id, l] of Object.entries(list)) for (const [kind, text] of l) note(scope, id, kind, text);
data.guide = { known, plain: Object.assign({}, Object.fromEntries(beginner.terms.map(t => [t.id, t.text])), short.plain), topics: beginner.terms, steps: [...beginner.firstSteps.slice(0, 2), ...short.steps, ...beginner.firstSteps.slice(2)], words: short.terms, planner: short.planner, subclasses: short.subclasses };
const rules = research('stats');
/* Rules measured in game replace the patch note summary with the same id. */
if (rules) { const measured = new Set((data.stats.formulas || []).map(f => f.id)); data.stats.formulas = [...(data.stats.formulas || []), ...(rules.formulas || []).filter(f => !/^OBSOLETE/.test(f.text) && !measured.has(f.id))]; }
for (const f of data.stats.formulas) if (f.note) f.note = f.note.replace(', and the in-game thread reproduced a real character with them', ', and they reproduce a real character').replace('My reading', 'Our reading');
/* Off-hand and card slots take no Talisman or Power Stones. */
for (const s of data.slots) if (s.sockets === undefined && /^card-/.test(s.id)) s.sockets = false;
for (const b of data.stats.base) b.label = 'Character base, level ' + b.level;
/* The tooltip rounds this stone to 1%. The character totals only fit about 0.95%. */
const crit1 = data.stones.find(x => x.id === 'power-critical-chance-t1');
crit1.exact = { 'critical-hit-chance': 0.95 }; crit1.notes = [...(crit1.notes || []), 'The tooltip shows 1%, but the measured character totals only fit about 0.95%, so the planner counts 0.95% (measured 2027-01-01).'];
/* Attribute regeneration: a share of the final maximum HP or MP. */
for (const [k, name] of [['hp', 'HP'], ['mp', 'MP']]) data.stats.stats.push({ id: `${k}-regeneration-from-max-${k}-percent`, name: `${name} Regeneration from maximum ${name}`, unit: 'percent', helper: true, fromMax: k, adds: k + '-regeneration' });
for (const w of data.weapons) if (!w.icon && fs.existsSync(path.join(src, 'icons', `weapon-${w.id}.png`))) w.icon = `icons/weapon-${w.id}.png`;
const statIds = new Set([...data.stats.stats || [], ...data.stats.attributes || []].map(s => s.id));
const ids = k => new Set(data[k].map(x => x.id)), setIds = ids('sets'), weaponIds = ids('weapons');
const types = new Set(data.slots.flatMap(s => s.accepts || [s.id]));
const checkStats = (o, where) => { for (const [k, v] of Object.entries(o || {})) { if (!statIds.has(k)) problems.push(`${where}: unknown stat "${k}"`); if (v !== null && typeof v !== 'number') problems.push(`${where}: ${k} is not a number`); } };
for (const k of ['slots', 'weapons', 'skills', 'items', 'sets', 'stones', 'consumables']) { const seen = new Set(); for (const x of data[k]) { if (!x.id || !x.name) problems.push(`${k}: record without id or name`); if (seen.has(x.id)) problems.push(`${k}: duplicate id ${x.id}`); seen.add(x.id); } }
for (const a of data.stats.attributes || []) checkStats(a.perPoint, a.id);
for (const b of data.stats.base || []) checkStats(b.stats, 'base level ' + b.level);
for (const i of data.items) { checkStats(i.stats, i.id); for (const [p, s] of Object.entries(i.enhance || {})) checkStats(s, `${i.id} +${p}`); if (i.set && !setIds.has(i.set)) problems.push(`${i.id}: unknown set ${i.set}`); if (i.weapon && i.weapon !== 'truncheon' && !weaponIds.has(i.weapon)) problems.push(`${i.id}: unknown weapon ${i.weapon}`); if (!types.has(i.type)) problems.push(`${i.id}: no slot accepts type ${i.type}`); }
for (const s of data.sets) for (const b of s.bonuses || []) { checkStats(b.stats, `${s.id} ${b.pieces}pc`); for (const r of Object.values(b.byItemLevel || {})) checkStats(r, `${s.id} ${b.pieces}pc`); }
for (const s of data.skills) { for (const r of Object.values(s.ranks || {})) checkStats(r && r.stats, s.id); if (s.weapon && !weaponIds.has(s.weapon)) problems.push(`${s.id}: unknown weapon ${s.weapon}`); }
for (const [scope, k] of [['skill', 'skills'], ['set', 'sets'], ['stat', 'stats']]) for (const id of Object.keys(known[scope])) if (!(k === 'stats' ? data.stats.stats : data[k]).some(x => x.id === id)) problems.push(`guide: unknown ${scope} ${id}`);
/* Every patch note and player report carries its own date, taken from the source list, the link or the text. */
const urlDate = {}, patchDate = {}, iso = t => (/\d{4}-\d\d-\d\d/.exec(t || '') || [])[0];
JSON.stringify([data.skills, data.sets, data.stats, beginner], (k, v) => { if (v && v.url && v.date) { urlDate[v.url] = v.date; const m = /^Patch (v[\d.]+\d)$/.exec(v.label || v.source || ''); if (m) patchDate[m[1]] = v.date; } return v; });
for (const x of [...data.skills, ...data.sets]) {
  for (const i of x.issues || []) { i.date = i.date || iso(i.source) || urlDate[i.source] || iso(i.text) || (/April 2026/.test(i.text) ? '2026-04' : undefined); if (!i.date && i.kind !== 'analysis') problems.push(`${x.id}: issue without a date`); }
  for (const c of x.conflicts || []) for (const v of c.values || []) { const m = /^Patch (v[\d.]+\d)$/.exec(v.source); if (m && patchDate[m[1]]) v.source += ` (${patchDate[m[1]]})`; }
}
/* Sources keep "player" but not who it was. */
const clean = v => v.replace(/(Steam forum), \w+$/, '$1, player').replace(/(Discord), (?:player )?(?!update|several|player|developer)[A-Za-z]\w*(, \d{4}|$)/, '$1, player$2').replace(/developer \w+ in #\S+/, 'developer');
/* Shield Bash's "+10% Physical Damage" is a buff, not a second hit. */
for (const r of Object.values(data.skills.find(s => s.id === 'sword-shield-shield-bash').ranks)) if (r.values) r.values.hits = r.values.hits.slice(0, 1);
/* Early Gains: damage against one monster per second of cooldown, weighted by how much attack the weapon gives at the same Grade. */
const early = JSON.parse(fs.readFileSync(path.join(__dirname, 'early-gains.json'), 'utf8')), weaponAp = {};
for (const i of data.items) if (i.type === 'weapon' && i.perGrade) weaponAp[i.weapon] = Math.max(weaponAp[i.weapon] || 0, i.perGrade['physical-ap'] || i.perGrade['magic-ap'] || 0);
for (const k of ['adjust']) for (const id of Object.keys(early[k])) if (!data.skills.some(s => s.id === id)) problems.push('early gains: unknown skill ' + id);
for (const id of [...early.skip, ...early.heal.map(x => x[0])]) if (!data.skills.some(s => s.id === id)) problems.push('early gains: unknown skill ' + id);
const cast = (s, r) => { const a = early.adjust[s.id] || {}, hits = r.values.hits.map(parseFloat), base = a.flat || (a.first ? hits[0] : hits.reduce((n, x) => n + x, 0)); return (base * (a.times || 1) + (a.extra || 0)) * (a.pve || 1); };
early.rows = data.skills.filter(s => s.ranks[1] && s.ranks[25] && (s.category === 'active' || (early.adjust[s.id] || {}).ranked) && !early.skip.includes(s.id) && ((s.ranks[1].values || {}).hits || []).length && s.ranks[1].cooldown).map(s => {
  const a = early.adjust[s.id] || {}, one = s.ranks[1], top = s.ranks[25], w = weaponAp[s.weapon], d1 = cast(s, one), d25 = cast(s, top);
  return { id: s.id, d1, d25, c1: one.cooldown, c25: top.cooldown, p1: d1 / one.cooldown * w, p25: d25 / top.cooldown * w, before: (s.slot || 1) - 1, note: a.note, pve: a.pve };
});
const best = Math.max(...early.rows.map(r => r.p25));
for (const r of early.rows) for (const k of ['p1', 'p25']) r[k] = Math.round(r[k] / best * 1000) / 10;
early.weaponAp = weaponAp;
data.early = early;
data.workers = { text: fs.readFileSync(path.join(__dirname, 'workers-guide.md'), 'utf8') };
fs.mkdirSync(out, { recursive: true });
for (const k of Object.keys(KINDS)) fs.writeFileSync(path.join(out, k + '.js'), `window.QUINFALL_DATA.${k} = ${JSON.stringify(data[k], (key, v) => typeof v === 'string' ? clean(v) : v, 1)};\n`);
console.log(Object.keys(KINDS).map(k => `${k}: ${Array.isArray(data[k]) ? data[k].length : 'ok'}`).join(', '));
if (problems.length) console.log(`${problems.length} problems:\n` + problems.slice(0, 60).join('\n'));
