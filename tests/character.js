/* Compares the planner with a real character: node tests/character.js <quinfall-data folder> */
const fs = require('fs'), path = require('path'), E = require('../engine.js'), dir = process.argv[2], data = {};
for (const k of ['meta', 'stats', 'slots', 'weapons', 'skills', 'items', 'sets', 'stones']) data[k] = JSON.parse(fs.readFileSync(path.join(dir, k + '.json')));
const c = JSON.parse(fs.readFileSync(path.join(dir, 'character-check.json'))), D = E.prepare(data), r = E.compute(D, E.cleanBuild({ gear: c.gear, attrs: c.attrs }));
for (const [k, v] of Object.entries(c.shown)) { const t = (r.totals[k] || { value: 0 }).value, d = Math.round((t - v) * 100) / 100; console.log((Math.abs(d) <= Math.max(1, Math.abs(v) * 0.002) ? 'ok   ' : 'DIFF ') + k, 'planner', t, 'game', v, 'difference', d); }
console.log(r.warnings);
