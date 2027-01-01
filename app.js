(function () {
  'use strict';
  const E = window.QuinfallEngine, RAW = window.QUINFALL_DATA, D = E.prepare(RAW);
  const $ = id => document.getElementById(id);
  const KEY = 'quinfall-planner-v1';
  const STATUS = { verified: 'Seen in game', official: 'Patch notes', community: 'Community source', conflicting: 'Sources conflict', unverified: 'Unverified' };
  const RARITY = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

  /* Small element helper. All text goes in as text, never as HTML. */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (['value', 'checked', 'selected', 'disabled', 'open'].includes(k)) el[k] = v;
      else el.setAttribute(k, v);
    }
    for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c);
    return el;
  }

  /* ---------- saved state ---------- */
  let store = { current: E.emptyBuild(), saved: [], compare: '' };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) store = { current: E.cleanBuild(s.current), saved: (s.saved || []).map(E.cleanBuild), compare: String(s.compare || '') };
  } catch (e) { /* first visit or storage off */ }
  if (/QF1\./.test(location.hash)) {
    try { store.current = E.decode(decodeURIComponent(location.hash)); } catch (e) { setTimeout(() => toast(e.message)); }
    history.replaceState(null, '', location.pathname + location.search);
  }
  /* Older builds can hold the same stone type twice in one item, which the game does not allow. */
  const fixStones = b => { const n = E.dropRepeats(b); if (n) setTimeout(() => toast(`Removed ${n} repeated Power Stone${n > 1 ? 's' : ''}. An item holds only one of each type.`), 50); return b; };
  store.saved.forEach(E.dropRepeats); fixStones(store.current);
  const ui = { tab: Object.keys(store.current.gear).length || Object.keys(store.current.skills).length || store.saved.length ? 'build' : 'start', open: new Set(), showZero: false, skill: { q: '', weapon: '' }, slot: null, sets: { q: '', rarity: '' } };
  let storageOk = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (e) { if (storageOk) toast('This browser is not keeping builds. Copy the build code to save your work.'); storageOk = false; }
  }
  function change(fn) { fn(store.current); save(); render(); }

  /* ---------- formatting ---------- */
  const statDef = id => D.statsById.get(id) || D.attributes.find(a => a.id === id) || { id, name: id };
  const fmtNum = v => v.toLocaleString('en-US', { maximumFractionDigits: 2 });
  const fmt = (id, v, sign) => (sign && v > 0 ? '+' : '') + fmtNum(v) + (statDef(id).unit === 'percent' ? '%' : '');
  const statusTag = s => s && STATUS[s] ? h('span', { class: 'tag ' + s }, STATUS[s]) : null;
  const rar = r => RARITY.includes(r) ? 'r-' + r : '';
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
  function icon(rec) {
    const glyph = rec.weapon && !rec.subclass && (D.weaponsById.get(rec.weapon) || {}).icon, src = rec.icon || glyph;
    const initials = (rec.name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const fallback = () => h('span', { class: 'ico ' + rar(rec.rarity), 'aria-hidden': 'true' }, initials);
    const data = (RAW.icons || {})[src];
    if (!data) return fallback();
    const img = h('img', { class: 'ico ' + rar(rec.rarity) + (rec.icon ? '' : ' glyph'), src: data, alt: '' });
    img.addEventListener('error', () => img.replaceWith(fallback()));
    return img;
  }
  /* Highlights only the numbers that differ from the other rank. */
  const split = t => String(t || '').split(/(\d+(?:[.,]\d+)*%?)/);
  function numbers(text, other) {
    const mine = split(text), theirs = split(other), same = mine.length === theirs.length;
    return mine.map((p, i) => i % 2 ? h('b', { class: same && p !== theirs[i] && 'chg' }, p) : p);
  }

  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- short notes for tooltips ---------- */
  const G = Object.assign({ known: {}, plain: {}, topics: [], steps: [], words: [], planner: [], subclasses: {} }, RAW.guide), KIND = { official: 'Patch notes', player: 'Players', tooltip: 'Tooltip', analysis: 'Unclear' };
  /* Patch notes and players get the date of the patch or post. Everything else gets the day we checked it, and says so. */
  const day = d => { const m = /^(\d{4})-(\d\d)(?:-(\d\d))?$/.exec(d || ''); return m ? `${m[3] ? +m[3] + ' ' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m[2] - 1]} ${m[1]}` : ''; };
  const dated = (kind, date) => (kind === 'official' || kind === 'player') && date ? day(date) : 'checked ' + day(D.meta.updated);
  const kindTag = p => h('span', { class: 'k ' + p.kind, title: p.source }, `${KIND[p.kind] || 'Note'}, ${dated(p.kind, p.date)}`);
  const knownOf = (scope, id) => (G.known[scope] || {})[id] || [];
  const WORDS = G.words.map(([name, re, text]) => ({ name, re: new RegExp(re, 'i'), text }));
  const terms = text => { const l = WORDS.filter(w => w.re.test(text || '')); return l.length ? h('div', { class: 'terms' }, h('span', { class: 'kh' }, 'In plain words'), l.map(w => h('div', {}, h('b', {}, w.name + ': '), w.text + '.'))) : null; };
  function problems(list) {
    return list.length ? h('div', { class: 'known' }, h('span', { class: 'kh' }, 'Known problems'), list.map(p => h('div', {}, kindTag(p), ' ', p.text))) : null;
  }
  const lowersDefense = t => /(reduc|lower|decreas|weaken|shred)\w*[^.]{0,60}(defen[sc]e|armor)/i.test(t || '');
  const skillProblems = s => { const t = ((s.ranks || {})[1] || {}).tooltip; return [...knownOf('skill', s.id), ...(lowersDefense(t) ? (G.known.general || []).filter(x => x.id === 'defense-debuff') : [])]; };
  const statTip = id => h('div', { class: 'stattip' }, h('h3', {}, statDef(id).name), h('p', {}, G.plain[id] || statDef(id).description || ''), problems(knownOf('stat', id)));

  /* ---------- tooltips ---------- */
  function tip(el, make, wide) {
    const show = () => {
      const t = $('tip'); t.replaceChildren(...[make()].flat(Infinity).filter(Boolean)); t.className = wide ? 'wide' : ''; t.hidden = false;
      const r = el.getBoundingClientRect(), b = t.getBoundingClientRect();
      let x = r.right + 8, y = r.top;
      if (x + b.width > innerWidth - 8) x = r.left - b.width - 8;
      if (x < 8) { x = Math.max(8, Math.min(r.left, innerWidth - b.width - 8)); y = r.bottom + 6; }
      if (y + b.height > innerHeight - 8) y = Math.max(8, innerHeight - b.height - 8);
      t.style.left = x + 'px'; t.style.top = y + 'px';
    };
    const hide = () => { $('tip').hidden = true; };
    el.addEventListener('mouseenter', show); el.addEventListener('focus', show);
    el.addEventListener('mouseleave', hide); el.addEventListener('blur', hide);
    return el;
  }
  const statRows = stats => Object.entries(stats || {}).filter(([, v]) => typeof v === 'number').map(([k, v]) => h('div', { class: 'row' }, h('span', {}, statDef(k).name), h('span', {}, fmt(k, v, true))));
  const win = (title, body, o) => h((o && o.tag) || 'section', { class: 'win ' + ((o && o.cls) || ''), 'aria-label': title }, h('div', { class: 'title' }, h('h2', {}, title)), h('div', { class: 'body' }, body));
  const rule = () => h('div', { class: 'rule', 'aria-hidden': 'true' });
  function bonusRows(set, count) {
    return h('div', { class: 'bonuses' }, (set.bonuses || []).map(b => h('div', { class: 'bonus' + (count >= b.pieces ? ' on' : '') }, h('span', { class: 'pc' }, String(b.pieces)),
      h('div', {}, b.text || Object.entries(b.stats || {}).map(([k, v]) => `${statDef(k).name} ${fmt(k, v, true)}`).join(', ') || 'Effect not recorded', b.condition && h('div', { class: 'small muted' }, 'Condition: ' + b.condition)))));
  }
  const gradeOf = E.gradeOf;
  /* The icon pictures include the rarity colour, so use the one that matches when there is one. */
  const look = (item, g) => {
    const rarity = E.rarityOf(item, g), twin = rarity !== item.rarity && D.items.find(i => i.name === item.name && i.type === item.type && i.rarity === rarity);
    return Object.assign({}, item, { rarity, icon: twin ? twin.icon : item.icon });
  };
  const stoneShort = x => { const m = x.name.match(/\[(.+)\]$/); return m ? m[1] : x.name.replace(/^Power Stone: /, ''); };
  /* Written the way the game does it: "base + enhancement". */
  const split2 = (k, base, full) => [fmt(k, base), full - base > 0.04 && ' + ' + fmtNum(Math.round((full - base) * 10) / 10)];
  const stars = plus => h('div', { class: 'stars', 'aria-hidden': 'true' }, [1, 2, 3, 4, 5].map(n => h('span', { class: plus >= n + 5 ? 'hi' : plus >= n ? 'lo' : '' }, '\u2605')));
  const itemProblems = (item, full, set, stones) => [
    ...['accuracy', 'evasion'].filter(k => full[k]).flatMap(k => knownOf('stat', k).slice(0, 1)), ...(set ? knownOf('set', set.id) : []),
    ...(stones.some(x => x.status === 'unverified' && Object.keys(x.stats || {}).length) ? [{ kind: 'analysis', text: 'A Power Stone value here is calculated from another tier, not seen in game.' }] : []),
    ...(stones.some(x => !Object.keys(x.stats || {}).length) ? [{ kind: 'analysis', text: 'The value of a Power Stone here is not known, so it adds nothing in the planner.' }] : [])];
  function itemTip(item, g, count) {
    item = look(item, g);
    const full = E.itemStats(D, item, g).stats, base = E.itemStats(D, item, Object.assign({}, g, { plus: 0 })).stats, set = g && D.setsById.get(g.set), plus = (g && g.plus) || 0;
    const stones = ((g && g.stones) || []).map(id => D.stonesById.get(id)).filter(Boolean);
    const kind = (item.weapon && item.type === 'weapon' ? weaponName(item) : cap(item.type).replace('-', ' ')) + (item.armorType ? ` [${cap(item.armorType)}]` : '');
    return h('div', { class: 'gametip ' + rar(item.rarity) },
      h('div', { class: 'tiphead' }, icon(item), h('div', { class: 'grow' }, h('h3', {}, plus > 0 && h('span', { class: 'plus' }, `+${plus} `), item.name + (set ? ` [${set.name} Set]` : '')), h('div', { class: 'tipsub' }, h('span', {}, kind), h('span', { class: 'rar serif' }, cap(item.rarity))))),
      h('div', { class: 'tipbody' },
        h('div', { class: 'tipmain' }, h('div', {}, Object.keys(full).map(k => h('div', {}, statDef(k).name + ': ', h('strong', {}, split2(k, base[k], full[k])))), item.reqLevel && h('div', {}, 'Level: ', h('strong', {}, String(item.reqLevel)))),
          item.grade && h('div', { class: 'gradebox serif' }, h('div', { class: 'big' }, String(gradeOf(item, g))), 'Grade', item.type !== 'bag' && stars(plus))),
        item.tooltip && h('p', { class: 'tt' }, item.tooltip),
        stones.length > 0 && h('div', { class: 'sec' }, 'Powers', stones.map(st => h('div', { class: 'power' }, `\u2605 [${st.tier}] - ${stoneShort(st)}: `, Object.entries(st.stats || {}).map(([k, v]) => h('strong', {}, split2(k, v, E.stoneStats(D, st, plus)[k])))))),
        set && h('div', { class: 'sec' }, h('div', { class: 'setname' }, set.name + ' Set'), h('div', {}, 'Pieces: ', h('strong', {}, String(Math.min(4, count || 0))), ' / 4'), bonusRows(set, count || 0)),
        problems(itemProblems(item, full, set, stones)),
        item.status && item.status !== 'verified' && !(set && knownOf('set', set.id).length) && statusTag(item.status)));
  }
  const skillHead = s => h('div', { class: 'tiphead plain' }, icon(s), h('div', {}, h('h3', {}, s.name), h('div', { class: 'serif muted' }, weaponName(s) + (s.subclass ? ', ' + s.subclass : '')), h('div', { class: 'serif muted' }, hasRanks(s) ? (s.category === 'ultimate' ? 'Ultimate Skill' : 'Active Skill') : 'Passive Skill')));
  const skillTip = s => h('div', { class: 'gametip' }, skillHead(s), h('div', { class: 'tipbody' }, skillBody(s)));

  /* ---------- dialogs ---------- */
  function dialog(title, body, actions) {
    const dl = $('dialog'); $('tip').hidden = true;
    dl.replaceChildren(h('h2', { style: 'margin-bottom:12px' }, title), ...[body].flat(Infinity).filter(Boolean),
      h('div', { class: 'dlg-actions' }, actions || [], h('button', { onclick: () => dl.close() }, 'Close')));
    if (!dl.open) dl.showModal();
  }
  const fresh = (item, old) => ({ item: item.id, plus: old ? old.plus : 0, grade: item.perGrade ? (old && old.grade) || item.grade || null : null, set: old ? old.set : null, stones: old ? old.stones : [null, null, null] });
  function pickItem(slot) {
    const cur = store.current.gear[slot.id], f = { q: '', rarity: '', weapon: '' }, box = h('div', { class: 'picklist' });
    const list = D.items.filter(i => E.fits(D, slot, i) && !(E.mainWeapon(D, store.current) && E.wrongOffhand(D, store.current, slot, i)));
    const seen = new Set(), items = list.filter(i => { const k = i.type + i.name; return !(i.perGrade && seen.has(k)) && seen.add(k); });
    const before = E.compute(D, store.current).totals;
    const draw = () => {
      const q = f.q.toLowerCase();
      const hits = items.filter(i => (!q || (i.name + ' ' + Object.keys(i.stats || {}).map(k => statDef(k).name).join(' ')).toLowerCase().includes(q)) && (!f.weapon || (i.weapon || i.armorType) === f.weapon));
      box.replaceChildren(...hits.slice(0, 200).map(i => {
        const g = fresh(i, cur), shown = look(i, g), trial = E.cleanBuild(store.current); trial.gear[slot.id] = g;
        const after = E.compute(D, trial).totals;
        const diffs = Object.keys(after).filter(k => !statDef(k).scales && k !== 'grade').map(k => [k, after[k].value - (before[k] ? before[k].value : 0)]).filter(([, v]) => Math.abs(v) >= 0.05);
        const b = h('button', { onclick: () => { $('dialog').close(); change(c => { c.gear[slot.id] = g; }); } }, icon(shown),
          h('span', { class: 'grow' }, h('span', { class: 'rar ' + rar(shown.rarity) }, i.name), h('br'), h('span', { class: 'small muted' }, [i.grade ? 'Grade ' + gradeOf(i, g) : i.tooltip, i.weapon ? weaponName(i) : cap(i.armorType || '')].filter(Boolean).join(' \u00b7 '))),
          h('span', { class: 'small diffs' }, diffs.slice(0, 4).map(([k, v]) => h('div', { class: v > 0 ? 'up' : 'down' }, `${fmt(k, v, true)} ${statDef(k).name}`))));
        return tip(b, () => itemTip(i, g));
      }));
      if (!hits.length) box.append(h('p', { class: 'empty-note' }, list.length ? 'No items match these filters.' : `No ${slot.name} items are recorded yet.`));
      if (hits.length > 200) box.append(h('p', { class: 'muted small' }, `Showing 200 of ${hits.length}. Search to narrow it down.`));
    };
    const kinds = [...new Set(list.map(i => i.weapon || i.armorType).filter(Boolean))].map(k => [k, (D.weaponsById.get(k) || { name: cap(k) }).name]);
    dialog('Choose ' + slot.name, [h('div', { class: 'filters' }, h('input', { type: 'search', placeholder: 'Search name or stat', 'aria-label': 'Search items', oninput: e => { f.q = e.target.value; draw(); } }),
      kinds.length > 1 && select('Type', [['', 'All types'], ...kinds], '', v => { f.weapon = v; draw(); })), box]);
    draw();
  }
  function select(label, opts, value, on) {
    return h('select', { 'aria-label': label, onchange: e => on(e.target.value) }, opts.map(([v, t]) => h('option', { value: v, selected: String(v) === String(value) }, t)));
  }
  function numField(label, value, on, attrs) {
    return h('label', {}, label, h('input', Object.assign({ type: 'number', value, onchange: e => { const v = parseFloat(e.target.value); on(isFinite(v) ? v : 0); } }, attrs || {})));
  }

  /* ---------- build tab ---------- */
  function groupBy(list, key) { const m = new Map(); for (const x of list) { const k = x[key] || 'Other'; if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; }

  /* Positions follow the in-game equipment window, in percent. The third value marks the small inner slots. */
  const DOLL = { helmet: [50, 20], weapon: [20, 37], armor: [80, 37], 'off-hand': [20, 67], gauntlet: [80, 67], boots: [50, 83], necklace: [50, 37, 1], 'ring-1': [36, 45, 1], 'earring-1': [64, 45, 1], 'ring-2': [36, 59, 1], 'earring-2': [64, 59, 1], bracelet: [50, 66, 1], bag: [89, 9], 'card-1': [30, 93, 1], 'card-2': [70, 93, 1] };
  const itemAt = id => { const g = store.current.gear[id]; return g && D.itemsById.get(g.item); };
  const countOf = (r, set) => (r.sets.find(x => x.set.id === set) || {}).count;
  function slotView(slot, r) {
    const g = store.current.gear[slot.id], raw = itemAt(slot.id), item = raw && look(raw, g), pos = DOLL[slot.id];
    const btn = h('button', { class: `cell ${rar(item && item.rarity)}${item ? '' : ' empty'}${pos && pos[2] ? ' sm' : ''}`, style: pos && `left:${pos[0]}%;top:${pos[1]}%`, 'aria-pressed': String(ui.slot === slot.id), 'aria-label': slot.name + ': ' + (item ? item.name : 'empty'),
      onclick: () => { ui.slot = slot.id; render(); if (!item) pickItem(slot); } },
      item ? [icon(item), g.plus > 0 && h('span', { class: 'plus' }, '+' + g.plus)] : h('span', { class: 'hole' }, slot.name.replace(/ \d$/, '').replace('Shield / ', '').replace('Power ', '')));
    return tip(btn, () => item ? itemTip(item, g, countOf(r, g.set)) : h('div', {}, slot.name + ': empty'));
  }
  const stoneName = x => `${stoneShort(x)} ${x.tier || ''}: ` + (Object.entries(x.stats || {}).map(([k, v]) => fmt(k, v, true)).join(', ') || 'value not recorded') + (x.status === 'unverified' && Object.keys(x.stats || {}).length ? ' (calculated)' : '');
  function pieceEditor(r) {
    const slot = D.slotsById.get(ui.slot), g = slot && store.current.gear[slot.id], item = slot && itemAt(slot.id);
    if (!item) return h('p', { class: 'muted' }, 'Select a slot in the Equipment window to choose an item. Its Grade, enhancement, talisman and power stones are then set here.');
    const upd = fn => change(c => fn(c.gear[slot.id]));
    const plus = Object.keys(D.plus).map(Number).sort((a, b) => a - b), socket = E.takes(slot, item), stoned = socket;
    const everywhere = fn => change(c => { for (const s of D.slots) if (c.gear[s.id] && itemAt(s.id).perGrade) fn(c.gear[s.id], s); });
    const stones = D.stones.filter(x => x.kind !== 'skill-stone');
    return h('div', { class: 'editor' }, itemTip(item, g, countOf(r, g.set)),
      h('div', { class: 'controls' },
        item.perGrade && h('div', { class: 'fields' }, numField('Grade', gradeOf(item, g), v => upd(x => { x.grade = Math.min(E.MAX_GRADE, Math.max(E.MIN_GRADE, Math.floor(v))); }), { min: E.MIN_GRADE, max: E.MAX_GRADE }),
          item.type !== 'bag' && h('label', {}, 'Enhancement', select('Enhancement', [[0, '+0'], ...plus.map(p => [p, '+' + p])], g.plus, v => upd(x => { x.plus = +v; })))),
        socket && h('label', { class: 'field' }, 'Talisman', select('Talisman', [['', 'No talisman'], ...D.sets.map(x => [x.id, x.name])], g.set || '', v => upd(x => { x.set = v || null; }))),
        stoned && stones.length > 0 && [0, 1, 2].map(n => h('label', { class: 'field' }, 'Power Stone ' + (n + 1), select('Power Stone ' + (n + 1), [['', 'Empty'], ...stones.filter(x => !g.stones.some((y, i) => i !== n && y && E.stoneType(y) === E.stoneType(x.id))).map(x => [x.id, stoneName(x)])], g.stones[n] || '', v => upd(x => { x.stones[n] = v || null; })))),
        h('div', { class: 'filters' }, h('button', { onclick: () => pickItem(slot) }, 'Change item'), h('button', { onclick: () => change(c => { delete c.gear[slot.id]; }) }, 'Remove'),
          stoned && h('button', { onclick: () => { const st = [...g.stones]; everywhere((x, s) => { if (E.takes(s, itemAt(s.id))) x.stones = [...st]; }); toast('Power Stones copied to all gear'); } }, 'Copy stones to all gear'),
          item.perGrade && item.type !== 'bag' && h('button', { onclick: () => { const p = g.plus; everywhere((x, s) => { if (s.id !== 'bag') x.plus = p; }); toast(`All gear set to +${p}`); } }, 'Set all gear to this +'),
          item.perGrade && h('button', { onclick: () => { const n = gradeOf(item, g); everywhere(x => { x.grade = n; }); toast(`All gear set to Grade ${n}`); } }, 'Set all gear to this Grade'))));
  }

  /* The in-game armor type tooltip: all three bonuses, with the active one lit. */
  const armorTip = type => h('div', { class: 'armortip' }, ['heavy', 'light', 'robe'].filter(k => D.armor.values[k]).map(k => h('div', { class: type === k ? 'on' : '' }, h('h3', { class: 'a-' + k }, cap(k) + ' Armor'),
    Object.entries(D.armor.values[k]).map(([x, v]) => h('div', { class: 'row' }, h('span', {}, statDef(x).name.replace(/ %$/, '') + ':'), h('strong', { class: v < 0 ? 'down' : '' }, v === null ? 'Not recorded' : (v < 0 ? '-' : '') + '%' + fmtNum(Math.abs(v))))))),
    h('p', { class: 'small muted' }, type ? `${cap(type)} is active. The heaviest armor piece you wear decides the type.` : 'Wear any armor piece to activate one. The heaviest piece decides the type.'));
  /* Same order and grouping as the in-game Character window. */
  const SHEET = [[['grade'], ['armor-weight']], [['physical-ap', 'physical-dp', 'attack-speed'], ['magic-ap', 'magic-dp', 'casting-speed']],
    [['accuracy', 'evasion', 'run-speed', 'critical-damage-multiplier', 'critical-hit-chance', 'critical-defense-chance'], ['hp-regeneration', 'mp-regeneration', 'healing-multiplier', 'knockout-power']],
    [['extra-damage-to-mob', 'extra-defence-to-mob'], ['extra-damage-to-boss', 'extra-defence-to-boss']], [['extra-damage-to-pvp', 'extra-defence-to-pvp'], ['inventory-weight']]];
  /* Twelve copies of the same Power Stone become one line. */
  function grouped(list) {
    const out = [];
    for (const x of list) {
      const label = x.kind === 'stone' ? x.label.replace(/ \([^)]*\)$/, '') : x.label, hit = x.kind === 'stone' && out.find(o => o.label === label && o.stat === x.stat);
      if (hit) { hit.value += x.value; hit.n++; } else out.push({ label, stat: x.stat, value: x.value, n: 1 });
    }
    return out;
  }
  function statPanel(r) {
    const c = store.current, other = store.saved.find(b => b.name === store.compare), cmp = other && E.compute(D, other).totals;
    const total = id => r.totals[id] || { value: 0, sources: [], flat: 0, pct: 0, armor: 0 }, /* rounded down like the game */ shown = id => fmt(id, Math.floor(total(id).value));
    const delta = id => { const d = cmp ? Math.round((total(id).value - ((cmp[id] || {}).value || 0)) * 10) / 10 : 0; return d ? h('span', { class: 'delta ' + (d > 0 ? 'up' : 'down') }, fmt(id, Math.abs(d) >= 10 ? Math.round(d) : d, true) + ' ') : null; };
    const open = id => ({ 'aria-expanded': String(ui.stat === id), onclick: () => { ui.stat = ui.stat === id ? null : id; render(); } });
    const line = id => { const el = statLine(id); return el && tip(el, () => id === 'armor-weight' ? armorTip(r.armorType) : statTip(id)); };
    const statLine = id => D.statsById.has(id) && h('button', Object.assign({ class: 'stat' }, open(id)), h('span', {}, statDef(id).name + ':'), h('span', { class: 'v' }, delta(id), id === 'armor-weight' ? (r.armorType ? cap(r.armorType) : '\u2013') : shown(id)));
    const bar = id => h('button', Object.assign({ class: 'bar ' + id, 'aria-label': `${statDef(id).name} ${shown(id)}` }, open(id)), shown(id), ' ', delta(id));
    const known = new Set([...SHEET.flat(2), 'hp', 'mp']), extra = D.stats.filter(s => !s.scales && !known.has(s.id)).map(s => s.id), t = ui.stat && total(ui.stat);
    const budget = ((RAW.stats || {}).attributePoints || {}).totalAtLevel100, spent = D.attributes.reduce((n, a) => n + (c.attrs[a.id] || 0), 0);
    return win('Character', [
      h('div', { class: 'frame ident' }, h('div', {}, h('div', { class: 'gold' }, c.name), h('div', {}, 'Level: ', h('strong', {}, String(D.meta.maxLevel || c.level))), tip(h('button', { class: 'bare hint-line' }, 'Armor: ', h('strong', {}, r.armorType ? cap(r.armorType) : 'None')), () => armorTip(r.armorType))), h('div', { class: 'bars' }, h('span', {}, 'HP:'), tip(bar('hp'), () => statTip('hp')), h('span', {}, 'MP:'), tip(bar('mp'), () => statTip('mp')))),
      store.saved.length > 0 && select('Compare with', [['', 'Compare with a saved build'], ...store.saved.map(b => [b.name, 'Compared with ' + b.name])], store.compare, v => { store.compare = v; save(); render(); }),
      rule(), h('h3', {}, 'Combat'), h('div', { class: 'frame sheet' }, [...SHEET, ...(extra.length ? [[extra, []]] : [])].map(([a, b]) => h('div', { class: 'pair' }, h('div', {}, a.map(line)), h('div', {}, b.map(line))))),
      t ? h('div', { class: 'frame breakdown' }, h('div', { class: 'gold' }, 'What makes up ' + statDef(ui.stat).name), G.plain[ui.stat] && h('p', { class: 'small muted' }, G.plain[ui.stat]),
        t.sources.length ? grouped(t.sources).map(x => h('div', { class: 'src' }, h('span', {}, x.label + (x.n > 1 ? ` \u00d7 ${x.n}` : '')), h('span', {}, fmt(x.stat, x.value, true)))) : h('div', { class: 'muted' }, 'Nothing in this build adds to it.'),
        ui.stat === 'armor-weight' && r.noWeight.length > 0 && h('p', { class: 'small muted' }, 'Weight not read in the game yet: ' + r.noWeight.join(', ') + '.'),
        (t.pct || t.armor) ? h('div', { class: 'src calc' }, h('span', {}, `${fmtNum(t.flat)} \u00d7 ${fmtNum(1 + t.pct / 100)}${t.armor ? ' \u00d7 ' + fmtNum(1 + t.armor / 100) : ''}`), h('span', {}, fmt(ui.stat, t.raw))) : null,
        t.capped && h('div', { class: 'src' }, h('span', {}, 'Capped. Before the cap'), h('span', {}, fmt(ui.stat, t.raw))), problems(knownOf('stat', ui.stat))) : h('p', { class: 'small muted center' }, 'Hover a stat to read what it does. Select it to see what it is made of.'),
      rule(), h('h3', {}, 'Stats'), h('div', { class: 'center serif ' + (budget && spent > budget ? 'need' : '') }, budget ? `Unused Stat Points: ${budget - spent}` : `Stat points used: ${spent}`),
      h('div', { class: 'attrs' }, D.attributes.map(a => tip(h('label', {}, h('input', { type: 'number', min: 0, max: a.maxPointsSeen, value: c.attrs[a.id] || 0, onchange: e => { const v = parseInt(e.target.value, 10) || 0; change(b => { b.attrs[a.id] = Math.min(a.maxPointsSeen || Infinity, Math.max(0, v)); }); } }), h('span', { class: 'serif' }, a.name)), () => h('div', {}, `${a.tooltip || a.name} per point`)))),
      extraEditor(c),
      r.notes.length > 0 && h('div', { class: 'small' }, h('h3', {}, 'Effects not in the totals'), r.notes.map(n => h('div', {}, n.label + ': ', h('span', { class: 'muted' }, n.text)))),
      r.warnings.length > 0 && h('ul', { class: 'plain small muted' }, r.warnings.map(w => h('li', {}, w)))], { tag: 'aside', cls: 'char' });
  }

  /* Tiers of the same food replace each other. */
  const foodLine = x => x.name.replace(/\s*\[Tier \d+\]$/, '');
  function buildView() {
    const c = store.current, r = E.compute(D, c), val = id => fmtNum(Math.floor((r.totals[id] || { value: 0 }).value));
    const chosen = Object.keys(c.skills).map(id => D.skillsById.get(id)).filter(Boolean), slot = D.slotsById.get(ui.slot);
    const foot = (n, a, b) => h('div', {}, h('div', { class: 'serif muted' }, n), h('div', {}, 'AP: ', h('strong', {}, val(a))), h('div', {}, 'DP: ', h('strong', {}, val(b))));
    return h('div', { class: 'build' }, statPanel(r),
      h('div', { class: 'col' }, win('Equipment', [
        h('div', { class: 'dollbar' }, tip(h('button', { class: 'serif armorbtn' }, r.armorType ? cap(r.armorType) : 'Armor type'), () => armorTip(r.armorType)),
          Object.keys(c.gear).length > 0 ? h('button', { class: 'serif', onclick: () => { ui.undo = c.gear; change(b => { b.gear = {}; }); } }, 'Clear') : ui.undo && h('button', { class: 'serif', onclick: () => { const g = ui.undo; ui.undo = null; change(b => { b.gear = g; }); } }, 'Undo clear'),
          h('button', { class: 'serif', onclick: () => { ui.opt = null; go('optimize'); } }, 'Optimize')),
        h('div', { class: 'doll' }, h('div', { class: 'octagon', 'aria-hidden': 'true' }), D.slots.filter(x => DOLL[x.id]).map(x => slotView(x, r))),
        D.slots.some(x => !DOLL[x.id]) && h('div', { class: 'loose' }, D.slots.filter(x => !DOLL[x.id]).map(x => slotView(x, r))),
        h('div', { class: 'foot' }, foot('Physical', 'physical-ap', 'physical-dp'), foot('Magic', 'magic-ap', 'magic-dp'), h('div', { class: 'center' }, h('div', { class: 'serif muted' }, 'Grade'), h('strong', { class: 'big serif' }, val('grade'))))]),
        win('Set Effects', r.sets.length ? r.sets.map(x => h('div', { class: 'sec' }, h('div', { class: 'setname' }, x.set.name + ' Set'), h('div', {}, 'Pieces: ', h('strong', {}, String(x.count)), ' / 4'), bonusRows(x.set, x.count), problems(knownOf('set', x.set.id)))) : h('p', { class: 'muted' }, 'Put the same talisman on 2, 3 or 4 pieces to activate a set.'))),
      h('div', { class: 'col' }, win(itemAt(ui.slot) ? slot.name : 'Item', pieceEditor(r)),
        D.consumables.length > 0 && win('Food', [h('div', { class: 'food' }, D.consumables.map(x => h('label', {}, h('input', { type: 'checkbox', checked: !!c.food[x.id], onchange: e => change(b => { if (e.target.checked) { for (const o of D.consumables) if (foodLine(o) === foodLine(x)) delete b.food[o.id]; b.food[x.id] = true; } else delete b.food[x.id]; }) }), icon(x), h('span', {}, h('span', { class: 'serif' }, x.name), h('br'), h('span', { class: 'small muted' }, x.text))))), h('p', { class: 'small muted' }, 'How food stacks is not confirmed. The planner adds its percentages to your attribute and set bonuses.')]),
        win('Skills in this build', [chosen.length ? h('div', { class: 'chips' }, chosen.map(skillChip)) : h('p', { class: 'muted' }, 'Put points into skills to list them here.'), h('button', { onclick: () => go('skills') }, 'Open skills')])), knownBugs());
  }
  function extraEditor(c) {
    const free = D.stats.filter(s => !(s.id in c.extra) && s.id !== 'grade');
    return h('details', { class: 'extra', open: Object.keys(c.extra).length > 0 }, h('summary', {}, 'Manual bonuses'), h('p', { class: 'small muted', style: 'margin-bottom:8px' }, 'For your Character Bonuses (such as +2% Critical Chance), buffs, or anything the planner does not have yet.'),
      h('div', { class: 'fields' }, Object.entries(c.extra).map(([k, v]) => h('div', { class: 'fields', style: 'gap:4px;align-items:end' }, numField(statDef(k).name, v, n => change(b => { b.extra[k] = n; }), { step: 'any' }), h('button', { 'aria-label': 'Remove ' + statDef(k).name, onclick: () => change(b => { delete b.extra[k]; }) }, 'Remove'))),
        free.length > 0 && select('Add manual bonus', [['', 'Add a stat'], ...free.map(s => [s.id, s.name])], '', v => v && change(b => { b.extra[v] = 0; }))));
  }
  const rankOf = id => (store.current.skills[id] || { rank: 0 }).rank;
  const hasRanks = s => s.category !== 'passive' && !/no ranks/i.test(s.unlock || '');
  function setRank(s, rank) {
    const sk = store.current.skills, r = Math.min(D.meta.maxSkillRank || 25, Math.max(0, Math.floor(rank) || 0));
    if (r) sk[s.id] = { rank: r, on: !!(sk[s.id] && sk[s.id].on) }; else delete sk[s.id];
    save();
  }
  function rankControl(s, after, small) {
    if (!hasRanks(s)) return null;
    const r = rankOf(s.id), set = n => { setRank(s, n); after(); }, locked = !r && !!E.otherSubclass(D, store.current, s);
    return h('div', { class: 'stepper' }, h('button', { 'aria-label': 'Lower ' + s.name, disabled: !r, onclick: () => set(r - 1) }, '\u2212'),
      h('input', { type: 'number', min: 0, max: 25, value: r, disabled: locked, 'aria-label': s.name + ' rank', onchange: e => set(parseInt(e.target.value, 10)) }),
      h('button', { 'aria-label': 'Raise ' + s.name, disabled: locked || r >= 25, onclick: () => set(r + 1) }, '+'), !small && h('button', { disabled: locked || r >= 25, 'aria-label': 'Max ' + s.name, onclick: () => set(25) }, 'Max'));
  }
  function skillChip(s) {
    const cur = store.current.skills[s.id];
    return h('div', { class: 'chip' }, tip(h('button', { class: 'bare', 'aria-label': `${s.name} rank ${cur.rank}`, onclick: () => { Object.assign(ui.skill, { weapon: s.weapon, sel: s.id, q: '' }); go('skills'); } }, icon(s), h('span', { class: 'lvl' }, String(cur.rank))), () => skillTip(s), true),
      s.toggle && h('label', { class: 'small' }, h('input', { type: 'checkbox', checked: cur.on, onchange: e => change(x => { x.skills[s.id].on = e.target.checked; }) }), ' Active'));
  }

  /* ---------- skills tab ---------- */
  const weaponName = s => s.weapon ? (D.weaponsById.get(s.weapon) || { name: cap(s.weapon) }).name : 'General';
  const META = [['cooldown', 'Cooldown', 's'], ['mana', 'Mana', ''], ['castTime', 'Cast time', 's'], ['range', 'Range', 'm']];
  /* Hit damage from the build's AP. Enemy defense is left out because the game does not publish how it works. */
  function hitLine(s, r, ap) {
    const hits = ((r && r.values && r.values.hits) || []).map(x => parseFloat(x)).filter(x => x > 0);
    return hits.length && ap ? h('div', { class: 'hits' }, 'With your AP: ', h('strong', {}, hits.map(x => fmtNum(Math.round(ap * x / 100))).join(' + ')), h('span', { class: 'muted' }, ' per hit, before defense, crit and skill stones')) : null;
  }
  function skillBody(s) {
    const weapon = D.weaponsById.get(s.weapon), t = E.mainWeapon(D, store.current) === s.weapon && E.compute(D, store.current).totals[weapon && weapon.scaling === 'magic' ? 'magic-ap' : 'physical-ap'], ap = t ? t.value : 0;
    const now = rankOf(s.id), one = (s.ranks || {})[1] || {}, top = (s.ranks || {})[25] || {};
    const costs = r => h('div', { class: 'meta' }, META.filter(([k]) => r[k] !== null && r[k] !== undefined).map(([k, l, u]) => h('span', {}, `${l} `, numbers(typeof r[k] === 'number' ? fmtNum(r[k]) : r[k], (r === one ? top : one)[k] === r[k] ? undefined : 'x0'), typeof r[k] === 'number' ? u : '')));
    const box = (title, r, other) => h('div', { class: 'rank' }, h('h3', {}, title), r && r.tooltip ? h('p', { class: 'tt' }, numbers(r.tooltip, other && other.tooltip)) : h('p', { class: 'tt muted' }, 'Not recorded yet'), r && costs(r), hitLine(s, r, ap));
    const after = [terms(one.tooltip), problems(skillProblems(s))];
    if (!hasRanks(s)) return [h('p', { class: 'tt' }, (one.tooltip || top.tooltip || 'Not recorded yet')), ...after];
    return [h('div', { class: 'ranks' }, box('Rank 1', one, top), box('Rank 25', top, one)),
      now > 1 && now < 25 && h('div', { class: 'mine' }, box('Your rank: ' + now, E.atRank(s, now), one)),
      ...after];
  }
  const srcLink = u => /^https:\/\//.test(u) ? h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, 'Source') : h('span', { class: 'muted' }, `(${u})`);
  const patchLog = x => (x.history || []).length ? h('details', { class: 'small muted' }, h('summary', {}, 'Patch history'), h('ul', { class: 'plain' }, x.history.map(e => h('li', {}, `${e.patch} (${e.date}): ${e.text}`)))) : null;
  function flags(x) {
    const show = v => typeof v === 'object' ? JSON.stringify(v) : String(v);
    const rows = [...(x.issues || []).map(i => h('div', {}, h('span', { class: 'tag ' + (i.kind === 'official' ? 'official' : 'issue') }, ({ official: 'Patch notes', player: 'Player report', analysis: 'Our analysis' }[i.kind] || 'Reported tooltip issue'), ', ' + dated(i.kind, i.date || (/\d{4}-\d\d-\d\d/.exec(i.source || '') || [])[0])), ' ', i.text, ' ', i.source && srcLink(i.source))),
      ...(x.conflicts || []).map(c => h('div', {}, h('span', { class: 'tag conflicting' }, 'Sources conflict'), ` ${/^bonuses\.\d$/.test(c.field) ? c.field.slice(-1) + ' pieces' : c.field}: `, (c.values || []).map(v => `${show(v.value)} (${v.source})`).join(' vs '), c.note && h('span', { class: 'muted' }, ' ' + c.note))),
      ...(x.notes || []).map(n => h('div', { class: 'muted' }, n))];
    return rows.length ? h('div', { class: 'notes' }, rows) : null;
  }
  const more = x => { const f = flags(x); return f && h('details', { class: 'small' }, h('summary', { class: 'muted' }, 'Problem details'), f); };
  function sources(x) {
    return (x.sources || []).length ? h('details', { class: 'small muted', style: 'margin-top:8px' }, h('summary', {}, 'Sources'), h('ul', { class: 'plain' }, x.sources.map(s => h('li', {}, /^https:\/\//.test(s.url || '') ? h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer', style: 'color:inherit' }, s.label || s.url) : s.label || s.type, s.date ? ', ' + s.date : '')))) : null;
  }
  function skillCard(s, redraw) {
    const need = E.missingPrevious(D, store.current, s);
    return h('article', { class: 'skill' }, h('div', { class: 'head' }, skillHead(s), s.status !== 'verified' && statusTag(s.status), rankControl(s, redraw)), need && h('p', { class: 'small need' }, `Needs ${need.name} at rank 1 first.`), skillBody(s), more(s), patchLog(s), sources(s));
  }
  /* The game says damage stones need a damaging skill and healing stones a healing one, but not which skills count. This is a guess from the tooltip, so nothing is hidden. */
  function stoneFits(stone, s) {
    const r = (s.ranks || {})[1] || {}, text = r.tooltip || '';
    if (stone.appliesTo === 'damage') return !!((r.values && r.values.hits) || []).length || /deal(s|ing)?\b[^.]*damage/i.test(text);
    if (stone.appliesTo === 'healing') return /\b(heals?|healed|restor\w+)\b(?! effect)/i.test(text) && !/^(?!.*\b(heals|restor)).*incoming healing/is.test(text);
    return true;
  }
  function skillsView() {
    const f = ui.skill, out = h('div', {}), ranked = w => D.skills.filter(s => s.weapon === w && hasRanks(s)), points = w => ranked(w).reduce((n, s) => n + rankOf(s.id), 0);
    const withSkills = D.weapons.filter(w => D.skills.some(s => s.weapon === w.id)), max = D.meta.maxWeaponLevel || 100;
    if (!f.weapon && withSkills.length) f.weapon = E.mainWeapon(D, store.current) || withSkills[0].id;
    const order = (a, b) => (a.slot || 0) - (b.slot || 0), list = n => D.skills.filter(s => s.weapon === f.weapon && s.subclass === n).sort(order);
    const search = h('input', { type: 'search', value: f.q, placeholder: 'Search all skills and tooltips', 'aria-label': 'Search skills', oninput: e => { f.q = e.target.value; draw(); } });
    const clear = (weapon, sub) => { for (const x of D.skills) if (x.weapon === weapon && (!sub || x.subclass === sub)) delete store.current.skills[x.id]; save(); draw(); };
    const row = (s, side) => {
      const stone = D.stonesById.get(store.current.skillStones[s.id]), rank = rankOf(s.id), locked = !rank && E.otherSubclass(D, store.current, s);
      const pick = h('button', { class: 'bare sk', 'aria-pressed': String(f.sel === s.id), onclick: () => { f.sel = s.id; draw(); } }, h('span', { class: 'thorn' }, icon(s)), h('span', { class: 'serif nm' }, s.name));
      return h('div', { class: `srow${rank ? ' has' : ''}${locked ? ' locked' : ''}${hasRanks(s) ? '' : ' passive'}` },
        hasRanks(s) ? h('span', { class: 'socket ' + rar(stone && stone.rarity), title: stone ? stone.name : 'No skill stone' }, stone ? icon(stone) : '') : h('span', { class: 'serif ps' }, 'Passive Skill'), tip(pick, () => skillTip(s), true), rankControl(s, draw, true));
    };
    const side = (n, cls) => {
      const other = E.otherSubclass(D, store.current, { weapon: f.weapon, subclass: n }), own = list(n).some(s => rankOf(s.id));
      return h('div', { class: 'side ' + cls }, h('div', { class: 'subclass serif' }, n, other && !own && h('button', { onclick: () => clear(f.weapon, other) }, `Reset ${other} and use this`)), list(n).map(s => row(s, cls)));
    };
    const tree = subs => {
      const used = points(f.weapon);
      return h('div', { class: 'tree2' }, subs[0] && side(subs[0], 'l'), h('div', { class: 'mid' }, h('div', { class: 'emblem' }, icon(D.weaponsById.get(f.weapon))), h('div', { class: 'serif' }, 'Unused:'), h('div', { class: 'num serif' + (used > max ? ' need' : '') }, String(max - used)), h('button', { class: 'serif', disabled: !used, onclick: () => clear(f.weapon) }, 'Reset')), subs[1] && side(subs[1], 'r'));
    };
    const detail = () => {
      const s = D.skillsById.get(f.sel);
      if (!s) return win('Skill', h('p', { class: 'muted' }, 'Select a skill to compare rank 1 and rank 25, set its rank and add a skill stone.'));
      const need = E.missingPrevious(D, store.current, s), cur = D.stonesById.get(store.current.skillStones[s.id]), stones = D.stones.filter(x => x.kind === 'skill-stone'), group = (label, l) => l.length > 0 && h('optgroup', { label }, l.map(x => h('option', { value: x.id, selected: x === cur }, x.name)));
      return win('Skill', [skillHead(s), rankControl(s, draw), need && h('p', { class: 'need' }, `Needs ${need.name} at rank 1 first.`), skillBody(s),
        hasRanks(s) && stones.length > 0 && h('label', { class: 'field' }, 'Skill Stone', h('select', { 'aria-label': 'Skill Stone', onchange: e => { const v = e.target.value; if (v) store.current.skillStones[s.id] = v; else delete store.current.skillStones[s.id]; save(); draw(); } }, h('option', { value: '' }, 'Empty'), group('Should fit this skill', stones.filter(x => stoneFits(x, s))), group('Probably does not fit', stones.filter(x => !stoneFits(x, s))))), cur && h('p', { class: 'small' }, cur.text), cur && terms(cur.text), more(s), patchLog(s), sources(s)], { cls: 'detail' });
    };
    const cards = l => {
      const trees = new Map();
      for (const s of l) { const k = s.weapon + '|' + s.subclass; if (!trees.has(k)) trees.set(k, []); trees.get(k).push(s); }
      return h('div', { class: 'trees' }, [...trees.values()].map(x => win((f.q ? weaponName(x[0]) + ': ' : '') + (x[0].subclass || 'General'), x.slice().sort(order).map(s => skillCard(s, draw)))));
    };
    const draw = () => {
      $('tip').hidden = true;
      const q = f.q.toLowerCase(), mine = D.skills.filter(s => s.weapon === f.weapon), subs = [...new Set(mine.map(s => s.subclass))];
      const hits = q ? D.skills.filter(s => [s.name, weaponName(s), s.subclass, ...Object.values(s.ranks || {}).map(r => r && r.tooltip)].join(' ').toLowerCase().includes(q)) : [];
      const tabs = h('div', { class: 'weapons' }, withSkills.map(w => h('button', { 'aria-pressed': String(!q && f.weapon === w.id), onclick: () => { f.weapon = w.id; f.q = search.value = ''; f.sel = null; draw(); } }, h('span', { class: 'wn' }, icon(w), h('span', { class: 'serif' }, w.name)),
        h('span', { class: 'meter' }, h('strong', {}, String(points(w.id))), h('span', { class: 'track' }, h('span', { style: `width:${Math.min(100, points(w.id) / max * 100)}%` }))))));
      const body = !D.skills.length ? h('p', { class: 'empty-note' }, 'No skills are recorded yet.') : q ? (hits.length ? cards(hits) : h('p', { class: 'empty-note' }, 'No skills match that search.')) : f.all ? cards(mine) : h('div', { class: 'skillpage' }, win('Skills', tree(subs), { cls: 'skillwin' }), detail());
      const y = scrollY;
      out.replaceChildren(tabs, h('p', { class: 'small muted hint' }, q ? `${hits.length} of ${D.skills.length} skills match. ` : '', 'Rank 1 and rank 25 numbers are worked out from the unranked in-game tooltip plus its gain per point. Numbers that change with rank are gold. A skill with 150% Physical Damage hits for 1.5 times your Physical AP, before the enemy\'s defense.'), body);
      scrollTo(0, y);
    };
    draw();
    return h('div', {}, h('div', { class: 'filters', style: 'align-items:center' }, search, h('label', {}, h('input', { type: 'checkbox', checked: f.all, onchange: e => { f.all = e.target.checked; draw(); } }), ' Show every tooltip at once')), out);
  }

  /* ---------- sets and data tabs ---------- */
  function setsView() {
    const f = ui.sets, box = h('div', { class: 'setgrid' });
    const draw = () => {
      const q = f.q.toLowerCase(), hits = D.sets.filter(s => (!f.rarity || s.rarity === f.rarity) && (!q || JSON.stringify([s.name, s.bonuses]).toLowerCase().includes(q)));
      box.replaceChildren(...hits.map(s => win(s.name + ' Set', [bonusRows(s, 99), problems(knownOf('set', s.id)), more(s), sources(s)], { tag: 'article' })));
      if (!hits.length) box.append(h('p', { class: 'empty-note' }, D.sets.length ? 'No sets match these filters.' : 'No set effects are recorded yet.'));
    };
    draw();
    return h('div', {}, h('div', { class: 'filters' }, h('input', { type: 'search', value: f.q, placeholder: 'Search sets and effects', 'aria-label': 'Search sets', oninput: e => { f.q = e.target.value; draw(); } }),
      D.sets.some(s => RARITY.includes(s.rarity)) && select('Rarity', [['', 'All rarities'], ...RARITY.filter(r => D.sets.some(s => s.rarity === r)).map(r => [r, cap(r)])], f.rarity, v => { f.rarity = v; draw(); })), box);
  }
  const formulaDate = f => { const d = (f.sources || []).map(x => x.date).filter(Boolean).sort().pop(); return f.status === 'official' || f.status === 'community' ? (d ? day(d) : 'checked ' + day(D.meta.updated)) : 'checked ' + day(D.meta.updated); };
  function dataView() {
    const kinds = [['Skills', D.skills], ['Items', D.items], ['Sets', D.sets], ['Stats', D.stats], ['Attributes', D.attributes], ['Power and skill stones', D.stones], ['Food', D.consumables], ['Weapons', D.weapons]];
    const flagged = [...D.skills, ...D.items, ...D.sets, ...D.stones, ...D.stats].filter(x => (x.issues || []).length || (x.conflicts || []).length);
    const withBoth = D.skills.filter(s => s.ranks && s.ranks[1] && s.ranks[1].tooltip && s.ranks[25] && s.ranks[25].tooltip).length;
    return h('div', { class: 'col' }, h('section', { class: 'win flat' }, h('div', { class: 'panel-head' }, h('h2', {}, 'What the planner knows'), h('span', { class: 'muted small' }, [D.meta.gamePatch && 'Game patch ' + D.meta.gamePatch, D.meta.updated && 'Data updated ' + D.meta.updated].filter(Boolean).join(' · '))),
      h('div', { class: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, ['', 'Recorded', ...Object.values(STATUS)].map(t => h('th', {}, t)))), h('tbody', {}, kinds.map(([n, l]) => h('tr', {}, h('td', {}, n), h('td', {}, String(l.length)), Object.keys(STATUS).map(s => h('td', {}, String(l.filter(x => x.status === s).length)))))))),
      h('p', { class: 'small muted', style: 'margin-top:10px' }, `${withBoth} of ${D.skills.length} skills have both rank 1 and rank 25 tooltips.`),
      D.meta.weaponSkillPoints && h('p', { class: 'small muted' }, 'Skill points: ' + D.meta.weaponSkillPoints), (D.meta.notes || []).length > 0 && h('ul', { class: 'plain small', style: 'margin-top:10px' }, D.meta.notes.map(n => h('li', {}, n)))),
      h('section', { class: 'win flat' }, h('div', { class: 'panel-head' }, h('h2', {}, 'How stats are calculated')), D.formulas.length ? h('ul', { class: 'plain' }, D.formulas.filter(f => !/^OBSOLETE/.test(f.text)).map(f => h('li', {}, f.text, ' ', statusTag(f.status), h('span', { class: 'small muted' }, ' ' + formulaDate(f)), f.note && h('div', { class: 'small muted' }, f.note)))) : h('p', { class: 'muted' }, 'No formulas are confirmed yet. Totals add up each source, and percent bonuses to a stat are added together before they multiply it.')),
      h('section', { class: 'win flat' }, h('div', { class: 'panel-head' }, h('h2', {}, 'Tooltip problems and conflicts')), flagged.length ? flagged.map(x => h('div', { class: 'group' }, h('h3', { style: 'color:inherit' }, x.name), flags(x))) : h('p', { class: 'muted' }, 'None recorded.')),
      D.stones.length > 0 && h('section', { class: 'win flat' }, h('div', { class: 'panel-head' }, h('h2', {}, 'Stones')), h('div', { class: 'scroll' }, h('table', {}, h('tbody', {}, D.stones.map(s => h('tr', {}, h('td', {}, s.name), h('td', {}, s.tier || ''), h('td', {}, s.kind === 'power-stone' ? (Object.entries(s.stats || {}).map(([k, v]) => `${statDef(k).name} ${fmt(k, v, true)}`).join(', ') || 'Value not recorded') : s.text || ''), h('td', {}, statusTag(s.status)))))))));
  }

  /* ---------- frame ---------- */
  const jump = (weapon, sel) => { Object.assign(ui.skill, { weapon, sel: sel || null, q: '', all: false }); go('skills'); };
  /* Every known tooltip problem, by weapon. Used on the Start Here page and under the planner. */
  function problemGrid() {
    const issues = D.weapons.map(w => [w, D.skills.filter(s => s.weapon === w.id && knownOf('skill', s.id).length)]).filter(([, l]) => l.length);
    return h('div', { class: 'pgrid' }, issues.map(([w, l]) => h('div', {}, h('h3', {}, w.name), l.map(s => h('div', { class: 'pitem' }, h('button', { class: 'bare link', onclick: () => jump(w.id, s.id) }, s.name), knownOf('skill', s.id).map(p => h('div', { class: 'small' }, kindTag(p), ' ', p.text)))))),
          h('div', {}, h('h3', {}, 'Sets'), D.sets.filter(s => knownOf('set', s.id).length).map(s => h('div', { class: 'pitem' }, h('button', { class: 'bare link', onclick: () => { ui.sets.q = s.name; go('sets'); } }, s.name), knownOf('set', s.id).map(p => h('div', { class: 'small' }, kindTag(p), ' ', p.text))))),
          h('div', {}, h('h3', {}, 'All skills'), (G.known.general || []).map(p => h('div', { class: 'pitem small' }, kindTag(p), ' ', p.text))));
  }
  const knownBugs = () => win('Known Bugs', [
    h('h3', { class: 'gold' }, 'In this planner'), h('p', { class: 'small muted' }, 'Last checked ' + day(D.meta.updated) + '.'), h('ul', { class: 'plain buglist' }, G.planner.map(t => h('li', {}, t))),
    h('p', { class: 'small muted' }, 'Found something else? ', h('a', { href: 'https://github.com/KornoticTheEnd/quinfall-planner/issues', target: '_blank', rel: 'noopener noreferrer' }, 'Report it on GitHub'), '.'),
    rule(), h('h3', { class: 'gold' }, 'In the game\'s own tooltips'), h('p', { class: 'small muted' }, 'Where a tooltip and a patch note differ, nobody has tested which one is right. Dates are those of the patch or the player\'s post. "Checked" is the day we looked at it ourselves.'), problemGrid()], { cls: 'bugs' });
  function startView() {
    const topic = id => G.topics.find(t => t.id === id), crit = ((RAW.stats || {}).weaponBaseCritMultiplier || {}).values || {};
    const entry = id => { const t = topic(id); return t && h('div', { class: 'term' }, h('h3', {}, t.name), h('p', {}, t.text)); };
    const statRow = id => h('tr', {}, h('td', { class: 'serif nowrap' }, statDef(id).name), h('td', {}, G.plain[id], knownOf('stat', id).map(p => h('div', { class: 'small muted' }, kindTag(p), ' ', p.text))));
    const flat = SHEET.flat(2), listed = ['hp', 'mp', ...flat.filter(x => x !== 'armor-weight' && x !== 'grade')].filter(x => G.plain[x]);
    return h('div', { class: 'start' },
      win('Start Here', [h('p', {}, 'This planner lets you try gear, skills and sets before you spend anything in the game. All numbers are for level 100 characters, so a new character will see smaller ones.'),
        h('ol', { class: 'steps' }, G.steps.map(t => h('li', {}, t))),
        h('div', { class: 'filters' }, h('button', { class: 'primary', onclick: () => go('optimize') }, 'Get a suggested setup'), h('button', { onclick: () => go('build') }, 'Plan gear'), h('button', { onclick: () => go('skills') }, 'Look at skills'), h('button', { onclick: () => go('sets') }, 'Compare sets'))]),
      win('Choosing a weapon', [h('p', { class: 'muted' }, 'Every weapon has two subclasses, and you use one of them at a time. Select a weapon to read its skills.'),
        h('div', { class: 'wgrid' }, D.weapons.map(w => h('div', { class: 'frame wcard' }, h('button', { class: 'bare wn', onclick: () => jump(w.id) }, icon(w), h('span', {}, h('span', { class: 'serif gold' }, w.name), h('br'), h('span', { class: 'small muted' }, `${cap(w.scaling)}, starts at ${crit[w.id]}% critical damage`))),
          (w.subclasses || []).map(x => h('p', {}, h('b', {}, x.name + ': '), G.subclasses[x.name]))))) ]),
      win('Gear and character', h('div', { class: 'tgrid' }, ['attributes', 'armor-type', 'grade', 'enhancement', 'talisman', 'power-stone'].map(entry))),
      win('Skills and combat', h('div', { class: 'tgrid' }, ['rank', 'subclass', 'skill-stone', 'cooldown', 'shield', 'dodge', 'potions', 'pve-pvp'].map(entry))),
      win('What each stat does', h('div', { class: 'scroll' }, h('table', {}, h('tbody', {}, listed.map(statRow))))),
      win('Words used in skill texts', h('div', { class: 'tgrid' }, G.words.map(([n, , t]) => h('div', { class: 'term' }, h('h3', {}, n), h('p', {}, cap(t) + '.'))))),
      win('All known tooltip problems', [h('p', { class: 'muted' }, 'The same notes appear at the end of each tooltip. Where a tooltip and a patch note differ, nobody has tested which one is right. Dates are those of the patch or the player\'s post. "Checked" is the day we looked at it ourselves.'),
        h('div', { class: 'legend small' }, [['official', 'from the developers'], ['player', 'reported by players, not confirmed'], ['tooltip', 'the text contradicts itself'], ['analysis', 'not clear from any source']].map(([k, t]) => h('span', {}, h('span', { class: 'k ' + k }, KIND[k]), ' ' + t))),
        problemGrid()]));
  }
  /* The worker guide is kept as simple Markdown in tools/workers-guide.md. */
  const isoDays = t => t.replace(/\b\d{4}-\d\d-\d\d\b/g, d => day(d).replace(/ /g, '\u00a0'));
  const inline = t => t.split(/(\*\*.+?\*\*|\[[^\]]+\]\(https:[^)\s]+\))/).map(p => {
    const link = /^\[([^\]]+)\]\((https:[^)]+)\)$/.exec(p);
    return link ? h('a', { href: link[2], target: '_blank', rel: 'noopener noreferrer' }, link[1]) : /^\*\*/.test(p) ? h('b', {}, isoDays(p.slice(2, -2))) : isoDays(p);
  });
  function blocks(text) {
    return text.trim().split(/\n\n+/).map(b => {
      const lines = b.split('\n'), cells = l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      if (b[0] === '|') return h('div', { class: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, cells(lines[0]).map(c => h('th', {}, c)))), h('tbody', {}, lines.slice(2).map(l => h('tr', {}, cells(l).map(c => h('td', {}, inline(c))))))));
      if (/^- /.test(b)) return h('ul', { class: 'plain buglist' }, lines.map(l => h('li', {}, inline(l.slice(2)))));
      if (/^1\. /.test(b)) return h('ol', { class: 'steps' }, lines.map(l => h('li', {}, inline(l.replace(/^\d+\. /, '')))));
      return h('p', {}, inline(b));
    });
  }
  const workersView = () => h('div', { class: 'start' }, ((RAW.workers || {}).text || '').split(/^## /m).filter(Boolean).map(s => { const n = s.indexOf('\n'); return win(s.slice(0, n), blocks(s.slice(n))); }));
  function earlyView() {
    const X = RAW.early || {}, steam = g => g && (/^https:/.test(g) ? g : 'https://store.steampowered.com/news/app/2294660/view/' + g), checked = 'checked ' + day(X.checked);
    const sk = id => { const s = D.skillsById.get(id); return tip(h('button', { class: 'bare wn', onclick: () => jump(s.weapon, s.id) }, icon(s), h('span', {}, h('span', { class: 'link' }, s.name), h('br'), h('span', { class: 'small muted' }, `${weaponName(s)}, ${s.subclass}`))), () => skillTip(s), true); };
    const pct = n => fmtNum(Math.round(n)) + '%', power = n => h('div', { class: 'power' }, h('b', {}, String(Math.round(n))), h('i', { style: `width:${Math.max(2, n * .6)}px` }));
    const table = rows => h('div', { class: 'scroll' }, h('table', { class: 'etable' }, h('thead', {}, h('tr', {}, h('th', {}, 'Skill'), h('th', {}, 'Strength, rank 1'), h('th', {}, 'Strength, rank 25'), h('th', { class: 'wide' }, 'Damage per use'), h('th', { class: 'wide' }, 'Cooldown'), h('th', {}, 'Points before it'))),
      h('tbody', {}, rows.map(r => h('tr', {}, h('td', {}, sk(r.id), r.note && h('div', { class: 'small muted' }, cap(r.note))), h('td', {}, power(r.p1)), h('td', {}, power(r.p25)), h('td', { class: 'wide' }, r.d1 === r.d25 ? pct(r.d1) : `${pct(r.d1)} to ${pct(r.d25)}`), h('td', { class: 'wide' }, r.c1 === r.c25 ? r.c1 + ' s' : `${r.c1} s to ${r.c25} s`), h('td', {}, String(r.before)))))));
    const facts = l => h('div', { class: 'tgrid' }, l.map(([t, x]) => h('div', { class: 'term' }, h('h3', {}, t), h('p', {}, x))));
    const rows = X.rows || [], top = (f, n) => [...rows].sort((a, b) => f(b) - f(a)).slice(0, n);
    return h('div', { class: 'start' },
      win('Early Gains', [h('p', {}, 'What gives the most for the least on a fresh server. Made for the free-to-play relaunch, The Quinfall: Chronicles, which has no date yet.'),
        h('p', { class: 'muted' }, 'Numbers come from game version ' + D.meta.gamePatch + '. The relaunch may change them, so read the tooltips again on the first day.'), h('ol', { class: 'steps' }, X.steps.map(t => h('li', {}, t)))]),
      win('Good first picks', [h('p', { class: 'muted' }, 'Chosen from the numbers below for playing alone against monsters. Nobody has tested them on the new server.'),
        h('div', { class: 'pickrow' }, X.picks.map(([w, sub, t]) => h('div', { class: 'frame wcard' }, h('button', { class: 'bare wn', onclick: () => jump(w) }, icon(D.weaponsById.get(w)), h('span', {}, h('span', { class: 'serif gold' }, sub), h('br'), h('span', { class: 'small muted' }, D.weaponsById.get(w).name))), h('p', {}, t))))]),
      win('Skills that grow the most', [h('p', {}, 'These gain the most damage from rank 1 to rank 25. Put your points here first.'), table(top(r => r.p25 - r.p1, 10)),
        h('p', { class: 'small muted' }, 'Strength compares damage to one monster per second of cooldown, with weapons of the same Grade. The best skill is 100. It counts monster bonuses, cooldowns that get shorter and how much attack each weapon gives. It leaves out passives, critical hits, enemy defense and casting time, so use it as a guide. Ultimates are left out, except one with a 15 s cooldown.')]),
      win('Strong from rank 1', [h('p', {}, 'One point is enough to make these worth using.'), table(top(r => r.p1, 8))]),
      win('More damage against monsters', facts(X.pve)),
      win('Strong self-healing', [h('div', { class: 'scroll' }, h('table', { class: 'etable' }, h('tbody', {}, X.heal.map(([id, t]) => h('tr', {}, h('td', {}, sk(id)), h('td', {}, t)))))), h('p', { class: 'small muted' }, X.healTips)]),
      win('Fresh server: announced for the relaunch', [h('p', { class: 'small muted' }, 'From the ', h('a', { href: steam('476982216526662765'), target: '_blank', rel: 'noopener noreferrer' }, 'developers\' announcement'), ' of 29 Dec 2026. The plans can still change.'),
        h('div', { class: 'tgrid' }, X.relaunch.map(([t, x, u]) => h('div', { class: 'term' }, h('h3', {}, t), h('p', {}, x, u && [' ', h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, 'Price source')]))))]),
      win('Fresh server: works in the game today', [h('p', { class: 'small muted' }, 'True in the current version. The early game and almost all rewards are being reworked, so check these again after the relaunch.'),
        h('div', { class: 'tgrid' }, X.now.map(([d, t, x, g]) => h('div', { class: 'term' }, h('h3', {}, t), h('p', {}, x), h('a', { class: 'small', href: steam(g), target: '_blank', rel: 'noopener noreferrer' }, 'Patch notes, ' + day(d)))))]),
      win('Known problems and unclear points', h('ul', { class: 'plain buglist' }, [
        'We don\'t know if the one-week EXP boost for new accounts will exist on the new server.',
        'It is not announced whether skills, food, cards or stones will be rebalanced for the relaunch.',
        'The early Grade and level of gear on the new server are unknown. All strength numbers use level 100 weapons.',
        'Skills that lower a monster\'s defense may help only the player who used them, according to one player report of 4 Dec 2026.'].map(t => h('li', {}, t, ' ', h('span', { class: 'small muted' }, '(' + checked + ')'))))));
  }
  /* ---------- optimizer tab ---------- */
  const O = window.QuinfallOptimizer;
  const GOAL = {
    damage: ['PvE damage', 'Kill monsters as fast as possible.', 'damage'],
    balanced: ['Balanced', 'Good damage and hard to kill. A safe choice for playing alone.', 'overall'],
    tank: ['Tankiness', 'Survive as long as possible.', 'toughness'],
    healing: ['Healing', 'Heal more with the healing this weapon has.', 'healing']
  };
  const HEAL = {
    mana: ['healing', 'Hierophant healing and shields grow with maximum Mana, not with Magic AP. So this setup collects Mana and Healing Multiplier. It is for the Hierophant side only, whose skills deal no damage.'],
    shield: ['shield size', 'War Hammer does not heal. It protects itself with shields, and most of them grow with maximum HP, so this setup collects HP.'],
    regen: ['HP Regeneration', 'We know of no healing skill for this weapon, so this setup collects HP Regeneration instead.'],
    steal: ['damage and healing', 'This weapon heals you for a share of the damage it deals. More damage is more healing, so this is the PvE damage setup.']
  };
  function optimizeView() {
    const c = store.current, own = E.mainWeapon(D, c), mine = own && D.weaponsById.has(own) ? own : null;
    const f = ui.opt = ui.opt || { weapon: mine || D.weapons[0].id, goal: 'damage', gear: mine ? 'keep' : 'new', grade: 240, plus: 0, tier: 't1' };
    if (f.gear === 'keep' && !mine) f.gear = 'new';
    if (f.gear === 'keep') f.weapon = mine;
    const keep = f.gear === 'keep' ? c : null, set = (k, v) => { f[k] = v; render(); }, magic = D.weaponsById.get(f.weapon).scaling === 'magic';
    const opts = { weapon: f.weapon, goal: f.goal, grade: f.grade, plus: f.plus, tier: f.tier, keep }, r = O.optimize(E, D, opts), heal = HEAL[r.heal];
    const unit = f.goal === 'healing' ? heal[0] : GOAL[f.goal][2], after = E.compute(D, r.build).totals, before = keep && E.compute(D, c).totals;
    const better = keep ? (r.value / O.rate(E, D, c, opts) - 1) * 100 : 0;
    const gain = g => h('span', { class: 'gain' + (g < .5 ? ' muted' : '') }, g < .5 ? 'extra' : `+${fmtNum(g < 10 ? Math.round(g * 10) / 10 : Math.round(g))}% ${unit}`);
    const row = (left, sub, g) => h('div', { class: 'orow' }, h('div', { class: 'grow' }, h('div', { class: 'serif' }, left), sub && h('div', { class: 'small muted' }, sub)), gain(g));
    const listStats = o => Object.entries(o).map(([k, v]) => `${statDef(k).name.replace(/ %$/, '')} ${fmt(k, v, true)}`).join(', ');
    const armorSub = { heavy: 'Wear Heavy pieces in all four armor slots.', light: 'Wear Light pieces in all four armor slots.', robe: 'Wear Robe pieces in all four armor slots.' }[r.armorType];
    const mixed = r.outfit && new Set(r.outfit).size > 1, slotNames = ['Helmet', 'Armor', 'Gauntlet', 'Boots'];
    const steps = [
      win('1. Attributes', [r.attrs.map(a => row(`${a.attribute.name}: ${a.points} points`, a.gain < .5 ? 'Left over. Adds little to this goal, so it goes where it still helps you.' : listStats(Object.fromEntries(Object.entries(a.attribute.perPoint).filter(([k]) => /^[a-z]+(-[a-z]+)?-percent$/.test(k) && !/regeneration/.test(k)).map(([k, v]) => [k, v * a.points]))), a.gain)), h('p', { class: 'small muted' }, 'You have 200 points at level 100. Steps of 10 are compared.')]),
      win('2. Sets', [r.sets.map(x => tip(row(`${x.set.name}: ${x.count} pieces`, (x.set.bonuses || []).filter(b => b.pieces <= x.count).map(b => listStats(b.stats)).join(', '), x.gain), () => [h('div', { class: 'setname' }, x.set.name + ' Set'), bonusRows(x.set, x.count)])), h('p', { class: 'small muted' }, 'A Talisman puts a piece into a set. It does not matter which pieces you use.')]),
      win('3. Power Stones', [r.stones.map(x => row(`${x.count} \u00d7 ${stoneShort(x.stone)} ${x.stone.tier}`, listStats(x.stone.stats) + ' each, before the + level of the item' + (x.stone.status === 'unverified' ? ' (calculated from another tier)' : ''), x.gain)), h('p', { class: 'small muted' }, 'A piece holds 3 stones, and only one of each type. ' + (r.stones.every(x => x.count === r.pieces) ? 'Put these three in every piece.' : 'Open the result in Build to see which stone goes where.'))]),
      win('4. Power Cards', [r.cards.map(x => row(x.card.name, listStats(x.card.stats), x.gain)), h('p', { class: 'small muted' }, 'These are the best ones we have seen. Use a lower tier of the same card until you find them.')]),
      win('5. Armor type', [h('div', { class: 'orow' }, h('div', { class: 'grow' }, h('div', { class: 'serif' }, r.armorType ? cap(r.armorType) : 'None'), h('div', { class: 'small muted' }, keep ? 'From the armor you wear now. Choose "New level 100 gear" to compare armor types.' : mixed ? r.outfit.map((t, i) => `${slotNames[i]}: ${cap(t)}`).join(', ') : armorSub))),
        r.rival && h('p', { class: 'small muted' }, `${cap(r.rival.type)} is next best, with ${r.rival.less < .5 ? 'almost the same' : fmtNum(Math.round(r.rival.less)) + '% less'} ${unit}.`)])];
    const SHOW = ['hp', 'mp', magic ? 'magic-ap' : 'physical-ap', 'physical-dp', 'magic-dp', 'critical-hit-chance', 'critical-damage-multiplier', 'healing-multiplier', 'hp-regeneration'], floor = (t, k) => Math.floor((t[k] || { value: 0 }).value);
    /* Defense is the one guess that could change a tank setup, so show what other guesses would give. */
    const describe = x => [x.attrs.map(a => `${a.attribute.name} ${a.points}`).join(', '), x.sets.filter(s => s.gain >= .5).map(s => `${s.set.name} ${s.count}`).join(', '), x.stones.map(s => `${s.count} ${stoneShort(s.stone)}`).join(', ')].join('. ');
    const other = ['tank', 'balanced'].includes(f.goal) ? [[0, 'If defense did nothing'], [1, 'If defense were worth as much as HP']].map(([d, t]) => { const x = O.optimize(E, D, Object.assign({}, opts, { defense: d })); return describe(x) === describe(r) ? `${t}: the same setup.` : `${t}: ${describe(x)}.`; }) : [];
    const unsure = [
      ['damage', 'balanced'].includes(f.goal) || f.goal === 'healing' && r.heal === 'steal' ? 'A critical hit is counted as your normal hit times Critical Damage Multiplier. We have not tested this in a fight.' : null,
      ['tank', 'balanced'].includes(f.goal) ? 'How much defense (DP) lowers damage is unknown. Here 1% more defense counts half as much as 1% more HP.' : null,
      ...other,
      f.goal === 'tank' ? 'Critical Defense Chance and Evasion are not counted, because nobody knows what they do exactly. Sovereign\'s Legacy may be better than shown.' : null,
      f.goal === 'healing' && r.heal === 'mana' ? 'We take it that Healing Multiplier raises all of these heals. The game does not say how they combine.' : null,
      f.goal === 'damage' ? 'Your skills are not part of this, and some work better with more critical chance or HP.' : null,
      'Two cards of the same kind have not been tested, so two different ones are suggested.',
      'Evasion stones have no known value, so they are never suggested. Food is not suggested either, because we don\'t know how it stacks.'].filter(Boolean);
    const healers = ((RAW.early || {}).heal || []).filter(([id]) => (D.skillsById.get(id) || {}).weapon === f.weapon);
    const use = () => { const b = E.cleanBuild(r.build); if (!keep) { b.name = `${D.weaponsById.get(f.weapon).name}, ${GOAL[f.goal][0]}`; if (mine === f.weapon) b.skills = JSON.parse(JSON.stringify(c.skills)); } else b.name = (c.name.replace(/ \(optimized\)$/, '') + ' (optimized)').slice(0, 80); swap(b); toast('Opened in Build. Your earlier build is under Builds.'); };
    return h('div', { class: 'start' },
      win('Build optimizer', [h('p', {}, 'Pick a weapon and what you want to be good at. The planner then compares the attributes, sets, Power Stones, cards and armor types it knows, and shows the strongest mix.'),
        mine && h('div', { class: 'seg', role: 'group', 'aria-label': 'Gear to use' }, [['keep', 'My gear from the Build tab'], ['new', 'New level 100 gear']].map(([k, t]) => h('button', { 'aria-pressed': String(f.gear === k), onclick: () => set('gear', k) }, t))),
        h('div', { class: 'fields' }, keep ? h('p', { class: 'muted' }, `Keeps your items, their Grade and + level. Weapon: ${D.weaponsById.get(f.weapon).name}.`) : [h('label', {}, 'Weapon', select('Weapon', D.weapons.map(w => [w.id, w.name]), f.weapon, v => set('weapon', v))),
            numField('Gear Grade', f.grade, v => set('grade', Math.min(E.MAX_GRADE, Math.max(E.MIN_GRADE, Math.floor(v)))), { min: E.MIN_GRADE, max: E.MAX_GRADE }),
            h('label', {}, 'Enhancement', select('Enhancement', [[0, '+0'], ...Object.keys(D.plus).map(Number).sort((a, b) => a - b).map(p => [p, '+' + p])], f.plus, v => set('plus', +v)))],
          h('label', {}, 'Power Stones', select('Power Stones', [['t1', 'Tier 1'], ['t2', 'Tier 2'], ['t3', 'Tier 3']], f.tier, v => set('tier', v)))),
        h('div', { class: 'goals', role: 'group', 'aria-label': 'Goal' }, Object.entries(GOAL).map(([k, [n, t]]) => h('button', { 'aria-pressed': String(f.goal === k), onclick: () => set('goal', k) }, h('span', { class: 'serif' }, n), h('span', { class: 'small muted' }, t))))]),
      f.goal === 'healing' && win('How this weapon heals', [h('p', {}, heal[1]), healers.length > 0 && h('div', { class: 'scroll' }, h('table', { class: 'etable' }, h('tbody', {}, healers.map(([id, t]) => { const s = D.skillsById.get(id); return h('tr', {}, h('td', {}, tip(h('button', { class: 'bare wn', onclick: () => jump(s.weapon, s.id) }, icon(s), h('span', { class: 'link' }, s.name)), () => skillTip(s), true)), h('td', {}, t)); }))))]),
      win('Suggested setup', [
        keep && h('p', {}, better < .5 ? 'Your build is already as good as the optimizer can make it for this goal.' : h('span', {}, 'Compared with your build now: ', h('strong', { class: 'up' }, `+${fmtNum(Math.round(better))}% ${unit}`))),
        h('p', { class: 'small muted' }, 'The green number is how much each part adds to your goal, so start with the biggest ones. "Extra" means it only helps in other ways.'),
        h('div', { class: 'ogrid' }, steps),
        h('button', { class: 'primary', onclick: use }, 'Open this setup in Build')]),
      win('Your stats with it', [before && floor(after, 'hp') < floor(before, 'hp') * .9 && h('p', { class: 'small muted' }, 'This setup gives up HP for the goal. Choose Balanced if you die too often.'), h('div', { class: 'ostats' }, SHOW.map(k => tip(h('div', { class: 'orow' }, h('span', { class: 'grow' }, statDef(k).name), before && floor(before, k) !== floor(after, k) && h('span', { class: 'small muted' }, fmt(k, floor(before, k)) + ' to'), h('strong', {}, fmt(k, floor(after, k)))), () => statTip(k))))]),
      win('What we had to guess', h('ul', { class: 'plain buglist' }, unsure.map(t => h('li', {}, t, ' ', h('span', { class: 'small muted' }, `(checked ${day(D.meta.updated)})`))))));
  }

  const TABS = { start: ['Start Here', startView], early: ['Early Gains', earlyView], build: ['Build', buildView], optimize: ['Optimizer', optimizeView], skills: ['Skills', skillsView], sets: ['Sets', setsView], workers: ['Workers', workersView], data: ['Data', dataView] };
  function go(t) { ui.tab = t; render(); scrollTo(0, 0); }
  function codeDialog() {
    const area = h('textarea', { 'aria-label': 'Build code' }); area.value = E.encode(store.current);
    dialog('Share or load a build', [h('p', { class: 'muted', style: 'margin-bottom:10px' }, 'Copy this code to share the build, or paste another code here and load it.'), area], [
      h('button', { onclick: async () => { try { await navigator.clipboard.writeText(area.value); toast('Build code copied'); } catch (e) { area.select(); toast('Press Ctrl+C to copy the selected code'); } } }, 'Copy code'),
      h('button', { class: 'primary', onclick: () => { try { const b = E.decode(area.value); $('dialog').close(); swap(b); toast('Loaded ' + b.name); } catch (e) { toast(e.message); } } }, 'Load code')]);
  }
  function tools() {
    const c = store.current;
    $('buildTools').replaceChildren(
      h('input', { type: 'text', value: c.name, 'aria-label': 'Build name', maxlength: 80, onchange: e => change(b => { b.name = e.target.value.trim() || 'New build'; }) }),
      h('button', { class: 'primary', onclick: () => { const i = store.saved.findIndex(b => b.name === c.name), copy = E.cleanBuild(c); if (i >= 0) store.saved[i] = copy; else store.saved.push(copy); save(); render(); toast((i >= 0 ? 'Updated ' : 'Saved ') + c.name); } }, 'Save'),
      h('button', { onclick: buildsDialog }, `Builds (${store.saved.length})`), h('button', { onclick: codeDialog }, 'Share code'));
  }
  /* Replacing the build on screen keeps the old one, so nothing unsaved is lost by a wrong click. */
  function swap(next) { ui.previous = store.current; ui.undo = null; if (ui.tab !== 'skills') ui.tab = 'build'; change(() => { store.current = fixStones(next); }); }
  function buildsDialog() {
    dialog('Your builds', store.saved.length ? h('div', { class: 'picklist' }, store.saved.map(b => h('div', { class: 'slot' }, h('button', { class: 'grow', onclick: () => { $('dialog').close(); swap(E.cleanBuild(b)); toast('Loaded ' + b.name); } }, b.name),
      h('button', { style: 'width:auto', onclick: () => { ui.deleted = b; store.saved = store.saved.filter(x => x !== b); save(); render(); buildsDialog(); } }, 'Delete')))) : h('p', { class: 'muted' }, 'No saved builds yet. Name your build at the top and select Save.'),
      [ui.deleted && h('button', { onclick: () => { store.saved.push(ui.deleted); ui.deleted = null; save(); render(); buildsDialog(); } }, 'Undo delete'),
      ui.previous && h('button', { onclick: () => { const b = ui.previous; $('dialog').close(); swap(b); } }, 'Back to previous build'),
      h('button', { class: 'primary', onclick: () => { $('dialog').close(); swap(E.emptyBuild()); } }, 'New build')]);
  }
  function render() {
    $('tip').hidden = true;
    $('tabs').replaceChildren(...Object.entries(TABS).map(([k, [n]]) => h('button', { role: 'tab', 'aria-selected': String(ui.tab === k), onclick: () => go(k) }, n)));
    tools();
    $('banner').replaceChildren(...(D.meta.placeholder ? [h('div', { class: 'banner' }, 'Sample data: every name and number here is made up for testing. None of it comes from The Quinfall.')] : []));
    $('view').replaceChildren(TABS[ui.tab][1]());
  }
  render();

  /* Online only: when a newer version is out, load it. Phones often reopen an old page from memory, so this also runs on return. The build is already saved. */
  const mine = (document.querySelector('meta[name=version]') || {}).content;
  if (mine) $('version').textContent = 'Version ' + mine + '.';
  async function checkVersion() {
    if (!mine || !/^http/.test(location.protocol) || $('dialog').open) return;
    try {
      const r = await fetch('version.txt?t=' + Date.now(), { cache: 'no-store' }), latest = r.ok ? (await r.text()).trim() : '';
      if (!/^[0-9a-f]{8}$/.test(latest) || latest === mine || sessionStorage.getItem('quinfall-tried') === latest) return;
      sessionStorage.setItem('quinfall-tried', latest);
      await fetch(location.pathname, { cache: 'reload' });
      location.reload();
    } catch (e) { /* offline: keep the page as it is */ }
  }
  checkVersion();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVersion(); });
  addEventListener('pageshow', e => { if (e.persisted) checkVersion(); });
})();
