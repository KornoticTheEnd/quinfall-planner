/* Quinfall build optimizer. Searches attributes, sets, Power Stones, cards and armor for one goal. No page code here. */
(function (root) {
  'use strict';
  const KEYS = ['physical-ap', 'magic-ap', 'physical-dp', 'magic-dp', 'hp', 'mp', 'critical-hit-chance', 'critical-damage-multiplier', 'healing-multiplier', 'hp-regeneration', 'mp-regeneration', 'extra-damage-to-mob', 'extra-defence-to-mob'];
  const N = KEYS.length, SIZE = 2 * N + 2, AT = {};
  KEYS.forEach((k, i) => { AT[k] = i; AT[k + '-percent'] = N + i; });
  AT['hp-regeneration-from-max-hp-percent'] = 2 * N; AT['mp-regeneration-from-max-mp-percent'] = 2 * N + 1;
  const MAX_ATTR = 100, POINTS = 200;
  /* War Hammer shields itself from maximum HP. Spear has no healing skill. All others except Life Staff heal by a share of their damage. */
  const SHIELDS = ['war-hammer'], NO_HEAL = ['spear'];
  const GOALS = ['damage', 'balanced', 'tank', 'healing'];
  const healKind = w => w === 'life-staff' ? 'mana' : SHIELDS.includes(w) ? 'shield' : NO_HEAL.includes(w) ? 'regen' : 'steal';

  const vec = (stats, times) => { const v = new Float64Array(SIZE); for (const [k, x] of Object.entries(stats || {})) if (k in AT && typeof x === 'number') v[AT[k]] += x * (times || 1); return v; };
  const sum = list => { const v = new Float64Array(SIZE); for (const a of list) for (let i = 0; i < SIZE; i++) v[i] += a[i]; return v; };

  /* Same rule as the calculator: flat x (1 + percent) x (1 + armor type). */
  function totals(v, armor, out) {
    for (let i = 0; i < N; i++) out[i] = v[i] * (1 + v[N + i] / 100) * (1 + armor[N + i] / 100);
    out[AT['hp-regeneration']] += v[2 * N] / 100 * out[AT.hp]; out[AT['mp-regeneration']] += v[2 * N + 1] / 100 * out[AT.mp];
    return out;
  }
  /* What each goal counts. defense = how much 1% more DP is worth next to 1% more HP. */
  function goalValue(goal, weapon, magic, defense) {
    const t = k => AT[k], AP = t(magic ? 'magic-ap' : 'physical-ap'), CH = t('critical-hit-chance'), CM = t('critical-damage-multiplier'), MOB = t('extra-damage-to-mob'), HP = t('hp'), PD = t('physical-dp'), MD = t('magic-dp'), DM = t('extra-defence-to-mob'), MP = t('mp'), HM = t('healing-multiplier'), RG = t('hp-regeneration');
    const damage = o => o[AP] * (1 + Math.min(100, o[CH]) / 100 * (o[CM] / 100 - 1)) * (1 + o[MOB] / 100);
    const tough = o => o[HP] * Math.pow(Math.max(1, o[PD]) * Math.max(1, o[MD]), defense / 2) / (1 - Math.min(90, o[DM]) / 100);
    const kind = healKind(weapon);
    const main = goal === 'damage' ? damage : goal === 'tank' ? tough : goal === 'balanced' ? o => Math.sqrt(damage(o) * tough(o))
      : kind === 'mana' ? o => o[MP] * o[HM] / 100 : kind === 'shield' ? o => o[HP] : kind === 'regen' ? o => o[RG] : damage;
    /* Whatever the goal does not need goes to the rest: a 1% gain in the goal beats a 50% gain here. */
    const rest = o => Math.pow(damage(o) * tough(o), 0.01) * Math.pow(Math.max(1, o[RG]) * Math.max(1, o[t('mp-regeneration')]), 0.002);
    return { main, full: o => main(o) * rest(o) };
  }

  function attributeChoices(D, step) {
    const out = [], ids = D.attributes.map(a => a.id), pts = new Array(ids.length).fill(0);
    const per = D.attributes.map(a => vec(a.perPoint));
    (function go(i, left) {
      if (i === ids.length - 1) { if (left > MAX_ATTR) return; pts[i] = left; const v = new Float64Array(SIZE); per.forEach((p, n) => { if (pts[n]) for (let k = 0; k < SIZE; k++) v[k] += p[k] * pts[n]; }); out.push({ v, pick: [...pts] }); return; }
      for (let n = 0; n <= Math.min(MAX_ATTR, left); n += step) { pts[i] = n; go(i + 1, left - n); }
    })(0, POINTS);
    return { ids, out };
  }
  const bonus = (set, count) => sum((set.bonuses || []).filter(b => b.pieces <= count && !b.condition).map(b => vec(b.stats)));
  /* Two, three or four pieces of a set do something, so only those counts are tried. */
  function setChoices(sets, pieces, counts) {
    const out = [], vs = sets.map(s => counts.map(c => bonus(s, c)));
    (function go(i, left, v, pick) {
      if (i === sets.length || left < counts[counts.length - 1]) { out.push({ v, pick }); return; }
      go(i + 1, left, v, pick);
      counts.forEach((c, n) => { if (c <= left) { const w = new Float64Array(v), b = vs[i][n]; for (let k = 0; k < SIZE; k++) w[k] += b[k]; go(i + 1, left - c, w, [...pick, [i, c]]); } });
    })(0, pieces, new Float64Array(SIZE), []);
    return out;
  }
  /* The long lists are the same for every goal, so they are made once. */
  const cache = new Map();
  const once = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
  const ARMOR = ['helmet', 'armor', 'gauntlet', 'boots'], TYPES = ['robe', 'light', 'heavy'];

  /* o: { weapon, goal, grade, plus, tier, keep: build or null, defense } */
  function optimize(E, D, o) {
    const weapon = o.weapon, magic = (D.weaponsById.get(weapon) || {}).scaling === 'magic', defense = o.defense === undefined ? 0.5 : o.defense, keep = o.keep || null;
    const value = goalValue(o.goal, weapon, magic, defense), heal = healKind(weapon), buf = new Float64Array(N);
    /* ---- gear ---- */
    const make = item => ({ item: item.id, plus: item.type === 'bag' ? 0 : o.plus, grade: item.perGrade ? o.grade : null, set: null, stones: [null, null, null] });
    const gear = {}, options = {}, kept = [];
    for (const slot of D.slots) {
      if (/^card-/.test(slot.id)) continue;
      const g = keep && keep.gear[slot.id], own = g && D.itemsById.get(g.item);
      if (own && E.fits(D, slot, own) && !E.wrongOffhand(D, keep, slot, own)) { gear[slot.id] = Object.assign({}, g, { stones: [null, null, null], set: null }); kept.push(slot.id); continue; }
      if (keep) continue;
      const list = D.items.filter(i => E.fits(D, slot, i) && i.type !== 'ammo' && (!i.weapon || i.weapon === weapon));
      if (!list.length) continue;
      if (ARMOR.includes(slot.id)) options[slot.id] = Object.fromEntries(TYPES.map(t => [t, list.find(i => i.armorType === t)]).filter(x => x[1]));
      else gear[slot.id] = make(list[0]);
    }
    const stats = g => vec(E.itemStats(D, D.itemsById.get(g.item), g).stats);
    const baseStats = Object.assign({}, ((D.base || []).filter(b => b.level <= 100).sort((a, b) => b.level - a.level)[0] || {}).stats);
    if (typeof D.crit.values[weapon] === 'number') baseStats['critical-damage-multiplier'] = D.crit.values[weapon];
    const fixed = [vec(baseStats), ...Object.values(gear).map(stats)];
    if (keep) { fixed.push(vec(keep.extra)); for (const id of Object.keys(keep.food || {})) { const f = D.consumablesById.get(id); if (f) fixed.push(vec(f.stats)); } }
    const sockets = D.slots.filter(s => gear[s.id] ? E.takes(s, D.itemsById.get(gear[s.id].item)) : options[s.id]).map(s => s.id);
    const weight = id => { const p = gear[id] ? gear[id].plus : o.plus; return 1 + (p ? (D.plus[p] || 0) / 3 : 0); };
    /* ---- choices ---- */
    /* A piece holds three stones of different types, so the choices are all mixes of three. */
    const stones = [magic ? 'magic-ap' : 'physical-ap', 'critical-chance', 'hp', 'physical-dp', 'magic-dp', 'mp', 'hp-regeneration', 'mp-regeneration'].map(k => D.stonesById.get(`power-${k}-${o.tier || 't1'}`)).filter(s => s && Object.keys(s.stats || {}).length);
    const one = stones.map(s => vec(Object.assign({}, s.stats, s.exact))), mixes = [], scaled = (v, m) => v.map(x => x * m), weights = sockets.map(weight), full = weights.reduce((n, w) => n + w, 0);
    for (let a = 0; a < stones.length; a++) for (let b = a + 1; b < stones.length; b++) for (let c = b + 1; c < stones.length; c++) mixes.push({ v: sum([one[a], one[b], one[c]]), kinds: [a, b, c] });
    const best = new Map();
    for (const i of D.items.filter(x => x.type === 'power-card')) { const f = Object.keys(i.stats)[0], v = i.stats[f]; if (!best.has(f) || best.get(f).stats[f] < v) best.set(f, i); }
    const cards = [...best.values()], pairs = [];
    for (let a = 0; a < cards.length; a++) for (let b = a + 1; b < cards.length; b++) pairs.push({ v: sum([vec(cards[a].stats), vec(cards[b].stats)]), pick: [cards[a], cards[b]] });
    const attrs = once('a20', () => attributeChoices(D, 20)), attrsFine = () => once('a10', () => attributeChoices(D, 10)).out;
    const setsFine = () => once('f' + sockets.length, () => setChoices(D.sets, sockets.length, [4, 3, 2]));
    const setList = o.goal === 'healing' && heal === 'regen' ? setsFine() : once('s' + sockets.length, () => setChoices(D.sets, sockets.length, [4, 3])), stoneList = mixes.map(m => ({ v: scaled(m.v, full), pick: sockets.map(() => m) }));
    /* ---- search: improve one part at a time until nothing changes, for each armor type. Coarse steps first, then fine steps for the best one ---- */
    const keptType = ['heavy', 'light', 'robe'].find(t => ARMOR.some(s => gear[s] && (D.itemsById.get(gear[s].item) || {}).armorType === t));
    const types = keep ? [keptType || null] : TYPES, results = [];
    const tmp = new Float64Array(SIZE);
    for (const type of types) {
      const armorVec = vec(Object.fromEntries(Object.entries((type && D.armor.values[type]) || {}).filter(([k]) => /-percent$/.test(k))));
      const armorAdd = vec(Object.fromEntries(Object.entries((type && D.armor.values[type]) || {}).filter(([k]) => !/-percent$/.test(k))));
      const allowed = TYPES.slice(0, TYPES.indexOf(type) + 1), outfits = [];
      if (Object.keys(options).length) (function go(i, pick) { if (i === ARMOR.length) { if (pick.includes(type)) outfits.push({ pick, v: sum(pick.map((t, n) => stats(make(options[ARMOR[n]][t])))) }); return; } for (const t of allowed) if (options[ARMOR[i]][t]) go(i + 1, [...pick, t]); })(0, []);
      else outfits.push({ pick: null, v: new Float64Array(SIZE) });
      const parts = { attrs: attrs.out, sets: setList, stones: stoneList, cards: pairs, outfit: outfits }, names = Object.keys(parts), base = sum([...fixed, armorAdd]);
      const climb = (cur, lists, order) => {
        for (let round = 0, moved = true; moved && round < 12; round++) {
          moved = false;
          for (const n of order) {
            const other = sum([base, ...names.filter(x => x !== n).map(x => cur[x].v)]);
            let top = value.full(totals(sum([other, cur[n].v]), armorVec, buf));
            for (const c of lists[n]) { const cv = c.v; for (let k = 0; k < SIZE; k++) tmp[k] = other[k] + cv[k]; const x = value.full(totals(tmp, armorVec, buf)); if (x > top * (1 + 1e-9)) { top = x; cur[n] = c; moved = true; } }
            /* Single pieces differ from the rest only where the goal itself gains, so the advice stays simple. */
            if (n === 'stones') sockets.forEach((id, i) => {
              const now = sum([other, cur.stones.v]), without = sum([now, scaled(cur.stones.pick[i].v, -weights[i])]); let pick = null, high = value.main(totals(now, armorVec, buf)) * (1 + 1e-5);
              for (const m of mixes) { for (let k = 0; k < SIZE; k++) tmp[k] = without[k] + m.v[k] * weights[i]; const x = value.main(totals(tmp, armorVec, buf)); if (x > high) { high = x; pick = m; } }
              if (pick) { const l = [...cur.stones.pick]; l[i] = pick; cur.stones = { pick: l, v: sum(l.map((m, j) => scaled(m.v, weights[j]))) }; moved = true; }
            });
          }
        }
      };
      const finish = cur => {
        const all = sum([base, ...names.map(n => cur[n].v)]), score = (v, f) => f(totals(v, armorVec, buf));
        return { type, cur, full: score(all, value.full), main: score(all, value.main), without: part => { const v = new Float64Array(all); for (let k = 0; k < SIZE; k++) v[k] -= part[k]; return score(v, value.main); },
          refine: () => { climb(cur, Object.assign({}, parts, { attrs: attrsFine(), sets: setsFine() }), names); return finish(cur); } };
      };
      for (const order of [names, [...names].reverse()]) {
        const cur = Object.fromEntries(names.map(n => [n, parts[n].length ? parts[n][0] : { v: new Float64Array(SIZE), pick: [] }]));
        climb(cur, parts, order);
        results.push(finish(cur));
      }
    }
    results.sort((a, b) => b.full - a.full);
    const rival = results.find(r => r.type !== results[0].type), win = results[0].refine();
    /* ---- turn the winner into a build ---- */
    const build = E.emptyBuild();
    if (keep) Object.assign(build, JSON.parse(JSON.stringify(keep)));
    build.attrs = Object.fromEntries(attrs.ids.map((id, i) => [id, win.cur.attrs.pick[i]]).filter(x => x[1]));
    build.gear = {};
    for (const s of D.slots) if (gear[s.id]) build.gear[s.id] = gear[s.id];
    if (win.cur.outfit.pick) ARMOR.forEach((s, i) => { build.gear[s] = make(options[s][win.cur.outfit.pick[i]]); });
    const need = new Map(win.cur.sets.pick.map(([i, c]) => [D.sets[i].id, c])), open = [];
    for (const id of sockets) { const had = keep && keep.gear[id] && keep.gear[id].set; if (had && need.get(had) > 0) { build.gear[id].set = had; need.set(had, need.get(had) - 1); } else open.push(id); }
    for (const [set, n] of need) for (let i = 0; i < n; i++) build.gear[open.shift()].set = set;
    win.cur.stones.pick.forEach((m, i) => { build.gear[sockets[i]].stones = m.kinds.map(k => stones[k].id); });
    win.cur.cards.pick.forEach((c, i) => { build.gear['card-' + (i + 1)] = { item: c.id, plus: 0, grade: null, set: null, stones: [null, null, null] }; });
    /* ---- how much each part adds to the goal ---- */
    const gain = part => Math.max(0, (win.main / win.without(part) - 1) * 100);
    return {
      build: E.cleanBuild(build), armorType: win.type, outfit: win.cur.outfit.pick, value: win.main, score: win.full, heal, spare: sockets.length - win.cur.sets.pick.reduce((n, x) => n + x[1], 0),
      rival: rival && { type: rival.type, less: (1 - rival.main / win.main) * 100 },
      attrs: D.attributes.map((a, i) => ({ attribute: a, points: win.cur.attrs.pick[i], gain: gain(vec(a.perPoint, win.cur.attrs.pick[i])) })).filter(x => x.points),
      sets: win.cur.sets.pick.map(([i, count]) => ({ set: D.sets[i], count, gain: gain(bonus(D.sets[i], count)) })).sort((a, b) => b.gain - a.gain),
      pieces: sockets.length,
      stones: stones.map((stone, i) => { let count = 0, w = 0; win.cur.stones.pick.forEach((m, j) => { if (m.kinds.includes(i)) { count++; w += weights[j]; } }); return { stone, count, gain: gain(vec(Object.assign({}, stone.stats, stone.exact), w)) }; }).filter(x => x.count).sort((a, b) => b.gain - a.gain),
      cards: win.cur.cards.pick.map(card => ({ card, gain: gain(vec(card.stats)) }))
    };
  }
  /* The goal's value for any build, from the calculator's totals. */
  function rate(E, D, build, o) {
    const r = E.compute(D, build), out = Float64Array.from(KEYS, k => (r.totals[k] || { raw: 0 }).raw);
    return goalValue(o.goal, o.weapon, (D.weaponsById.get(o.weapon) || {}).scaling === 'magic', o.defense === undefined ? 0.5 : o.defense).main(out);
  }
  const api = { optimize, rate, healKind, GOALS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QuinfallOptimizer = api;
})(typeof window !== 'undefined' ? window : globalThis);
