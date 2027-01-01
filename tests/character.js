/* Compares the built planner data with a real character: node tests/character.js <quinfall-data folder> */
const fs = require('fs'), path = require('path'), E = require('../engine.js'), dir = process.argv[2];
global.window = { QUINFALL_DATA: {} };
for (const k of ['meta', 'stats', 'slots', 'weapons', 'skills', 'items', 'sets', 'stones']) require(`../data/${k}.js`);
const c = JSON.parse(fs.readFileSync(path.join(dir, 'character-check.json'))), D = E.prepare(window.QUINFALL_DATA);
const only = Object.fromEntries(Object.entries(c.gear).filter(([k]) => k === 'bag' || k.startsWith('card-')));
/* The +2% critical chance from Character Bonuses was off in the first case and on in the others. */
const cases = { points: [c.gear, c.attrs, 0, c.shown], 'no points': [c.gear, {}, 2, c.baseline.shown], 'no gear': [only, {}, 2, c.noGear.shown] };
let bad = 0;
for (const [name, [gear, attrs, crit, shown]] of Object.entries(cases)) {
  const r = E.compute(D, E.cleanBuild({ gear, attrs, extra: crit ? { 'critical-hit-chance': crit } : {} }));
  for (const [k, v] of Object.entries(shown)) { const t = (r.totals[k] || { value: 0 }).value, d = Math.round((t - v) * 100) / 100, ok = Math.abs(d) <= Math.max(1, Math.abs(v) * 0.002); if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'DIFF'} ${name}: ${k} planner ${t} game ${v} difference ${d}`); }
}
console.log(bad ? bad + ' differ' : 'all match');
process.exitCode = bad ? 1 : 0;
