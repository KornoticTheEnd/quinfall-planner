const test = require('node:test'), assert = require('node:assert');
const E = require('../engine.js');
const stat = (id, o) => Object.assign({ id, name: id, unit: 'flat' }, o), pct = id => stat(id + '-percent', { unit: 'percent', helper: true });
const D = E.prepare({
  stats: { stats: [stat('ap'), pct('ap'), stat('hp'), pct('hp'), stat('critical-hit-chance', { unit: 'percent', cap: 20 }), stat('critical-damage-multiplier', { unit: 'percent' })],
    attributes: [{ id: 'str', name: 'STR', perPoint: { 'ap-percent': 0.25 } }], base: [{ level: 100, stats: { hp: null } }],
    weaponBaseCritMultiplier: { values: { bow: 128 } }, armorTypeBonuses: { values: { light: { 'ap-percent': 15, 'critical-damage-multiplier': 10 }, robe: { 'ap-percent': -20 } } }, enhancement: { bonusMultiplier: { 5: 1.5 } } },
  slots: [{ id: 'weapon', name: 'Weapon', accepts: ['weapon'] }, { id: 'off-hand', name: 'Shield', accepts: ['shield'], sockets: false }, { id: 'helmet', name: 'Helmet', accepts: ['helmet'] }, { id: 'boots', name: 'Boots', accepts: ['boots'] }, { id: 'ring-1', name: 'Ring 1', accepts: ['ring'] }, { id: 'ring-2', name: 'Ring 2', accepts: ['ring'] }],
  weapons: [{ id: 'bow', name: 'Bow' }, { id: 'sword-shield', name: 'Sword' }],
  items: [{ id: 'bow1', name: 'Bow', type: 'weapon', weapon: 'bow', grade: 200, stats: { ap: 400 }, perGrade: { ap: 1 } }, { id: 'shield', name: 'Shield', type: 'shield', weapon: 'sword-shield', grade: 200, stats: { hp: 50 }, perGrade: { hp: 1 } },
    { id: 'hood', name: 'Hood', type: 'helmet', armorType: 'robe', stats: { hp: 10 } }, { id: 'boots', name: 'Boots', type: 'boots', armorType: 'light', stats: { hp: 10 } }, { id: 'ring', name: 'Ring', type: 'ring', stats: { 'critical-hit-chance': 12 } }],
  sets: [{ id: 'x', name: 'X', bonuses: [{ pieces: 2, text: 'AP', stats: { 'ap-percent': 10 } }, { pieces: 3, text: 'proc', condition: 'on hit' }] }],
  stones: [{ id: 'st', name: 'AP stone', tier: 'T1', stats: { ap: 10 } }],
  skills: [1, 2].map(n => ({ id: 's' + n, name: 'S' + n, weapon: 'bow', subclass: 'A', slot: n, ranks: {} })).concat({ id: 'z1', name: 'Z', weapon: 'bow', subclass: 'B', slot: 1, ranks: {} })
});
const run = o => E.compute(D, E.cleanBuild(Object.assign(E.emptyBuild(), o))), val = (o, s) => run(o).totals[s].value;
const g = (item, o) => Object.assign({ item }, o);
test('bonuses add together, then armor type multiplies', () => {
  const b = { gear: { weapon: g('bow1', { set: 'x' }), helmet: g('hood', { set: 'x' }), boots: g('boots') }, attrs: { str: 100 } };
  assert.equal(val(b, 'ap'), 400 * (1 + 0.25 + 0.10) * 1.15); // heaviest piece is light
});
test('grade and + level', () => { assert.equal(val({ gear: { weapon: g('bow1', { grade: 300 }) } }, 'ap'), 500); assert.equal(val({ gear: { weapon: g('bow1', { grade: 300, plus: 5 }) } }, 'ap'), 1250); });
test('stones gain a third of the + bonus', () => assert.equal(val({ gear: { weapon: g('bow1', { plus: 5, stones: ['st'] }) } }, 'ap'), 1000 + 15));
test('weapon base crit damage and armor type add', () => assert.equal(val({ gear: { weapon: g('bow1'), boots: g('boots') } }, 'critical-damage-multiplier'), 138));
test('shield without sword is ignored', () => assert.equal(val({ gear: { weapon: g('bow1'), 'off-hand': g('shield') } }, 'hp'), 0));
test('caps keep the raw value', () => { const t = run({ gear: { 'ring-1': g('ring'), 'ring-2': g('ring') } }).totals['critical-hit-chance']; assert.deepEqual([t.value, t.raw], [20, 24]); });
test('unknown + level is reported and wrong slot ignored', () => { assert.ok(run({ gear: { weapon: g('bow1', { plus: 9 }) } }).warnings.some(w => w.includes('+9'))); assert.equal(val({ gear: { helmet: g('bow1') } }, 'ap'), 0); });
test('skill order and subclass lock', () => { const b = E.cleanBuild({ skills: { s2: { rank: 3 } } }); assert.equal(E.missingPrevious(D, b, D.skillsById.get('s2')).id, 's1'); assert.equal(E.otherSubclass(D, b, D.skillsById.get('z1')), 'A'); });
test('codes round trip, bad codes fail', () => { const b = E.cleanBuild({ name: 'Tööl 1', gear: { weapon: g('bow1', { plus: 5, grade: 290, set: 'x', stones: [null, 'st'] }) } }); assert.deepEqual(E.decode(E.encode(b)), b); assert.throws(() => E.decode('nope')); assert.throws(() => E.decode('QF1.abc')); });
test('ranks between 1 and 25 follow the gain per point', () => {
  const r = E.atRank({ ranks: {}, template: 'Take [[20|0.2]]% less', rank0: { cooldown: 90 }, scaling: { cooldownPerPoint: -1 } }, 11); assert.equal(r.tooltip, 'Take 22.2% less'); assert.equal(r.cooldown, 79);
});
test('shields hold stones and a set, Grade decides rarity', () => {
  const shield = D.itemsById.get('shield'); assert.ok(E.takes({ id: 'off-hand' }, shield)); assert.ok(!E.takes({ id: 'off-hand' }, { type: 'ammo' }));
  assert.equal(E.rarityOf({ perGrade: {}, reqLevel: 100, grade: 240 }, { grade: 288 }), 'legendary'); assert.equal(E.rarityOf({ perGrade: {}, reqLevel: 100, grade: 300 }, { grade: 287 }), 'rare');
});
test('weapon crit replaces the base, CON regeneration uses final HP', () => {
  const M = E.prepare({ stats: { stats: [stat('hp'), pct('hp'), stat('hp-regeneration'), stat('hp-regen-max', { helper: true, fromMax: 'hp', adds: 'hp-regeneration' }), stat('critical-damage-multiplier')], attributes: [{ id: 'con', name: 'CON', perPoint: { 'hp-percent': 0.15, 'hp-regen-max': 0.0025 } }],
    base: [{ level: 100, status: 'verified', stats: { hp: 1200, 'hp-regeneration': 10, 'critical-damage-multiplier': 105 } }], weaponBaseCritMultiplier: { values: { bow: 128 } } },
    slots: [{ id: 'weapon', name: 'Weapon' }], items: [{ id: 'b', name: 'B', type: 'weapon', weapon: 'bow', stats: {} }] });
  const t = o => E.compute(M, E.cleanBuild(o)).totals, a = t({ attrs: { con: 100 } });
  assert.equal(a.hp.value, 1380); assert.equal(a['hp-regeneration'].value, 13.45); assert.equal(a['critical-damage-multiplier'].value, 105);
  assert.equal(t({ gear: { weapon: { item: 'b' } } })['critical-damage-multiplier'].value, 128);
});
test('optimizer suggestions are valid and match the calculator', () => {
  global.window = { QUINFALL_DATA: {} };
  for (const k of ['meta', 'stats', 'slots', 'weapons', 'skills', 'items', 'sets', 'stones', 'consumables']) require(`../data/${k}.js`);
  const O = require('../optimize.js'), R = E.prepare(global.window.QUINFALL_DATA);
  for (const w of R.weapons) for (const goal of O.GOALS) for (const [grade, plus, tier] of [[240, 0, 't1'], [300, 7, 't3']]) {
    const o = { weapon: w.id, goal, grade, plus, tier }, r = O.optimize(E, R, o), c = E.compute(R, r.build), name = `${w.id} ${goal} +${plus}`;
    assert.ok(Math.abs(O.rate(E, R, r.build, o) / r.value - 1) < 1e-4, name);
    assert.equal(Object.values(r.build.attrs).reduce((n, x) => n + x, 0), 200, name); assert.ok(Object.values(r.build.attrs).every(x => x <= 100), name);
    for (const x of r.sets) assert.equal((c.sets.find(s => s.set.id === x.set.id) || {}).count, x.count, name);
    for (const g of Object.values(r.build.gear)) { const l = g.stones.filter(Boolean).map(E.stoneType); assert.equal(new Set(l).size, l.length, name + ' stone types'); assert.ok(l.length === 3 || !l.length, name); }
    assert.equal(c.armorType, r.armorType, name); assert.deepEqual(E.decode(E.encode(r.build)), r.build, name);
    const again = O.optimize(E, R, Object.assign({}, o, { keep: r.build })); assert.ok(again.value >= r.value * (1 - 1e-4), name + ' keep');
    for (const id of R.attributes.map(a => a.id)) for (const to of R.attributes.map(a => a.id)) if ((r.build.attrs[id] || 0) >= 10 && (r.build.attrs[to] || 0) <= 90) { const b = E.cleanBuild(r.build); b.attrs[id] -= 10; b.attrs[to] = (b.attrs[to] || 0) + 10; assert.ok(O.rate(E, R, b, o) <= r.value * 1.0006, `${name} ${id} to ${to}`); }
  }
});
test('an item holds one stone of each type', () => {
  const S = E.prepare({ stats: { stats: [stat('hp')] }, slots: [{ id: 'helmet', name: 'Helmet' }], items: [{ id: 'h', name: 'H', type: 'helmet', stats: {} }], stones: [1, 2].map(n => ({ id: 'power-hp-t' + n, name: 'HP', stats: { hp: 500 * n } })) });
  const b = E.cleanBuild({ gear: { helmet: { item: 'h', stones: ['power-hp-t1', 'power-hp-t2', 'power-hp-t1'] } } });
  assert.equal(E.compute(S, b).totals.hp.value, 500); assert.equal(E.dropRepeats(b), 2); assert.deepEqual(b.gear.helmet.stones, ['power-hp-t1', null, null]);
});
