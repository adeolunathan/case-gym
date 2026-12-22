/* Case business gym: app logic. Content lives in s1.js and s2.js; generated drills in gen.js. */
{
const $ = s => document.querySelector(s);
const main = $('#main');
const H = self.GH, GEN = self.GEN || {};
const {pk, shuffle} = H;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const secs = ms => (ms / 1000).toFixed(1) + ' s';
const ST = self.ST || [];
const SK = (self.SKILLS || []).slice().sort((a, b) => a.st - b.st);
const byId = Object.fromEntries(SK.map(s => [s.id, s]));
const GYM = 'https://claude.ai/artifact/WRi1AAZSTpPecpXr9kLz5u';
const LT = 'ABCDEFGH';

/* ---------- Content: written questions, sort facts and generated drills ---------- */
for (const s of SK) {
  s.pool = (s.items || []).map(x => Object.assign({s: s.id}, x));
  (s.sorts || []).forEach((so, i) => so.f.forEach((f, j) => s.pool.push({s: s.id, id: `${s.id}-s${i}-${j}`, k: 'Sort it', fact: f[0], q: so.q, o: so.b.map(b => [b, '']), a: f[1], x: f[2], keep: 1})));
}
const itemById = {}; SK.forEach(s => s.pool.forEach(it => { itemById[it.id] = it; }));
const genOne = s => { const g = s.g || []; if (!g.length) return null;
  const tot = g.reduce((a, x) => a + (x[2] || 1), 0); let r = Math.random() * tot, pick = g[g.length - 1];
  for (const x of g) { r -= x[2] || 1; if (r <= 0) { pick = x; break; } }
  const it = GEN[pick[0]] && GEN[pick[0]](pick[1] || {}); return it ? Object.assign(it, {s: s.id, gen: pick[0]}) : null; };
const multi = it => Array.isArray(it.a);
const inst = it => { const n = it.o.length, ord = it.keep ? [...Array(n).keys()] : shuffle([...Array(n).keys()]);
  return Object.assign({}, it, {o: ord.map(i => it.o[i]), a: multi(it) ? it.a.map(i => ord.indexOf(i)).sort((x, y) => x - y) : ord.indexOf(it.a)}); };
const words = it => [it.p, it.q, it.fact, it.tree, ...it.o.map(o => o[0]), ...(it.t ? it.t.r.flat() : [])].filter(Boolean).join(' ').split(/\s+/).length;
/* Goal time grows with reading: about 5 words a second, plus time to work the numbers. */
const goal = it => Math.min(45, Math.max(10, Math.round(5 + words(it) / 5 + (it.gen ? 8 : 0) + (multi(it) ? 4 : 0))));
const kinds = s => { const c = {}; s.pool.forEach(it => { c[it.k] = (c[it.k] || 0) + 1; }); return c; };

/* ---------- Pieces: issue trees and tables ---------- */
const parseTree = src => { const L = String(src).split('\n').filter(l => l.trim()), root = {t: L[0].trim(), k: []}, st = [{d: 0, n: root}];
  for (const l of L.slice(1)) { const d = Math.max(1, Math.round(l.match(/^ */)[0].length / 2)), n = {t: l.trim(), k: []};
    while (st.length > 1 && st[st.length - 1].d >= d) st.pop(); st[st.length - 1].n.k.push(n); st.push({d, n}); }
  return root; };
const tnode = n => n.t === '?' ? '<span class="gap">?</span>' : esc(n.t);
const tlist = k => k.length ? `<ul>${k.map(n => `<li>${tnode(n)}${tlist(n.k)}</li>`).join('')}</ul>` : '';
const treeHTML = src => { const r = parseTree(src);
  return `<div class="tr"><span class="rt">${tnode(r)}</span><div class="cols">${r.k.map(c => `<div class="col"><b${c.t === '?' ? ' class="gap"' : ''}>${tnode(c)}</b>${tlist(c.k)}</div>`).join('')}</div></div>`; };
const tableHTML = t => { if (!t) return ''; const last = t.r[t.r.length - 1][0];
  return `<div class="dt${/^(Profit|Revenue|Total)/.test(last) ? ' tot' : ''}"><table><thead><tr>${t.h.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.r.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };

/* ---------- Progress ---------- */
const KEY = 'casebiz.v1';
const fresh = () => ({v: 1, updated: 0, sk: {}, n: {}, seen: {}, miss: [], best: {}, days: {}, read: {}});
let P = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) P = Object.assign(fresh(), s); } catch (e) {}
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());
const streak = () => { const d = new Date(); let n = 0; if (!((P.days[dkey(d)] || 0) >= 10)) d.setDate(d.getDate() - 1); while ((P.days[dkey(d)] || 0) >= 10) { n++; d.setDate(d.getDate() - 1); } return n; };
const LV = ['Not started', 'Learning', 'Accurate', 'Fast', 'Automatic'];
/* Each attempt is stored as time ÷ goal time, negative when wrong. */
const stat = id => { const a = (P.sk[id] || []).slice(-20), ok = a.filter(x => x > 0).sort((x, y) => x - y), len = a.length, acc = len ? ok.length / len : 0;
  const med = ok.length ? (ok.length % 2 ? ok[(ok.length - 1) / 2] : (ok[ok.length / 2 - 1] + ok[ok.length / 2]) / 2) : null;
  let lvl = len || P.read[id] ? 1 : 0; if (len >= 10 && acc >= .9) { lvl = 2; if (med <= 1) lvl = 3; if (len >= 20 && acc >= .95 && med <= .6) lvl = 4; }
  return {len, acc, med, lvl, n: P.n[id] || 0}; };
const rec = () => [2, 3, 4].map(L => SK.find(s => stat(s.id).lvl < L)).find(Boolean) || null;
const meter = l => `<span class="meter${l === 4 ? ' l4' : ''}" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</span>`;

let ref = null, writing = false, again = false, qt = 0;
const setSync = t => { const e = $('#sync'); if (e) e.textContent = t; };
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
function push() { if (!ref) return; if (writing) { again = true; return; } writing = true;
  Promise.resolve().then(() => ref.set(JSON.parse(JSON.stringify(P)))).then(() => setSync('Saved to your account'), () => setSync('Saved in this browser'))
    .finally(() => { writing = false; if (again) { again = false; push(); } }); }
function save() { P.updated = Date.now(); store(); clearTimeout(qt); qt = setTimeout(push, 1500); }
async function sync() {
  try {
    if (!window.claude || !window.claude.use) return;
    const db = await window.claude.use('db'); if (!db) return;
    const user = await window.claude.use('user'); const id = user && await user.id(); if (!id) return;
    const r = db.doc('data/users/' + id + '/progress');
    const snap = await Promise.race([r.get(), new Promise((_, j) => setTimeout(() => j(new Error('timeout')), 10000))]);
    ref = r;
    if (snap.exists) {
      const d = snap.data();
      if (d && d.v === 1 && (d.updated || 0) > (P.updated || 0)) {
        const L = P; P = Object.assign(fresh(), JSON.parse(JSON.stringify(d)));
        for (const k in L.best) P.best[k] = Math.max(P.best[k] || 0, L.best[k]);
        for (const k in L.days) P.days[k] = Math.max(P.days[k] || 0, L.days[k]);
        for (const k in L.read) P.read[k] = 1;
        store(); if (!R || R.done) render();
      } else if ((P.updated || 0) > ((d && d.updated) || 0)) push();
    } else if (!(snap.metadata && snap.metadata.fromCache) && P.updated > 0) push();
    setSync('Saved to your account');
  } catch (e) { setSync('Saved in this browser'); }
}

const strip = it => { const o = {}; for (const k of ['s', 'k', 'p', 't', 'tree', 'fact', 'q', 'o', 'a', 'x', 'keep', 'gen']) if (it[k] != null) o[k] = it[k]; return o; };
const missItem = m => m.id ? itemById[m.id] : m.g;
function record(it, ok, ms) {
  const r = Math.max(.01, Math.round(ms / (goal(it) * 1000) * 100) / 100), arr = P.sk[it.s] || (P.sk[it.s] = []);
  arr.push(ok ? r : -r); if (arr.length > 30) arr.splice(0, arr.length - 30);
  P.n[it.s] = (P.n[it.s] || 0) + 1;
  const d = today(); P.days[d] = (P.days[d] || 0) + 1;
  const ks = Object.keys(P.days).sort(); while (ks.length > 120) delete P.days[ks.shift()];
  if (it.id) P.seen[it.id] = Date.now();
  const key = it.id || it.q + '|' + (it.p || ''), i = P.miss.findIndex(m => m.key === key);
  if (ok) { if (i > -1) { P.miss[i].b++; if (P.miss[i].b >= 2) { P.miss.splice(i, 1); if (R) R.cleared = (R.cleared || 0) + 1; } } }
  else if (i > -1) P.miss[i].b = 0;
  else { P.miss.push(it.id ? {key, s: it.s, id: it.id, b: 0} : {key, s: it.s, g: strip(it), b: 0}); if (P.miss.length > 80) P.miss.shift(); }
  save();
}

/* ---------- Rounds ---------- */
let R = null, scope = 'all', raf = 0, guard = 0;
const SCOPES = [{k: 'all', name: 'Everything you’ve started'}].concat(ST.map((g, i) => ({k: 's' + i, name: 'Stage ' + (i + 1) + ': ' + g.name})));
const scopeName = k => (SCOPES.find(s => s.k === k) || SCOPES[0]).name;
const started = () => SK.filter(k => (P.sk[k.id] || []).length);
/* Unseen questions first, then the ones seen longest ago. */
const pickWritten = (s, n, avoid) => shuffle(s.pool.filter(it => !avoid.has(it.id))).sort((a, b) => (P.seen[a.id] || 0) - (P.seen[b.id] || 0)).slice(0, Math.max(0, n));
const anyQ = s => (Math.random() < .5 && (s.g || []).length) ? genOne(s) : (pickWritten(s, 1, new Set())[0] || genOne(s));
const cur = () => R.list[R.i];

function startTrain(id) {
  const s = byId[id], N = 10, list = [];
  const nG = (s.g || []).length ? Math.round(N * (s.gs != null ? s.gs : s.pool.length >= 14 ? .35 : .5)) : 0;
  const mb = P.miss.filter(m => m.s === id && missItem(m)).slice(0, 2).map(m => Object.assign({}, missItem(m), {mb: 1}));
  const avoid = new Set(mb.map(m => m.id).filter(Boolean));
  list.push(...pickWritten(s, N - nG - mb.length, avoid));
  while (list.length < N - mb.length) { const g = genOne(s); if (!g) break; list.push(g); }
  shuffle(list);
  mb.forEach((m, j) => list.splice(Math.min(list.length, [3, 7][j]), 0, m));
  const others = started().filter(k => k.id !== id);
  if (others.length) [5, 10].forEach(pos => { const it = anyQ(pk(others)); if (it) list.splice(Math.min(pos, list.length), 0, Object.assign({}, it, {rv: 1})); });
  R = {mode: 'train', sid: id, lv0: stat(id).lvl, list: list.map(inst), i: 0, res: [], sel: []}; begin();
}
function startReview() {
  const list = P.miss.map(missItem).filter(Boolean).slice(0, 12).map(inst); if (!list.length) return render();
  R = {mode: 'review', list, i: 0, res: [], sel: []}; begin();
}
const sprintPool = sc => sc === 'all' ? (started().length ? started() : SK.filter(k => k.st === 0)) : SK.filter(k => 's' + k.st === sc);
function startSprint() { R = {mode: 'sprint', scope, list: [], i: 0, res: [], sel: [], score: 0, end: Date.now() + 180000}; R.list.push(inst(anyQ(pk(sprintPool(scope))))); begin(); }
function begin() { cancelAnimationFrame(raf); R.t0 = performance.now(); scrollTo(0, 0); render(); }
function quit() { cancelAnimationFrame(raf); R = null; render(); }

function pick(i) {
  if (!R || R.done || R.fb) return; const it = cur(); if (i >= it.o.length) return;
  if (!multi(it)) return submit([i]);
  const j = R.sel.indexOf(i); if (j > -1) R.sel.splice(j, 1); else R.sel.push(i);
  document.querySelectorAll('#opts .opt').forEach((b, k) => b.setAttribute('aria-pressed', R.sel.includes(k)));
}
function check() { if (R && !R.fb && multi(cur()) && R.sel.length) submit(R.sel); }
function submit(sel) {
  if (!R || R.done || R.fb) return;
  const it = cur(), ms = performance.now() - R.t0, want = multi(it) ? it.a : [it.a], got = sel.slice().sort((a, b) => a - b);
  const ok = want.length === got.length && want.every((x, i) => x === got[i]);
  record(it, ok, ms);
  R.res[R.i] = {ok, ms, sel: got, fast: ok && ms <= goal(it) * 1000};
  R.fb = ok ? 'ok' : 'miss'; R.fbAt = performance.now();
  if (R.mode === 'sprint') { if (ok) R.score++; R.paused = Date.now(); }
  if (!ok && R.mode === 'train' && !it.retry) R.list.splice(Math.min(R.i + 4, R.list.length), 0, Object.assign(inst(it), {retry: 1, rv: 0, mb: 0}));
  paintFb();
}
/* Only a press of Next (button or Enter) moves on. Nothing advances on a timer. */
function next() {
  if (!R || R.done || !R.fb) return;
  if (performance.now() - (R.fbAt || 0) < 350) return;
  if (R.paused) { R.end += Date.now() - R.paused; R.paused = 0; }
  R.i++; R.fb = null; R.sel = [];
  if (R.mode === 'sprint') { if (Date.now() >= R.end) return finish(); if (R.i >= R.list.length) R.list.push(inst(anyQ(pk(sprintPool(R.scope))))); }
  else if (R.i >= R.list.length) return finish();
  R.t0 = performance.now(); scrollTo(0, 0); drawPlay();
}
function finish() {
  cancelAnimationFrame(raf); R.done = true; guard = Date.now() + 700;
  if (R.mode === 'sprint') { R.prev = P.best[R.scope] || 0; if (R.score > R.prev) P.best[R.scope] = R.score; save(); }
  scrollTo(0, 0); render();
}
function resume() {
  if (R.mode === 'sprint' && !R.fb && Date.now() >= R.end) return finish();
  if (R.fb && R.res[R.i]) { R.fbAt = 0; drawPlay(); paintFb(); return; }
  R.t0 = performance.now(); drawPlay();
}
function tick() {
  cancelAnimationFrame(raf); if (!R || R.done) return;
  if (R.mode === 'sprint') { const left = R.end - (R.paused || Date.now()), sl = Math.max(0, Math.ceil(left / 1000)), c = $('#clk');
    if (c) c.textContent = Math.floor(sl / 60) + ':' + String(sl % 60).padStart(2, '0'); if (left <= 0 && !R.fb) return finish(); }
  if (!R.fb) { const el = performance.now() - R.t0, G = goal(cur()) * 1000, f = $('#tbf'), t = $('#tt'), tb = $('#tb');
    if (f) f.style.width = Math.min(100, el / G * 100) + '%'; if (t) t.textContent = secs(el); if (tb) tb.classList.toggle('past', el > G); }
  raf = requestAnimationFrame(tick);
}

/* ---------- Drawing: play ---------- */
function drawDots() { const d = $('#dots'); if (!d) return;
  d.innerHTML = R.list.map((x, i) => { const r = R.res[i]; return `<i class="${r ? (r.ok ? 'f' : 'x') : i === R.i ? 'c' : ''}"></i>`; }).join(''); }
const qBody = it => it.fact ? `<p class="fact">${esc(it.fact)}</p><p class="qq">${esc(it.q)}</p>`
  : `${it.p ? `<p class="setup">${esc(it.p)}</p>` : ''}${tableHTML(it.t)}${it.tree ? treeHTML(it.tree) : ''}<p class="qq">${esc(it.q)}</p>`;
function drawPlay() {
  const it = cur(), s = byId[it.s], spr = R.mode === 'sprint', G = goal(it), m = multi(it);
  const title = spr ? 'Sprint' : R.mode === 'review' ? 'Misses review' : byId[R.sid].name;
  const tag = [`<b>${esc(it.k)}</b>`, (R.mode !== 'train' || it.rv) && s ? esc(s.name) : '', it.rv ? 'a quick review' : '', it.mb ? 'from your misses' : '', it.retry ? 'second try' : ''].filter(Boolean).join(' · ');
  main.innerHTML = `<div class="wrap play"><div class="col1">
    <div class="ptop"><div><b>${esc(title)}</b> <span class="muted">· ${spr ? R.score + ' right so far' : (R.i + 1) + ' of ' + R.list.length}</span></div>${spr ? '<span class="clock" id="clk"></span>' : ''}<button class="ghost sm" data-act="quit">Quit</button></div>
    ${spr ? '<div style="height:18px"></div>' : '<div class="dots" id="dots"></div>'}
    <p class="tag">${tag}</p>
    <div class="tb" id="tb"><div class="tbar"><i id="tbf"></i></div><span id="tt">0.0 s</span><small>goal ${G} s</small></div>
    ${qBody(it)}
    ${m ? '<p class="small muted" id="mh">Pick every one that applies, then press Check.</p>' : ''}
    <div id="vd"></div>
    <div class="opts" id="opts">${it.o.map((o, i) => `<button type="button" class="opt" data-act="pick" data-i="${i}" aria-pressed="false"><span class="lt">${LT[i]}</span><span class="ot">${esc(o[0])}</span></button>`).join('')}</div>
    ${m ? '<div class="row" style="margin-top:14px" id="chkrow"><button data-act="check" id="chk">Check</button></div>' : ''}
    <div class="fb" id="fb" aria-live="polite"></div>
    <p class="kb" id="kb">Keys: 1–${it.o.length} to pick${m ? ', Enter to check' : ''}, Esc to quit.</p>
  </div></div>`;
  drawDots(); tick();
}
/* The marker already says right or wrong, so drop a leading “Right.” from the reason. */
const whyText = w => { const t = String(w).replace(/^Right[.:]\s*/, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
function paintFb() {
  const it = cur(), r = R.res[R.i], box = $('#opts'), f = $('#fb'), v = $('#vd'); if (!box || !f) return;
  const want = multi(it) ? it.a : [it.a], G = goal(it), tt = $('#tt'); if (tt) tt.textContent = secs(r.ms);
  box.classList.add('done');
  box.innerHTML = it.o.map((o, i) => { const right = want.includes(i), mine = r.sel.includes(i);
    const mk = right ? (mine ? (multi(it) ? 'Yours, and right' : 'Your answer, right') : multi(it) ? 'Also right: you missed this one' : 'Right answer') : mine ? 'Your answer' : '';
    return `<div class="opt${right ? ' ok' : mine ? ' no' : ''}"><span class="lt">${LT[i]}</span><span class="ot">${esc(o[0])}</span>${mk ? `<span class="mk">${mk}</span>` : ''}${o[1] ? `<span class="why">${esc(whyText(o[1]))}</span>` : ''}</div>`; }).join('');
  if (v) v.innerHTML = `<div class="fb">${R.fb === 'ok' ? `<p class="ok">Right · ${secs(r.ms)} <span class="small muted" style="font-weight:400">goal ${G} s</span></p>`
    : `<p class="no">Not quite. The answer is ${want.map(i => LT[i]).join(want.length > 2 ? ', ' : ' and ')}.</p>`}</div>`;
  ['#chkrow', '#mh', '#kb'].forEach(k => { const e = $(k); if (e) e.remove(); });
  const last = R.mode !== 'sprint' && R.i + 1 >= R.list.length;
  f.innerHTML = `<div class="take"><b>The takeaway</b>${esc(it.x)}</div>`;
  const nb = document.createElement('div'); nb.className = 'nextbar';
  nb.innerHTML = `<button data-act="next" id="cont">${last ? 'See results' : 'Next question'}</button><span class="small muted">${matchMedia('(hover:none)').matches ? '' : 'or press Enter'}${R.mode === 'sprint' ? (matchMedia('(hover:none)').matches ? '' : '. ') + 'The sprint clock is stopped while you read.' : ''}</span>`;
  f.after(nb);
  drawDots(); tick();
}

/* ---------- Drawing: pages ---------- */
function drawHome() {
  const r = rec(), acc = SK.filter(s => stat(s.id).lvl >= 2).length, n = Object.values(P.n).reduce((a, b) => a + b, 0), stk = streak();
  const title = !n ? 'Start with how a business makes money, then learn the ten classic case situations'
    : r ? `${acc} of ${SK.length} skills accurate. Next: ${r.name.toLowerCase()}` : 'Every skill is automatic. Keep it sharp with sprints';
  const nextP = r ? (() => { const st = stat(r.id), sg = ST[r.st] || {};
    return `<div class="panel"><p class="kicker" style="margin:0 0 4px">Next up · Stage ${r.st + 1}${sg.name ? ': ' + esc(sg.name) : ''}</p><h2>${esc(r.name)}</h2><p class="muted">${esc(r.short)}</p>
      <p class="lv">${meter(st.lvl)} ${LV[st.lvl]}${st.len ? ` · ${Math.round(st.acc * 100)}% right` : ''}</p>
      <div class="row"><button data-act="train" data-s="${r.id}">Drill it</button><a class="btn" href="#${r.id}">${P.read[r.id] ? 'Read the lesson again' : 'Read the lesson first'}</a></div></div>`; })() : '';
  const row = s => { const st = stat(s.id);
    return `<div class="sk${r && r.id === s.id ? ' cur' : ''}"><a class="nm" href="#${s.id}">${esc(s.name)}<small>${esc(s.short)}</small></a><span class="lv">${meter(st.lvl)} ${LV[st.lvl]}</span>
      <span class="ac">${st.len ? Math.round(st.acc * 100) + '%' : '–'}</span><button class="sm" data-act="train" data-s="${s.id}">Drill</button></div>`; };
  main.innerHTML = `<section class="hero"><div class="wrap two"><div><p class="kicker">Case business gym</p><h1>${esc(title)}</h1>
      <p class="lead">${SK.length} skills in ${ST.length} stages. Each has a lesson (the tree, the usual causes, the questions to ask, what good recommendations look like) and drills that explain every option, right or wrong.</p>
      <div class="stats"><div class="stat"><b class="hot">${acc}<small style="font-size:18px"> / ${SK.length}</small></b><span>Skills accurate</span></div>
        <div class="stat"><b>${n}</b><span>Questions answered</span></div><div class="stat"><b>${stk}</b><span>Day streak (10+ a day)</span></div>
        <div class="stat"><b${P.miss.length ? ' class="warn"' : ''}>${P.miss.length}</b><span>Misses to clear</span></div></div></div>${nextP}</div></section>
    <section class="band"><div class="wrap">${ST.map((g, i) => `<div class="stage"><h2>Stage ${i + 1}. ${esc(g.name)}</h2><p class="muted">${esc(g.why)}</p>
      <div class="sk hd"><span>Skill</span><span>Level</span><span>Right</span><span></span></div>${SK.filter(s => s.st === i).map(row).join('')}</div>`).join('')}
      <p class="small muted" style="margin-top:18px">Levels: <b>Learning</b> once you’ve read the lesson or started. <b>Accurate</b>: 90% right over your last 10+ answers. <b>Fast</b>: accurate, with a typical answer inside the goal time. <b>Automatic</b>: 95% right over 20+, in well under the goal time.</p></div></section>
    <section class="band"><div class="wrap spread"><p class="small muted">Progress ${ref ? 'is saved to your account' : 'is saved in this browser'}. Version 1.</p><button class="danger sm" data-act="reset">Reset all progress</button></div></section>`;
}

const secHTML = x => {
  if (x.tree) return treeHTML(x.tree) + (x.p ? `<p class="muted small">${esc(x.p)}</p>` : '');
  if (x.list) return (x.p ? `<p>${esc(x.p)}</p>` : '') + `<ul class="lst">${x.list.map(([b, t]) => `<li><b>${esc(b)}</b><span>${esc(t)}</span></li>`).join('')}</ul>`;
  if (x.tbl) return (x.p ? `<p>${esc(x.p)}</p>` : '') + tableHTML(x.tbl);
  return [].concat(x.p || []).map(p => `<p>${esc(p)}</p>`).join('');
};
function drawSkill(id) {
  const s = byId[id], st = stat(id), sg = ST[s.st] || {}, idx = SK.indexOf(s), nx = SK[idx + 1];
  if (!P.read[id]) { P.read[id] = 1; save(); }
  const secs2 = (s.L || []).map((x, i) => ({id: 'x' + i, h: x.h, nav: x.nav || x.h, html: secHTML(x)}));
  if ((s.ways || []).length) secs2.push({id: 'ways', h: s.waysH || `${s.ways.length} ways to attack it`, nav: 'Ways to attack it',
    html: `<ol class="ways">${s.ways.map(([n, how, ex]) => `<li><div><b>${esc(n)}</b><span>${esc(how)}</span>${ex ? `<em>${esc(ex)}</em>` : ''}</div></li>`).join('')}</ol>`});
  if ((s.ex || []).length) secs2.push({id: 'ex', h: s.ex.length > 1 ? 'Worked examples' : 'A worked example', nav: 'Worked example',
    html: s.ex.map(e => `<div class="wx"><p class="wp">${esc(e.p)}</p>${e.t ? tableHTML(e.t) : ''}<ol class="ways">${e.s.map(x => `<li><div><span style="color:var(--ink)">${esc(x)}</span></div></li>`).join('')}</ol><p class="wa"><b>Answer:</b> ${esc(e.a)}</p></div>`).join('')});
  if ((s.gym || []).length) secs2.push({id: 'math', h: 'The math it uses', nav: 'The math it uses',
    html: `<p>Practise these in Case math gym until they take two or three seconds:</p><ul class="gym">${s.gym.map(g => `<li>${esc(g)}</li>`).join('')}</ul><p><a href="${GYM}" target="_blank" rel="noopener">Open Case math gym</a></p>`});
  const kc = kinds(s), kl = Object.entries(kc).map(([k, n]) => `${k} (${n})`).concat((s.g || []).length ? ['questions with new numbers every time'] : []);
  secs2.push({id: 'drill', h: 'Drill it until it is automatic', nav: 'Drill it', html: `<p>Rounds of 10 mix these question types: ${esc(kl.join(', '))}. Every option comes with its reason, and the answer stays on screen until you press Next.</p><div class="row"><button data-act="train" data-s="${id}">Drill this skill</button>${nx ? `<a class="btn" href="#${nx.id}">Next lesson: ${esc(nx.name)}</a>` : ''}</div>`});
  main.innerHTML = `<section class="hero"><div class="wrap"><p class="kicker"><a href="#home">The path</a> · Stage ${s.st + 1}${sg.name ? ': ' + esc(sg.name) : ''} · skill ${idx + 1} of ${SK.length}</p>
      <h1>${esc(s.name)}</h1><p class="lead">${esc(s.one)}</p>
      <div class="row" style="margin-top:14px"><span class="lv">${meter(st.lvl)} ${LV[st.lvl]}${st.len ? ` · ${Math.round(st.acc * 100)}% right over your last ${st.len}` : ''}</span></div>
      <div class="row" style="margin-top:14px"><button data-act="train" data-s="${id}">Drill this skill</button></div>
      <nav class="tocs scroll" aria-label="Sections">${secs2.map(x => `<a href="#${id}" data-go="${x.id}">${esc(x.nav)}</a>`).join('')}</nav></div></section>
    <section class="band"><div class="wrap lgrid"><div>${secs2.map(x => `<section class="ls" id="${x.id}"><h2>${esc(x.h)}</h2>${x.html}</section>`).join('')}</div>
      <nav class="toc" aria-label="On this page"><p class="small muted" style="margin:0 0 4px">On this page</p>${secs2.map(x => `<a href="#${id}" data-go="${x.id}">${esc(x.nav)}</a>`).join('')}<button data-act="train" data-s="${id}">Drill this skill</button></nav></div></section>`;
}

function drawSprint() {
  const pool = sprintPool(scope);
  main.innerHTML = `<section class="hero"><div class="wrap"><p class="kicker">Sprint</p><h1>Three minutes of mixed questions from across the path</h1>
    <p class="lead">Questions come from every skill in the set you pick, so you practise spotting which situation you’re in, as in a real case. The clock stops while you read each explanation.</p>
    <div class="picks">${SCOPES.map(x => `<button class="pick" data-act="scope" data-k="${x.k}" aria-pressed="${x.k === scope}">${esc(x.name)}</button>`).join('')}</div>
    <p class="muted">${pool.length} skill${pool.length === 1 ? '' : 's'} in this set${scope === 'all' && !started().length ? ' (Stage 1 until you start some skills)' : ''}. Best: <b>${P.best[scope] || 0}</b> right.</p>
    <div class="row"><button data-act="sprint">Start the sprint</button></div></div></section>`;
}
function drawMisses() {
  const M = P.miss.map((m, i) => ({m, i, it: missItem(m)})).filter(x => x.it);
  main.innerHTML = `<section class="hero"><div class="wrap"><p class="kicker">Misses</p><h1>${M.length ? `${M.length} question${M.length === 1 ? '' : 's'} to clear` : 'Nothing to clear'}</h1>
    <p class="lead">Every question you miss lands here. Get it right twice to clear it. Misses also come back inside that skill’s drills.</p>
    ${M.length ? `<div class="row" style="margin-top:16px"><button data-act="review">Review ${Math.min(12, M.length)} now</button></div>` : ''}</div></section>
    <section class="band"><div class="wrap">${M.map(({m, i, it}) => { const want = multi(it) ? it.a : [it.a];
      return `<div class="mi"><div><div class="meta">${esc(byId[m.s] ? byId[m.s].name : '')} · ${esc(it.k)} · right ${m.b} of 2 times</div><div class="qtx">${esc(it.fact ? it.fact + ': ' + it.q : it.q)}</div>
        <div class="ans">Answer: ${esc(want.map(j => it.o[j][0]).join('; '))}</div></div><button class="ghost sm" data-act="drop" data-i="${i}">Remove</button></div>`; }).join('') || '<p class="muted">Missed questions will show up here.</p>'}</div></section>`;
}
function drawResults() {
  const n = R.res.filter(Boolean).length, ok = R.res.filter(r => r && r.ok).length, fast = R.res.filter(r => r && r.fast).length;
  const st = R.sid ? stat(R.sid) : null, up = st && st.lvl > R.lv0, r = rec();
  const head = R.mode === 'sprint' ? `${R.score} right in three minutes${R.score > R.prev ? ' — a new best' : ''}` : `${ok} of ${n} right${fast ? `, ${fast} inside the goal time` : ''}`;
  const rows = R.list.map((it, i) => ({it, r: R.res[i], i})).filter(x => x.r);
  main.innerHTML = `<section class="hero"><div class="wrap"><p class="kicker">${R.mode === 'sprint' ? 'Sprint · ' + esc(scopeName(R.scope)) : R.mode === 'review' ? 'Misses review' : esc(byId[R.sid].name)}</p><h1>${esc(head)}</h1>
    ${up ? `<p class="lead">Level up: <b>${LV[st.lvl]}</b>.</p>` : st ? `<p class="lead">${LV[st.lvl]} · ${Math.round(st.acc * 100)}% right over your last ${st.len}.</p>` : ''}
    ${R.cleared ? `<p class="lead">Cleared ${R.cleared} from your misses.</p>` : ''}
    <div class="row" style="margin-top:16px">${R.mode === 'train' ? `<button data-act="train" data-s="${R.sid}">Go again</button><a class="btn" href="#${R.sid}">Read the lesson</a>` : R.mode === 'sprint' ? '<button data-act="sprint">Sprint again</button>' : P.miss.length ? '<button data-act="review">Review the next batch</button>' : ''}
      ${r && r.id !== R.sid ? `<button class="ghost" data-act="train" data-s="${r.id}">Next: ${esc(r.name)}</button>` : ''}<button class="ghost" data-act="home">Back to the path</button></div></div></section>
    <section class="band"><div class="wrap col1"><h2>Question by question</h2><div class="rt-list">${rows.map(({it, r: x, i}) => { const want = multi(it) ? it.a : [it.a];
      return `<div class="rr"><span class="n">${i + 1}</span><div><div class="k">${esc(it.k)}${byId[it.s] && it.s !== R.sid ? ' · ' + esc(byId[it.s].name) : ''}</div>${esc(it.fact ? it.fact + ': ' + it.q : it.q)}</div>
        <span class="r ${x.ok ? 'f' : 'x'}">${x.ok ? 'Right' : 'Missed'}<br><span class="muted" style="font-weight:400">${secs(x.ms)}</span></span>
        <details><summary>Answer and takeaway</summary><p><b>${esc(want.map(j => it.o[j][0]).join('; '))}</b></p><p class="muted">${esc(it.x)}</p></details></div>`; }).join('')}</div></div></section>`;
}

const route = () => { const h = location.hash.slice(1); if (byId[h]) return {v: 'skill', id: h}; return {v: ['home', 'sprint', 'misses'].includes(h) ? h : 'home'}; };
function render() {
  cancelAnimationFrame(raf);
  const rt = route(), nv = rt.v === 'skill' ? 'home' : rt.v;
  document.querySelectorAll('#nav a').forEach(a => a.getAttribute('href') === '#' + nv && !(R && !R.done) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const mc = $('#mc'); if (mc) mc.textContent = P.miss.length || '';
  if (R) return R.done ? drawResults() : (R.fb ? resume() : drawPlay());
  if (rt.v === 'skill') return drawSkill(rt.id);
  ({home: drawHome, sprint: drawSprint, misses: drawMisses})[rt.v]();
}

/* ---------- Events ---------- */
main.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); const t = document.getElementById(g.dataset.go); if (t) t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'pick') pick(+b.dataset.i);
  else if (a === 'check') check();
  else if (a === 'next') next();
  else if (a === 'train') startTrain(b.dataset.s);
  else if (a === 'quit') quit();
  else if (a === 'home') { R = null; if (route().v !== 'home') location.hash = 'home'; else render(); scrollTo(0, 0); }
  else if (a === 'sprint') { if (R && R.mode === 'sprint') scope = R.scope; startSprint(); }
  else if (a === 'scope') { scope = b.dataset.k; render(); }
  else if (a === 'review') startReview();
  else if (a === 'drop') { P.miss.splice(+b.dataset.i, 1); save(); render(); }
  else if (a === 'reset') $('#dlg').showModal();
});
$('#dno').addEventListener('click', () => $('#dlg').close());
$('#dyes').addEventListener('click', () => { P = fresh(); save(); $('#dlg').close(); R = null; render(); });
$('#nav').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; if (R) R = null; if (a.getAttribute('href') === '#' + route().v) { e.preventDefault(); render(); scrollTo(0, 0); } });
document.querySelector('.brand').addEventListener('click', e => { if (R) R = null; if (route().v === 'home') { e.preventDefault(); render(); } });
addEventListener('hashchange', () => { if (R) R = null; render(); scrollTo(0, 0); });
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || $('#dlg').open) return;
  const K = e.key;
  if (R && !R.done) {
    if (/^[1-8]$/.test(K)) { e.preventDefault(); pick(+K - 1); }
    else if (/^[a-h]$/i.test(K) && !R.fb) { e.preventDefault(); pick(LT.indexOf(K.toUpperCase())); }
    else if (K === 'Enter' && !e.repeat) { e.preventDefault(); if (R.fb) next(); else check(); }
    else if (K === 'Escape') quit();
    return;
  }
  if (K !== 'Enter' || e.repeat || Date.now() < guard || (document.activeElement && document.activeElement !== document.body)) return;
  if (R && R.done) { e.preventDefault(); if (R.mode === 'train') startTrain(R.sid); else if (R.mode === 'sprint') startSprint(); else if (P.miss.length) startReview(); }
});

/* ---------- Boot ---------- */
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({P, R: R && !R.done ? R : null, scope}));
function start(d) {
  d = d || {};
  if (d.P && d.P.v === 1 && (d.P.updated || 0) >= (P.updated || 0)) P = Object.assign(fresh(), d.P);
  if (d.scope) scope = d.scope;
  if (d.R && d.R.list && d.R.list.length) { R = d.R; resume(); } else render();
  sync();
}
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
