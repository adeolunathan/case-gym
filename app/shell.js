/* Case gym: the shell around the workspaces.
   It reads the address, shows one workspace at a time, draws the header and the workspace picker,
   remembers the last workspace on this device, and keeps one hot-reload snapshot for all of them.

   A workspace registers itself with GYM.add({...}) and lives in <div class="ws" id="<its id>">.
   Its addresses all start with its id: #math-home, #math-sprint, #biz-cards-terms ...
   #gym is the picker. To add a workspace: give it a folder, a <div class="ws">, its scripts in index.html,
   and a GYM.add call; the picker and the header pick it up from there.

   What a workspace gives GYM.add:
     id, name, short (the header label), what (one line for the picker),
     tabs: [[route, label]], start(snapshot) (restore, draw, sync), snap() (state for hot reload),
     leave() (stop a round or session when the user goes elsewhere), summary() -> {figs: [[value, label, warn?]], next} */
(() => {
const LAST = 'casegym.ws';
/* The gym used to be Case math gym alone, so its old addresses still lead to the math workspace. */
const OLD = {home: 'math-home', sprint: 'math-sprint', misses: 'math-misses', sheet: 'math-sheet'};
const W = [], byId = {};
let cur = null, booted = false;
const el = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const last = () => { try { const v = localStorage.getItem(LAST); return byId[v] ? v : null; } catch (e) { return null; } };
const parse = h => { if (h === 'gym') return {ws: null};
  for (const w of W) if (h === w.id || h.startsWith(w.id + '-')) return {ws: w.id, sub: h.slice(w.id.length + 1)};
  return null; };

const GYM = self.GYM = {
  add(w) { W.push(w); byId[w.id] = w; },
  on: id => cur === id,
  /* A workspace's registration, for links from one workspace into another. */
  get: id => byId[id] || null,
  /* The part of the address after the workspace's id, or '' when the address belongs elsewhere. */
  sub(id) { const r = parse(location.hash.slice(1)); return r && r.ws === id ? r.sub || '' : ''; },
  /* A workspace's progress changed: redraw the picker if it is showing. */
  changed() { if (booted && cur === null) drawPick(); },
  boot
};

function header() {
  const w = byId[cur], nav = el('nav'), n = el('wsn');
  n.textContent = w ? w.short : ''; n.hidden = !w;
  nav.hidden = !w;
  nav.innerHTML = w ? w.tabs.map(([r, label]) => `<a href="#${w.id}-${r}">${label}</a>`).join('') : '';
  document.title = w ? w.name + ' · Case gym' : 'Case gym';
}
function show(id) {
  if (id === cur && booted) return;
  if (cur && byId[cur].leave) byId[cur].leave();
  cur = id;
  document.querySelectorAll('.ws').forEach(d => { d.hidden = d.id !== (id || 'pick'); });
  header();
  if (id) { try { localStorage.setItem(LAST, id); } catch (e) {} }
  else drawPick();
  scrollTo(0, 0);
}
/* Where the address points. A bare address opens the last workspace, or the picker on a first visit. */
function route() {
  const h = location.hash.slice(1);
  if (OLD[h]) { location.replace('#' + OLD[h]); return show('math'); }
  const r = parse(h);
  if (!r) { const l = last(); location.replace('#' + (l ? l + '-home' : 'gym')); return show(l); }
  show(r.ws);
}

function drawPick() {
  const l = last();
  el('pg').innerHTML = `<section class="hero"><div class="wrap"><p class="kicker">Case gym</p><h1>Pick a workspace</h1>
      <p class="lead">Each workspace trains one part of a case. Progress is saved for each one, and next time the gym opens where you left off. Case gym, at the top left, brings you back here.</p></div></section>
    <section class="band"><div class="wrap"><div class="wsg">${W.map(w => { let s = {figs: []}; try { s = w.summary() || s; } catch (e) {}
      return `<article class="wsp${w.id === l ? ' last' : ''}"><p class="wk">${w.id === l ? 'Last used' : 'Workspace'}</p>
        <h2><a href="#${w.id}-home">${esc(w.name)}</a></h2><p class="what">${esc(w.what)}</p>
        <dl class="fig">${s.figs.map(([v, t, warn]) => `<div><dt>${esc(t)}</dt><dd${warn ? ' class="warn"' : ''}>${esc(v)}</dd></div>`).join('')}</dl>
        ${s.next ? `<p class="nx"><span>Next up:</span> ${esc(s.next)}</p>` : ''}
        <a class="go" href="#${w.id}-home">Open ${esc(w.name)}</a></article>`; }).join('')}</div></div></section>
    <footer class="foot"><div class="wrap">Case gym. Version 3: both gyms in one place.</div></footer>`;
}

/* Registered before the workspaces' scripts load, so the shell switches workspace before a workspace redraws. */
addEventListener('hashchange', route);

function boot() {
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => { const o = {gym: 1, ws: {}}; W.forEach(w => { try { o.ws[w.id] = w.snap(); } catch (e) {} }); return o; });
  const go = d => {
    d = d || {};
    /* A snapshot from before the gyms were combined is Case math gym's own. */
    const per = d.gym ? d.ws || {} : d.P ? {math: d} : {};
    route();
    W.forEach(w => { try { w.start(per[w.id] || {}); } catch (e) { console.error(w.id, e); } });
    booted = true;
    if (cur === null) drawPick();
  };
  if (hot && hot.ready) hot.ready(go); else go(hot && hot.data);
}
})();
