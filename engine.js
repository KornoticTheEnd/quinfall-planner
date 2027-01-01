/* Quinfall Planner calculation engine. No page code here, so it can be tested on its own. */
(function (root) {
  'use strict';
  const num = v => (typeof v === 'number' && isFinite(v) ? v : null);
  const index = list => new Map((list || []).map(x => [x.id, x]));

  function prepare(data) {
    const d = {
      meta: data.meta || {}, stats: (data.stats && data.stats.stats) || [],
      attributes: (data.stats && data.stats.attributes) || [], base: (data.stats && data.stats.base) || [],
      formulas: (data.stats && data.stats.formulas) || [],
      armor: (data.stats && data.stats.armorTypeBonuses) || { values: {} }, crit: (data.stats && data.stats.weaponBaseCritMultiplier) || { values: {} },
      weight: ((data.stats && data.stats.armorWeight) || {}).values || {},
      plus: ((data.stats && data.stats.enhancement) || {}).bonusMultiplier || {},
      slots: data.slots || [], weapons: data.weapons || [], skills: data.skills || [],
      items: data.items || [], sets: data.sets || [], stones: data.stones || [], consumables: data.consumables || []
    };
    for (const k of ['stats', 'slots', 'weapons', 'skills', 'items', 'sets', 'stones', 'consumables']) d[k + 'ById'] = index(d[k]);
    /* "HP %" style stats scale the flat stat of the same name. */
    for (const s of d.stats) s.scales = s.multiplies || (s.helper && s.id.endsWith('-percent') ? s.id.slice(0, -8) : null);
    return d;
  }

  const emptyBuild = () => ({ v: 1, name: 'New build', level: 100, gear: {}, attrs: {}, skills: {}, weaponLevel: {}, extra: {}, skillStones: {}, food: {} });

  /* Accept only the shape we know, so an imported code cannot break the page. */
  function cleanBuild(raw) {
    const b = emptyBuild();
    if (!raw || typeof raw !== 'object') return b;
    if (typeof raw.name === 'string') b.name = raw.name.slice(0, 80) || b.name;
    if (num(raw.level) !== null) b.level = Math.max(1, Math.floor(raw.level));
    const entries = o => (o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o) : []).filter(([k]) => k !== '__proto__');
    for (const [slot, g] of entries(raw.gear)) {
      if (g && typeof g.item === 'string') b.gear[slot] = {
        item: g.item, plus: num(g.plus) === null ? 0 : Math.max(0, Math.floor(g.plus)),
        grade: num(g.grade) === null ? null : Math.max(0, Math.floor(g.grade)), set: typeof g.set === 'string' ? g.set : null,
        stones: [0, 1, 2].map(i => Array.isArray(g.stones) && typeof g.stones[i] === 'string' ? g.stones[i] : null)
      };
    }
    for (const [id, s] of entries(raw.skills)) if (s) b.skills[id] = { rank: Math.min(25, Math.max(1, Math.floor(num(s.rank) || 1))), on: !!s.on };
    for (const [k, v] of entries(raw.food)) if (v === true) b.food[k] = true;
    for (const [k, v] of entries(raw.skillStones)) if (typeof v === 'string') b.skillStones[k] = v;
    for (const key of ['attrs', 'weaponLevel', 'extra'])
      for (const [k, v] of entries(raw[key])) if (num(v) !== null) b[key][k] = v;
    return b;
  }

  function fits(d, slot, item) { return (slot.accepts || [slot.id]).includes(item.type); }
  const mainWeapon = (d, build) => { const g = build.gear.weapon, i = g && d.itemsById.get(g.item); return (i && i.weapon) || null; };
  /* A shield or ammo only works with its own weapon. */
  const wrongOffhand = (d, build, slot, item) => slot.id === 'off-hand' && !!item.weapon && item.weapon !== mainWeapon(d, build);
  /* Ammo and cards take no Talisman or Power Stones, every other piece does. */
  const takes = (slot, item) => item.type === 'shield' || (slot.id !== 'off-hand' && slot.sockets !== false);
  const MIN_GRADE = 240, MAX_GRADE = 320;
  const gradeOf = (item, g) => (num(g && g.grade) === null || !item.perGrade ? num(item.grade) : g.grade);
  /* At level 100 the Grade decides the rarity. */
  const rarityOf = (item, g) => (item.perGrade && item.reqLevel === 100 ? (gradeOf(item, g) >= 288 ? 'legendary' : 'rare') : item.rarity);
  const round1 = v => Math.round(v * 10) / 10;

  /* Gear numbers: base = k x (200 + Grade), then + level adds base x multiplier. */
  function itemStats(d, item, g) {
    const grade = num(g && g.grade), plus = (g && g.plus) || 0, out = {};
    const mult = plus ? num(d.plus[plus]) : 0;
    for (const [k, v] of Object.entries(item.stats || {})) {
      if (num(v) === null) continue;
      const per = item.perGrade && num(item.perGrade[k]);
      const base = grade !== null && grade !== item.grade && per ? per * (200 + grade) : v;
      out[k] = item.perGrade ? round1(base * (1 + (mult || 0))) : v;
    }
    return { stats: out, known: mult !== null };
  }
  function stoneStats(d, stone, plus) {
    const mult = plus ? num(d.plus[plus]) || 0 : 0, out = {};
    for (const [k, v] of Object.entries(Object.assign({}, stone.stats, stone.exact))) if (num(v) !== null) out[k] = v * (1 + mult / 3);
    return out;
  }

  /* An item holds only one Power Stone of each type. Tiers of a type count as the same type. */
  const stoneType = id => String(id || '').replace(/-t\d+$/, '');
  const repeated = (stones, n) => !!stones[n] && stones.slice(0, n).some(x => stoneType(x) === stoneType(stones[n]));
  /* Takes repeated stones out of a build, for builds made before this rule was known. Returns how many. */
  function dropRepeats(build) {
    let n = 0;
    for (const g of Object.values(build.gear)) for (let i = g.stones.length - 1; i > 0; i--) if (repeated(g.stones, i)) { g.stones[i] = null; n++; }
    return n;
  }

  function compute(d, build) {
    const contrib = [], notes = [], warnings = [];
    /* pool "armor" multiplies after everything else has been added together. */
    const add = (stat, value, label, kind, status, pool) => { if (num(value) !== null && value !== 0) contrib.push({ stat, value, label, kind, status: status || null, pool: pool || 'add' }); };
    const addAll = (stats, label, kind, status, pool) => { for (const [k, v] of Object.entries(stats || {})) add(k, v, label, kind, status, pool); };

    const base = d.base.filter(r => r.level <= build.level && Object.values(r.stats || {}).some(v => num(v) !== null)).sort((a, b) => b.level - a.level)[0];
    if (base) { addAll(base.stats, base.label || 'Character level ' + base.level, 'base', base.status); if (base.note && base.status !== 'verified') warnings.push(base.note); }
    else warnings.push("A character's own base HP, MP and crit chance are not known yet, so the game shows slightly more of those.");
    addAll(build.attrs, 'Attribute points', 'points');

    const noWeight = [], pieces = new Map(), worn = new Set(), weapon = mainWeapon(d, build);
    for (const slot of d.slots) {
      const g = build.gear[slot.id], item = g && d.itemsById.get(g.item);
      if (!item || !fits(d, slot, item)) continue;
      if (wrongOffhand(d, build, slot, item)) { warnings.push(`${item.name} is not counted because its weapon is not equipped.`); continue; }
      const s = itemStats(d, item, g);
      if (!s.known) warnings.push(`The bonus for +${g.plus} is not recorded. ${item.name} counts as +0.`);
      addAll(s.stats, item.name + (g.plus && s.known ? ' +' + g.plus : ''), 'gear', item.status);
      if (item.armorType) {
        worn.add(item.armorType);
        const w = num((d.weight[item.type] || {})[item.armorType]);
        if (w !== null) add('armor-weight', w, item.name, 'gear', item.status); else noWeight.push(item.name);
      }
      if (item.grade && slot.id !== 'bag') add('grade', num(g.grade) === null ? item.grade : g.grade, item.name, 'gear', item.status);
      if (takes(slot, item)) for (const [n, id] of (g.stones || []).entries()) { const st = id && d.stonesById.get(id); if (!st || repeated(g.stones, n)) continue; if (!Object.keys(st.stats || {}).length) warnings.push(`${st.name} has no recorded value, so it adds nothing.`); addAll(stoneStats(d, st, g.plus), `${st.name} (${slot.name})`, 'stone', st.status); }
      if (g.set && takes(slot, item)) pieces.set(g.set, (pieces.get(g.set) || 0) + 1);
    }

    if (weapon && num(d.crit.values[weapon]) !== null) {
      /* The weapon replaces the bare-handed value, it does not add to it. */
      for (let i = contrib.length - 1; i >= 0; i--) if (contrib[i].kind === 'base' && contrib[i].stat === 'critical-damage-multiplier') contrib.splice(i, 1);
      add('critical-damage-multiplier', d.crit.values[weapon], (d.weaponsById.get(weapon) || { name: weapon }).name + ' base', 'weapon', d.crit.status);
    }

    const armorType = ['heavy', 'light', 'robe'].find(t => worn.has(t)) || null;
    if (armorType) {
      const label = armorType[0].toUpperCase() + armorType.slice(1) + ' armor', v = d.armor.values[armorType] || {};
      for (const [k, x] of Object.entries(v)) {
        if (num(x) === null) { warnings.push(`${label}: its ${(d.statsById.get(k) || { name: k }).name} effect is not recorded.`); continue; }
        const def = d.statsById.get(k);
        add(k, x, label, 'armor', d.armor.status, def && def.scales ? 'armor' : 'add');
      }
    }

    const sets = [];
    for (const [setId, count] of pieces) {
      const set = d.setsById.get(setId);
      if (!set) { warnings.push(`Set "${setId}" has no recorded effects.`); continue; }
      for (const b of set.bonuses || []) {
        if (count < b.pieces) continue;
        const label = `${set.name} (${b.pieces} pieces)`;
        if (b.condition) notes.push({ label, text: b.text, condition: b.condition });
        else { addAll(b.stats, label, 'set', b.status || set.status); if (!Object.keys(b.stats || {}).length && b.text) notes.push({ label, text: b.text, condition: null }); }
      }
      sets.push({ set, count });
    }

    const wdef = weapon && d.weaponsById.get(weapon), lvl = build.weaponLevel[weapon] || 0;
    for (const p of (wdef && wdef.passives) || []) if (p.level <= lvl) addAll(p.stats, `${wdef.name} mastery ${p.level}`, 'mastery', p.status || wdef.status);

    for (const [id, s] of Object.entries(build.skills)) {
      const skill = d.skillsById.get(id);
      if (!skill) continue;
      const r = (skill.ranks || {})[s.rank];
      if (!r && Object.values(skill.ranks || {}).some(x => x && x.stats)) warnings.push(`${skill.name}: stat bonus at rank ${s.rank} is not recorded.`);
      if (!r || !r.stats || !Object.keys(r.stats).length || (skill.toggle && !s.on)) continue;
      if (skill.weapon && skill.weapon !== weapon) { warnings.push(`${skill.name} is not counted because its weapon is not equipped.`); continue; }
      addAll(r.stats, `${skill.name} rank ${s.rank}`, 'skill', skill.status);
    }
    for (const id of Object.keys(build.food)) {
      const f = d.consumablesById.get(id);
      if (!f) continue;
      if (Object.keys(f.stats || {}).length) addAll(f.stats, f.name, 'food', f.status); else notes.push({ label: f.name, text: f.text, condition: null });
    }
    addAll(build.extra, 'Manual bonus', 'manual');

    for (const a of d.attributes) {
      const total = contrib.filter(c => c.stat === a.id).reduce((n, c) => n + c.value, 0);
      if (total) for (const [k, per] of Object.entries(a.perPoint || {})) if (num(per) !== null) add(k, total * per, `${a.name} (${total})`, 'attribute', a.status);
    }

    const totals = {}, sum = (f) => contrib.filter(f).reduce((n, c) => n + c.value, 0);
    const ids = new Set([...d.stats.map(s => s.id), ...d.attributes.map(a => a.id), ...contrib.map(c => c.stat)]);
    /* CON and MEN regeneration is a share of the final maximum HP or MP, so those totals come first. */
    const late = new Set(d.stats.filter(s => s.fromMax).map(s => s.adds)), order = [...[...ids].filter(x => !late.has(x)), ...[...ids].filter(x => late.has(x))];
    for (const id of order) {
      for (const s of d.stats) if (s.fromMax && s.adds === id) for (const c of contrib.filter(x => x.stat === s.id)) add(id, c.value / 100 * totals[s.fromMax].value, c.label + ' share of maximum ' + d.statsById.get(s.fromMax).name, c.kind, c.status);
      const def = d.statsById.get(id), scalers = new Set(d.stats.filter(s => s.scales === id).map(s => s.id));
      const flat = sum(c => c.stat === id && c.pool === 'add'), pct = sum(c => scalers.has(c.stat) && c.pool === 'add'), armor = sum(c => scalers.has(c.stat) && c.pool === 'armor');
      const raw = Math.round(flat * (1 + pct / 100) * (1 + armor / 100) * 1e4) / 1e4, cap = def ? num(def.cap) : null;
      const value = cap !== null && raw > cap ? cap : raw;
      totals[id] = { value, raw, flat, pct, armor, capped: raw !== value, sources: contrib.filter(c => c.stat === id || scalers.has(c.stat)) };
    }
    return { totals, noWeight, sets, notes, warnings: [...new Set(warnings)], weapon, armorType };
  }

  /* Skill text and cost at any rank. Ranks 1 and 25 use the recorded text, others use the recorded gain per point. */
  function atRank(skill, rank) {
    const recorded = (skill.ranks || {})[rank];
    if (recorded) return recorded;
    if (!skill.template) return null;
    const round = v => Math.round(v * 1e4) / 1e4, base = skill.rank0 || {};
    const out = { calculated: true, mana: base.mana, castTime: base.castTime, range: base.range };
    out.tooltip = skill.template.replace(/\[\[(-?[\d.]+)\|(-?[\d.]+)\]\]/g, (m, b, p) => String(round(Number(b) + Number(p) * rank)));
    if (num(base.cooldown) !== null) out.cooldown = round(base.cooldown + ((skill.scaling || {}).cooldownPerPoint || 0) * rank);
    return out;
  }
  /* Only one subclass per weapon can have points. */
  function otherSubclass(d, build, skill) {
    const hit = d.skills.find(s => s.weapon === skill.weapon && s.subclass !== skill.subclass && build.skills[s.id]);
    return hit ? hit.subclass : null;
  }
  function missingPrevious(d, build, skill) {
    if (!build.skills[skill.id] || !(skill.slot > 1)) return null;
    const prev = d.skills.find(s => s.weapon === skill.weapon && s.subclass === skill.subclass && s.slot === skill.slot - 1);
    return prev && !build.skills[prev.id] ? prev : null;
  }

  function encode(build) {
    const bytes = new TextEncoder().encode(JSON.stringify(cleanBuild(build)));
    let s = ''; bytes.forEach(b => { s += String.fromCharCode(b); });
    return 'QF1.' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(code) {
    const m = String(code).trim().match(/QF1\.([A-Za-z0-9_-]+)/);
    if (!m) throw new Error('That is not a planner build code.');
    try {
      const s = atob(m[1].replace(/-/g, '+').replace(/_/g, '/'));
      return cleanBuild(JSON.parse(new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0)))));
    } catch (e) { throw new Error('That build code is incomplete or damaged.'); }
  }

  const api = { stoneType, dropRepeats, prepare, emptyBuild, cleanBuild, compute, fits, itemStats, stoneStats, mainWeapon, wrongOffhand, takes, gradeOf, rarityOf, MIN_GRADE, MAX_GRADE, otherSubclass, atRank, missingPrevious, encode, decode };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QuinfallEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
