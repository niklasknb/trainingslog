'use strict';
/* Trainingslog 2 – Oberfläche */

/* ---------- Icons ---------- */
const satz = n => `${n} ${n === 1 ? 'Satz' : 'Sätze'}`;
const sv = (d, cls = 'i', vb = '0 0 24 24') => `<svg class="${cls}" viewBox="${vb}">${d}</svg>`;
const IC = {
  home: sv('<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6.5H9V21H4.5a1 1 0 0 1-1-1z"/>'),
  route: sv('<circle cx="6" cy="5.5" r="2.5"/><path d="M8.5 5.5H15a3.3 3.3 0 0 1 0 6.6H9a3.3 3.3 0 0 0 0 6.6h6.5"/><circle cx="18" cy="18.7" r="2.5"/>'),
  stats: sv('<path d="M5 20v-7M12 20V5M19 20v-5" style="stroke-width:3.4"/>'),
  gear: sv('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  flame: `<svg viewBox="0 0 24 24"><defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc53d"/><stop offset="1" stop-color="#f2703f"/></linearGradient></defs><path fill="url(#fl)" d="M12 2c.6 3.2 4.9 5.6 4.9 11A5.6 5.6 0 0 1 12 22a5.6 5.6 0 0 1-5.4-6.3c.3-2.6 2-3.6 2.5-6 1.4 1.4 1.6 2.8 1.6 2.8S12.6 9.6 12 2z"/><path fill="#e8432f" d="M12 13.5c1.6 1.6 2.6 3 2.6 4.6a2.6 2.6 0 1 1-5.2 0c0-1.3.7-2.2 1.5-3 .2.6.6 1 .6 1s.4-1.4.5-2.6z"/></svg>`,
  flameOff: `<svg viewBox="0 0 24 24"><path fill="#3a3a3d" d="M12 2c.6 3.2 4.9 5.6 4.9 11A5.6 5.6 0 0 1 12 22a5.6 5.6 0 0 1-5.4-6.3c.3-2.6 2-3.6 2.5-6 1.4 1.4 1.6 2.8 1.6 2.8S12.6 9.6 12 2z"/></svg>`,
  dots: '<svg class="i" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.8" fill="currentColor" stroke="none"/></svg>',
  dotsV: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.9" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.9" fill="currentColor" stroke="none"/></svg>',
  back: sv('<path d="M15 4.5 7.5 12l7.5 7.5"/>'),
  chevR: sv('<path d="m9 5 7 7-7 7"/>', 'i sm'),
  chevL: sv('<path d="m15 5-7 7 7 7"/>', 'i sm'),
  up: sv('<path d="m6 15 6-6 6 6"/>', 'i sm'),
  down: sv('<path d="m6 9 6 6 6-6"/>', 'i sm'),
  grip: sv('<path d="M5 8h14M5 12h14M5 16h14"/>'),
  sort: sv('<path d="M8 4v16m0 0-3.5-3.5M8 20l3.5-3.5M16 20V4m0 0-3.5 3.5M16 4l3.5 3.5"/>', 'i sm'),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  minus: sv('<path d="M5 12h14"/>'),
  play: '<svg class="i" viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none"/></svg>',
  check: sv('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  checkCircle: sv('<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.3 3 3 6-6.3"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>'),
  list: sv('<path d="M3 7.5h6M3 16.5h6"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
  person: sv('<circle cx="12" cy="4.2" r="2"/><path d="M5 8.5h14M12 8.5v5.5m0 0-2.6 7m2.6-7 2.6 7"/>'),
  cal: sv('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.3h.01M12 17.3h.01" style="stroke-width:2.6"/>'),
  bars: sv('<path d="M6 20v-7M12 20V6M18 20v-4" style="stroke-width:3"/>'),
  repeat: sv('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15m0 5v-5h5"/>'),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>'),
  edit: sv('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  trash: sv('<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>'),
  scale: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9.5a5 5 0 0 1 8 0M12 9.5l1.5-2"/>'),
  dumbbell: sv('<path d="m6.2 6.2 11.6 11.6M3.8 9.7l5.9-5.9M14.3 20.2l5.9-5.9M2.4 11.1l1.4 1.4m7.3-11.1 1.4 1.4m-.1 18.4 1.4 1.4m7.3-11.1 1.4 1.4" style="stroke-width:2.6"/>')
};

const EQ_GLYPH = {
  'Langhantel': '<path d="M4 24h40"/><rect x="9" y="14" width="5" height="20" rx="1.5"/><rect x="34" y="14" width="5" height="20" rx="1.5"/><rect x="5" y="18" width="4" height="12" rx="1"/><rect x="39" y="18" width="4" height="12" rx="1"/>',
  'SZ-Stange': '<path d="M5 24h8l3-3 4 6 4-6 4 6 4-6 3 3h8"/><rect x="8" y="16" width="4" height="16" rx="1.5"/><rect x="36" y="16" width="4" height="16" rx="1.5"/>',
  'Kurzhantel': '<path d="M17 24h14"/><rect x="11" y="15" width="6" height="18" rx="2"/><rect x="31" y="15" width="6" height="18" rx="2"/><rect x="7" y="19" width="4" height="10" rx="1.5"/><rect x="37" y="19" width="4" height="10" rx="1.5"/>',
  'Kabelzug': '<path d="M12 6v38M12 6h22"/><circle cx="34" cy="10" r="4"/><path d="M34 14v16"/><path d="M28 30h12l-2 5H30z"/><rect x="7" y="30" width="10" height="12" rx="1.5"/>',
  'Maschine': '<path d="M10 42V8M10 8h14M10 26h20l4 16"/><rect x="26" y="10" width="12" height="14" rx="2"/><path d="M18 26v-8"/>',
  'Multipresse': '<path d="M8 6v36M40 6v36M6 6h36M8 22h32"/><rect x="11" y="17" width="4" height="10" rx="1"/><rect x="33" y="17" width="4" height="10" rx="1"/>',
  'Körpergewicht': '<circle cx="24" cy="8" r="4"/><path d="M12 16h24M24 16v12m0 0-6 14m6-14 6 14"/>',
  'Kettlebell': '<path d="M17 18a7 7 0 1 1 14 0"/><path d="M14 22h20a4 4 0 0 1 4 4c0 8-6 15-14 15S10 34 10 26a4 4 0 0 1 4-4z"/>',
  'Band': '<path d="M10 14c6-6 22-6 28 0s0 20-14 20S4 20 10 14z"/><path d="M14 18c5-4 15-4 20 0"/>'
};
function tileHtml(ex, cls = '') {
  const g = EQ_GLYPH[ex && ex.equipment] || EQ_GLYPH['Kurzhantel'];
  return `<div class="tile ${cls}"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${g}</svg></div>`;
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
const SHORT_MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
function fmtMed(s) { const d = parse(s); return `${d.getDate()}. ${SHORT_MONTHS[d.getMonth()]}. ${d.getFullYear()}`; }

/* ---------- Ableitungen ---------- */
function tplStats(items, getEx) {
  const sets = items.reduce((n, it) => n + (Array.isArray(it.sets) ? it.sets.length : it.sets), 0);
  const minutes = Math.max(10, Math.round((sets * 2.6 + items.length * 1.5) / 5) * 5);
  const muscles = [];
  for (const it of items) { const ex = getEx(it); if (ex && !muscles.includes(ex.muscle)) muscles.push(ex.muscle); }
  return { sets, minutes, muscles };
}
function sessionMinutes(s) {
  const end = s.finishedAt || Date.now();
  return Math.max(1, Math.round((end - s.startedAt) / 60000));
}
function fmtElapsed(s) {
  const m = sessionMinutes(s);
  return m >= 60 ? `${Math.floor(m / 60)}:${pad(m % 60)} h` : `${m} Min`;
}
function finishedOn(date) { return S.sessions.some(s => s.finishedAt && s.date === date); }

function weekPlannedDone(ws) {
  const we = addDays(ws, 6);
  const occ = occurrences(ws, we);
  const planned = occ.filter(o => !o.adhoc && !o.skipped).length;
  const done = S.sessions.filter(s => s.finishedAt && s.date >= ws && s.date <= we).length;
  return { planned, done };
}
/* Score: absolvierte Trainings nach Plan in Folge. Ausgelassene Termine sind neutral,
   ein verpasster geplanter Termin beendet die Serie. Heute offene Termine zählen noch nicht. */
function sessionCounts(s) { return !!(s && (s.finishedAt || s.items.some(it => it.sets.some(x => x.done)))); }
function score() {
  const t = todayISO();
  const first = [...S.plans.map(p => p.validFrom), ...S.sessions.map(x => x.date)].sort()[0];
  if (!first) return 0;
  let n = 0, end = t;
  while (end >= first) {
    const start = addDays(end, -55) < first ? first : addDays(end, -55);
    const list = occurrences(start, end).sort((a, b) => b.date.localeCompare(a.date));
    for (const o of list) {
      const sess = o.sessionId && getSession(o.sessionId);
      if (sessionCounts(sess)) { n++; continue; }
      if (o.skipped || o.date >= t || o.adhoc) continue;
      return n;
    }
    end = addDays(start, -1);
  }
  return n;
}

/* Körpergewicht */
function bwEntries() { return Object.entries(S.bodyweights).map(([date, kg]) => ({ date, kg })).sort((a, b) => a.date.localeCompare(b.date)); }
function bwLast(beforeOrOn) {
  const e = bwEntries().filter(x => !beforeOrOn || x.date <= beforeOrOn);
  return e[e.length - 1] || null;
}

/* ---------- Rendering: Rahmen ---------- */
function topbar(title, opts = {}) {
  const left = opts.back ? `<button class="back" data-act="${opts.back}" aria-label="Zurück">${IC.back}</button>` : '';
  return `${left}<h1>${esc(title)}</h1><div class="top-actions">${opts.right || ''}</div>`;
}
function streakHtml() {
  const n = score();
  return `<button class="streak" data-act="streakInfo" aria-label="Score">${n ? IC.flame : IC.flameOff}<span>${n}</span></button>`;
}
function renderNav() {
  const tabs = [['home', 'Home', IC.home], ['training', 'Training', IC.route], ['stats', 'Statistiken', IC.stats]];
  morph($('#nav'), tabs.map(([k, l, ic]) => `<button data-act="tab" data-tab="${k}" class="${UI.tab === k ? 'active' : ''}">${ic}${l}</button>`).join(''));
}
function render(opts = {}) {
  const y = window.scrollY;
  if (UI.sessionId && !getSession(UI.sessionId)) UI.sessionId = null;
  let r;
  if (UI.sessionId) r = viewSession();
  else if (UI.preview) r = viewPreview();
  else r = VIEWS[UI.tab]();
  if (!r) { UI.preview = null; r = VIEWS[UI.tab](); }
  document.body.classList.toggle('full', !!r.full);
  const key = UI.sessionId || (UI.preview ? 'p' + UI.preview.key : UI.tab + (UI.tab === 'stats' ? UI.statTab : ''));
  const view = $('#view');
  const same = UI.viewKey === key;
  UI.viewKey = key;
  morph($('#top'), r.top);
  if (same) morph(view, r.html);
  else {
    view.innerHTML = r.html;
    view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
  }
  const rest = UI.sessionId ? restHtml(getSession(UI.sessionId)) : '';
  document.body.classList.toggle('resting', !!rest);
  morph($('#bar'), r.bar ? `<div class="bottom-bar">${UI.sessionId ? `<div class="rest-slot">${rest}</div>` : ''}${r.bar}</div>` : '');
  renderNav();
  if (opts.top || !same) window.scrollTo(0, opts.top ? 0 : y);
  syncHistory();
  updateWake();
}

/* ---------- Gezielte Aktualisierung ----------
   Gleicht vorhandene Elemente an neues HTML an, statt sie zu ersetzen. So bleiben Fokus,
   Tastatur, Scrollposition und laufende Tipps erhalten. */
function morph(el, html) {
  const t = document.createElement(el.tagName);
  t.innerHTML = html;
  morphKids(el, t);
}
function morphKids(a, b) {
  const next = [...b.childNodes];
  next.forEach((n, i) => {
    const o = a.childNodes[i];
    if (!o) a.appendChild(n);
    else if (o.nodeName !== n.nodeName) a.replaceChild(n, o);
    else if (n.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; }
    else {
      for (const at of [...o.attributes]) if (!n.hasAttribute(at.name)) o.removeAttribute(at.name);
      for (const at of n.attributes) if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value);
      morphKids(o, n);
      if (o.nodeName === 'INPUT' && o.type !== 'file') { const v = n.getAttribute('value') || ''; if (o.value !== v) o.value = v; }
      else if (o.nodeName === 'TEXTAREA') { if (o.value !== n.textContent) o.value = n.textContent; }
      else if (o.nodeName === 'SELECT') o.selectedIndex = Math.max(0, [...o.options].findIndex(x => x.hasAttribute('selected')));
    }
  });
  while (a.childNodes.length > next.length) a.lastChild.remove();
}

/* ---------- Fenster (Sheets) ----------
   Es ist immer nur ein Fenster sichtbar. sheetStack merkt sich den Weg dorthin,
   der Pfeil geht einen Schritt zurück, X und Wischen nach unten schließen alles. */
let sheetSeq = 0;
const SHEET_OUT_MS = 230;
function openSheet(def) { sheetStack.push(def); renderSheets(); }
function topSheet() { return sheetStack[sheetStack.length - 1]; }
function sheetWrap() { return $('#sheets .sheet-wrap:not(.out)'); }
/* Eingabe abschließen, solange das Fenster noch da ist */
function flushFocus() { const el = document.activeElement; if (el && el.closest && el.closest('#sheets')) el.blur(); }
function closeSheet() {
  const d = topSheet();
  flushFocus();
  if (topSheet() !== d) return;
  sheetStack.pop(); renderSheets(); render();
}
function closeAllSheets() { flushFocus(); sheetStack.length = 0; renderSheets(); }
/* Schließen durch den Nutzer: ungespeicherte Änderungen lassen sich zurückholen */
function dismissSheets(all) {
  flushFocus();
  if (!sheetStack.length) return;
  const before = [...sheetStack];
  const lost = (all ? before : before.slice(-1)).some(d => d.dirty);
  if (all) sheetStack.length = 0; else sheetStack.pop();
  renderSheets(); render();
  if (lost) toast('Änderungen verworfen', () => { sheetStack.length = 0; sheetStack.push(...before); renderSheets(); });
}
function hideWrap(w) {
  w.classList.add('out');
  setTimeout(() => w.remove(), SHEET_OUT_MS);
}
function sheetHtml(d, r) {
  const back = sheetStack.length > 1 ? `<button class="icon-btn" data-act="sheetBack" aria-label="Zurück">${IC.back}</button>` : '';
  return `<div class="sheet-head"><div class="grabber"></div><div class="sh-row"><div class="l">${back}</div><h3>${esc(r.title || '')}</h3>
    <div class="r">${r.right || ''}<button class="icon-btn sh-x" data-act="sheetClose" aria-label="Schließen">${IC.x}</button></div></div></div>
    <div class="sheet-body">${r.body}</div>${r.foot ? `<div class="sheet-foot">${r.foot}</div>` : ''}`;
}
function renderSheets() {
  const root = $('#sheets');
  document.body.classList.toggle('modal', !!sheetStack.length);
  syncHistory();
  if (!sheetStack.length) {
    // kurz warten: oft öffnet dieselbe Aktion gleich das nächste Fenster
    queueMicrotask(() => { const w = sheetWrap(); if (!sheetStack.length && w) hideWrap(w); });
    return;
  }
  const d = topSheet();
  d.id = d.id || ++sheetSeq;
  const r = d.render(d.ctx || {});
  const key = `${d.id}|${(d.ctx && d.ctx.itemId) || ''}`;
  let w = sheetWrap();
  if (!w) {
    $$('.sheet-wrap.out', root).forEach(x => x.remove());
    w = document.createElement('div');
    w.className = 'sheet-wrap in';
    w.innerHTML = '<div class="backdrop" data-act="sheetClose"></div><div class="sheet"></div>';
    root.appendChild(w);
  }
  const sheet = $('.sheet', w);
  sheet.classList.toggle('full', !!d.full);
  if (w._key === key) { morph(sheet, sheetHtml(d, r)); w._depth = sheetStack.length; return; }
  const old = $('.sheet-body', sheet);
  if (old && w._def) w._def._scroll = old.scrollTop;
  const pop = sheetStack.length < (w._depth || 0);
  sheet.innerHTML = sheetHtml(d, r);
  const body = $('.sheet-body', sheet);
  if (w._key) body.classList.add(pop || (w._def === d && d.ctx._dir < 0) ? 'from-left' : 'from-right');
  body.scrollTop = pop ? d._scroll || 0 : 0;
  Object.assign(w, { _key: key, _def: d, _depth: sheetStack.length });
}

/* ---------- Zurück-Taste und Zurück-Geste ----------
   Jede Ebene (Bereich, Vorschau, Training, Fenster) bekommt einen Verlaufseintrag. */
const Nav = { depth: 0, waiting: false, queued: false };
function navLevels() { return (UI.tab !== 'home' ? 1 : 0) + (UI.preview ? 1 : 0) + (UI.sessionId ? 1 : 0) + sheetStack.length; }
function syncHistory() {
  if (Nav.queued) return;
  Nav.queued = true;
  queueMicrotask(() => {
    Nav.queued = false;
    if (Nav.waiting) return;
    const want = navLevels();
    while (Nav.depth < want) history.pushState({ d: ++Nav.depth }, '');
    if (Nav.depth > want) {
      Nav.waiting = true;
      history.go(want - Nav.depth);
      clearTimeout(Nav.timer);
      Nav.timer = setTimeout(() => { if (Nav.waiting) { Nav.waiting = false; Nav.depth = navLevels(); } }, 600);
    }
  });
}
function goBackOne() {
  if (sheetStack.length) dismissSheets(false);
  else if (UI.sessionId) A.closeSession();
  else if (UI.preview) A.closePreview();
  else if (UI.tab !== 'home') { UI.tab = 'home'; render({ top: true }); }
}
window.addEventListener('popstate', e => {
  Nav.depth = (e.state && e.state.d) || 0;
  if (Nav.waiting) { Nav.waiting = false; clearTimeout(Nav.timer); }
  else for (let i = 0; i < 20 && navLevels() > Nav.depth; i++) goBackOne();
  syncHistory();
});

/* ---------- Bildschirm im Training anlassen ---------- */
let wakeLock = null, wakeBusy = false;
async function updateWake() {
  const s = UI.sessionId && getSession(UI.sessionId);
  const want = !!(s && !s.finishedAt && S.settings.wake && Date.now() - s.startedAt < 3 * 3600000 && document.visibilityState === 'visible');
  if (!('wakeLock' in navigator) || wakeBusy) return;
  if (want && !wakeLock) {
    wakeBusy = true;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch (e) { wakeLock = null; }
    wakeBusy = false;
  } else if (!want && wakeLock) { const w = wakeLock; wakeLock = null; w.release().catch(() => {}); }
}
document.addEventListener('visibilitychange', () => { if (S) { updateWake(); tickRest(); } });

/* ---------- Pausentimer ----------
   Gespeichert wird nur der Endzeitpunkt. So stimmt die Zeit auch nach Sperren oder Neuladen. */
const REST_TIMES = [0, 60, 90, 120, 150, 180, 240, 300];
const REST_SHOW = 60000; // so lange bleibt „Pause vorbei“ stehen
function fmtRest(sec) { return `${Math.floor(sec / 60)}:${pad(sec % 60)}`; }
function restLeft() { return Math.max(0, Math.ceil((S.rest.end - Date.now()) / 1000)); }
function startRest(s) {
  if (!S.settings.rest || s.finishedAt || s.date !== todayISO()) return;
  S.rest = { sessionId: s.id, end: Date.now() + S.settings.rest * 1000, total: S.settings.rest, rang: false };
  save();
}
function clearRest() { if (S.rest) { S.rest = null; save(); } }
function restHtml(s) {
  const r = S.rest;
  if (!r || !s || s.finishedAt || r.sessionId !== s.id) return '';
  const left = restLeft();
  return `<div class="rest${left ? '' : ' over'}" role="timer" aria-label="Pause"><i style="transform:scaleX(${Math.min(1, left / r.total).toFixed(3)})"></i>
    ${left ? '<button data-act="restAdd" data-d="-15" aria-label="Pause 15 Sekunden kürzer">−15</button>' : ''}<div class="tm"><span>${left ? 'Pause' : 'Pause vorbei'}</span><b>${left ? fmtRest(left) : ''}</b></div>
    <button data-act="restAdd" data-d="15" aria-label="Pause 15 Sekunden länger">+15</button><button data-act="restStop">${left ? 'Stopp' : 'OK'}</button></div>`;
}
/* Ton: iPhone und Android erlauben ihn nur, wenn er vorher durch einen Tipp freigeschaltet wurde */
let audio = null;
function unlockAudio() {
  if (!S.settings.restSignal) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audio || audio.state === 'closed') audio = new AC();
    if (audio.state !== 'running') audio.resume().catch(() => {});
  } catch (e) { audio = null; }
}
function restSignal() {
  if (!S.settings.restSignal) return;
  try { if (navigator.vibrate) navigator.vibrate([250, 120, 250]); } catch (e) { /* nicht unterstützt */ }
  if (!audio) return;
  const play = () => {
    for (const [at, hz] of [[0, 740], [0.22, 740], [0.44, 988]]) {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + 0.03 + at;
      o.frequency.value = hz;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g); g.connect(audio.destination);
      o.start(t); o.stop(t + 0.2);
    }
  };
  if (audio.state === 'running') play();
  else audio.resume().then(play).catch(() => {});
}
function paintRest() {
  const html = restHtml(UI.sessionId && getSession(UI.sessionId));
  for (const el of $$('.rest-slot')) morph(el, html);
  document.body.classList.toggle('resting', !!html);
}
function tickRest() {
  const r = S && S.rest;
  if (!r) return;
  const late = Date.now() - r.end;
  if (late >= 0 && !r.rang) {
    r.rang = true; save();
    // War das Handy gesperrt, kommt kein verspäteter Ton
    if (late < 3000) restSignal();
  }
  if (late > REST_SHOW) clearRest();
  paintRest();
}
setInterval(tickRest, 250);
document.addEventListener('click', () => { if (S && S.rest && audio && audio.state !== 'running') unlockAudio(); });

/* ---------- Diagramm (wie Statistik-Karten) ---------- */
function lineChart(points, color, opts = {}) {
  if (points.length < 2) return `<div class="empty small">${opts.emptyText || 'Ab zwei Einheiten erscheint hier ein Diagramm.'}</div>`;
  const W = 360, H = opts.h || 190, pl = 26, pr = 26, pt = 34, pb = 52;
  const vs = points.map(p => p.v);
  let mn = Math.min(...vs), mx = Math.max(...vs);
  if (mn === mx) { mn -= 1; mx += 1; }
  const xOf = i => pl + (W - pl - pr) * (i / (points.length - 1));
  const yOf = v => pt + (H - pt - pb) * (1 - (v - mn) / (mx - mn));
  const many = points.length > 8;
  const lblIdx = new Set();
  if (!many) points.forEach((_, i) => lblIdx.add(i));
  else {
    lblIdx.add(0); lblIdx.add(points.length - 1);
    // Höchst- und Tiefstwert nur beschriften, wenn sie nicht direkt neben den Rändern liegen
    const gap = Math.ceil(points.length / 6);
    for (const i of [vs.indexOf(Math.max(...vs)), vs.indexOf(Math.min(...vs))]) if (i >= gap && i < points.length - gap) lblIdx.add(i);
  }
  const xIdx = new Set();
  if (!many) points.forEach((_, i) => xIdx.add(i));
  else for (let k = 0; k < 5; k++) xIdx.add(Math.round(k * (points.length - 1) / 4));
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${xOf(i).toFixed(1)},${yOf(p.v).toFixed(1)}`).join(' ');
  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}"><path class="ln" d="${line}" stroke="${color}"/>`;
  points.forEach((p, i) => {
    const x = xOf(i), y = yOf(p.v);
    out += `<circle class="pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${many ? 3.5 : 6}" stroke="${color}"/>`;
    if (lblIdx.has(i)) {
      const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle';
      out += `<text class="vl" x="${x.toFixed(1)}" y="${(y - 13).toFixed(1)}" fill="${color}" style="text-anchor:${many ? anchor : 'middle'}">${fmtNum(Math.round(p.v * 10) / 10)}</text>`;
    }
    if (xIdx.has(i)) {
      out += `<text class="xl" x="${x.toFixed(1)}" y="${H - 28}">${esc(p.l1)}</text><text class="xl" x="${x.toFixed(1)}" y="${H - 8}">${esc(p.l2)}</text>`;
    }
  });
  return out + '</svg>';
}
function dateLabels(date) { const d = parse(date); return { l1: SHORT_MONTHS[d.getMonth()], l2: String(d.getDate()) }; }
function chgHtml(diff, unit = 'kg') {
  const r = Math.round(diff * 10) / 10;
  const cls = r > 0 ? 'up' : r < 0 ? 'down' : 'flat';
  return `<span class="chg ${cls}">${r > 0 ? '+' : r < 0 ? '−' : '±'}${fmtNum(Math.abs(r))} ${unit}</span>`;
}

/* ---------- Ansicht: Home ---------- */
function nextOccurrence() {
  const t = todayISO();
  const list = occurrences(t, addDays(t, 21)).filter(o => !o.skipped && !(o.sessionId && getSession(o.sessionId).finishedAt));
  return list[0] || null;
}
function viewHome() {
  const t = todayISO();
  let html = '';
  const hasItems = S.templates.some(x => x.items.length);
  const hasPlan = S.plans.some(p => p.slots.length);
  if (!hasItems || !hasPlan) {
    html += `<div class="hint"><b>Erste Schritte</b><div class="small" style="margin:6px 0 12px;color:#e5e5ea">
      ${!hasItems ? 'Fülle deine Push- und Pull-Vorlage mit Übungen. ' : ''}${!hasPlan ? 'Lege fest, an welchen Tagen du trainierst.' : ''}</div>
      <div class="stack">${!hasItems ? '<button class="btn sm accent block" data-act="templates">Vorlagen bearbeiten</button>' : ''}
      ${!hasPlan ? '<button class="btn sm block" data-act="weekPlan">Wochenplan festlegen</button>' : ''}</div></div>`;
  }
  const fin = S.sessions.filter(s => s.finishedAt).length;
  if (fin >= 5 && (!S.lastExport || daysBetween(S.lastExport.slice(0, 10), t) > 14)) {
    html += `<div class="hint small">Dein letztes Backup ist ${S.lastExport ? `vom ${fmtShort(S.lastExport.slice(0, 10))}` : 'noch nicht erstellt'}.
      <div style="margin-top:10px"><button class="btn sm accent" data-act="exportData">Backup jetzt erstellen</button></div></div>`;
  }

  html += `<div class="sec">Willkommen zurück</div>`;
  const run = runningSession();
  if (run) {
    const st = tplStats(run.items, it => exById(it.exerciseId));
    html += heroHtml(run.name, run.color, `${doneSets(run)}/${st.sets} Sätze · seit ${fmtElapsed(run)}`, 'Läuft gerade', `<button class="btn outline" data-act="openSession" data-id="${run.id}">Fortsetzen</button>`);
  } else {
    const o = nextOccurrence();
    if (o) {
      const tpl = tplById(o.templateId);
      const items = tpl ? tpl.items : [];
      const st = tplStats(items, it => exById(it.exerciseId));
      const when = o.date === t ? 'Heute' : o.date === addDays(t, 1) ? 'Morgen' : fmtDay(o.date);
      const btn = o.sessionId
        ? `<button class="btn outline" data-act="openSession" data-id="${o.sessionId}">Fortsetzen</button>`
        : `<button class="btn outline" data-act="${o.date === t ? 'startDirect' : 'preview'}" data-key="${esc(o.key)}" data-date="${o.date}">${o.date === t ? 'Starten' : 'Ansehen'}</button>`;
      html += heroHtml(tpl ? tpl.name : 'Training', tpl ? tpl.color : COLORS[0], `${fmtMin(st.minutes)}, ${exCount(items.length)}`, when, btn);
    } else {
      html += heroHtml('Kein Training geplant', COLORS[1], 'In den nächsten drei Wochen', '', '<button class="btn outline" data-act="weekPlan">Wochenplan</button>');
    }
  }

  // Gewohnheiten
  const ws = weekStart(t);
  const days30 = [...Array(30)].map((_, i) => addDays(t, i - 29));
  const bwWeek = Object.keys(S.bodyweights).filter(d => d >= ws && d <= t).length;
  const wk = weekPlannedDone(ws);
  html += comebackCardHtml();
  html += `<div class="sec">Gewohnheiten</div><div class="grid2">
    <div class="card habit tap" data-act="statsBw"><div class="h">Weigh-In</div><div class="sub">Letzte 30 Tage</div>
      <div class="body"><div class="sq-grid">${days30.map(d => `<i class="${S.bodyweights[d] != null ? 'on-g' : ''}${d === t ? ' today' : ''}"></i>`).join('')}</div></div>
      <div class="foot"><b>${bwWeek}/7</b><span>diese Woche</span></div></div>
    <div class="card habit tap" data-act="tab" data-tab="training"><div class="h">Trainings</div><div class="sub">Letzte 30 Tage</div>
      <div class="body"><div class="sq-grid">${days30.map(d => `<i class="${finishedOn(d) ? 'on-o' : ''}${d === t ? ' today' : ''}"></i>`).join('')}</div></div>
      <div class="foot"><b>${wk.done}/${Math.max(wk.planned, wk.done)}</b><span>diese Woche</span></div></div></div>`;

  // Gewicht heute
  const todayBw = S.bodyweights[t];
  const last = bwLast(t);
  const shown = todayBw != null ? todayBw : last ? last.kg : null;
  const sub = todayBw != null ? 'Heute eingetragen' : last ? `Zuletzt am ${fmtShort(last.date)}` : 'Noch kein Eintrag';
  html += `<div class="sec">Gewicht eingeben ${IC.info.replace('class="i"', 'class="i" data-act="bwInfo"')}</div>
    <div class="card weigh"><button class="round-btn" data-act="bwStep" data-d="-1" aria-label="Weniger">${IC.minus}</button>
      <div class="val"><input inputmode="decimal" data-ch="bwToday" value="${shown != null ? inNum(shown) + ' kg' : ''}" placeholder="– kg" class="${todayBw != null ? '' : 'unset'}" aria-label="Körpergewicht heute"><div class="u">${sub}</div></div>
      <button class="round-btn" data-act="bwStep" data-d="1" aria-label="Mehr">${IC.plus}</button></div>`;

  if (UI.installPrompt && !isStandalone()) {
    html = `<div class="hint"><b>Als App installieren</b><div class="small" style="margin:6px 0 12px;color:#e5e5ea">Dann startet Trainingslog wie eine normale App vom Startbildschirm und funktioniert offline.</div>
      <button class="btn sm accent" data-act="installApp">Jetzt installieren</button></div>` + html;
  }
  html += `<button class="card cb-slim tap" data-act="helpChat" style="margin-top:20px"><span class="grow"><div class="t">Frage zur App?</div><div class="s">Frage stellen im Hilfe-Chat</div></span>${IC.chevR}</button>
    <button class="card cb-slim tap" data-act="feedback"><span class="grow"><div class="t">Fehler gefunden oder eine Idee?</div><div class="s">Feedback geben</div></span>${IC.chevR}</button>`;
  return {
    top: topbar('Dashboard', { right: `${streakHtml()}<button class="icon-btn" data-act="settings" aria-label="Einstellungen">${IC.gear}</button>` }),
    html
  };
}
function minutesTxt(m) { return `${m} Minute${m === 1 ? '' : 'n'}`; }
function fmtMin(m) { return m >= 60 ? `${Math.floor(m / 60)}:${pad(m % 60)} h` : `${m} Min`; }
function heroHtml(name, color, meta, when, btn) {
  return `<div class="card hero">
    <svg class="art" viewBox="0 0 24 24" fill="none" stroke="${hexA(color, .35)}" stroke-width="1.6" stroke-linecap="round"><path d="m6.2 6.2 11.6 11.6M3.8 9.7l5.9-5.9M14.3 20.2l5.9-5.9M2.4 11.1l1.4 1.4m7.3-11.1 1.4 1.4m-.1 18.4 1.4 1.4m7.3-11.1 1.4 1.4"/></svg>
    ${when ? `<div class="when">${esc(when)}</div>` : ''}<div class="name">${esc(name)}</div><div class="meta">${esc(meta)}</div>${btn}</div>`;
}

/* ---------- Ansicht: Training ---------- */
function marksHtml(list) {
  const vis = list.filter(o => !o.skipped);
  if (!vis.length) return '';
  const cols = vis.slice(0, 3).map(o => {
    const s = o.sessionId && getSession(o.sessionId);
    const tpl = tplById(o.templateId);
    return s ? s.color : tpl ? tpl.color : '#888';
  });
  if (cols.length === 1) return `<span class="mark"><i style="background:${cols[0]};border-radius:5px"></i></span>`;
  return `<span class="mark two" style="width:${cols.length * 9}px">${cols.map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
}
function calDayHtml(d, occ, out) {
  const t = todayISO();
  const list = occ.filter(o => o.date === d);
  const done = finishedOn(d);
  const cls = ['cal-day', d === UI.selDay ? 'sel' : '', d === t ? 'today' : '', out ? 'out' : ''].join(' ');
  const num = done ? `<span class="done-ic">${IC.checkCircle}</span>` : `<span class="n">${parse(d).getDate()}</span>`;
  return `<button class="${cls}" data-act="selDay" data-date="${d}">${num}<span class="marks">${done ? '' : marksHtml(list)}</span></button>`;
}
function viewTraining() {
  const t = todayISO();
  if (!UI.selDay) UI.selDay = t;
  const sel = UI.selDay;
  let cal = '';
  if (UI.calMode === 'week') {
    const ws = weekStart(sel), we = addDays(ws, 6);
    const occ = occurrences(ws, we);
    cal = `<div class="cal-head"><div class="lbl">${fmtMed(sel)}</div><div class="nav">
        <button class="icon-btn" data-act="calShift" data-d="-1" aria-label="Zurück">${IC.chevL}</button>
        <button class="icon-btn" data-act="calShift" data-d="1" aria-label="Weiter">${IC.chevR}</button>
        <button class="icon-btn" data-act="trainMenu" aria-label="Menü">${IC.dots}</button></div></div>
      <div class="cal-grid">${WD_SHORT.map(w => `<div class="wd">${w}</div>`).join('')}${[...Array(7)].map((_, i) => calDayHtml(addDays(ws, i), occ)).join('')}</div>`;
  } else {
    const a = parse(sel);
    const first = iso(new Date(a.getFullYear(), a.getMonth(), 1));
    const last = iso(new Date(a.getFullYear(), a.getMonth() + 1, 0));
    const occ = occurrences(first, last);
    let cells = '';
    for (let i = 0; i < wdOf(first); i++) cells += '<div></div>';
    for (let d = first; d <= last; d = addDays(d, 1)) cells += calDayHtml(d, occ);
    cal = `<div class="cal-head"><div class="lbl">${MONTHS[a.getMonth()]} ${a.getFullYear()}</div><div class="nav">
        <button class="icon-btn" data-act="calShift" data-d="-1" aria-label="Zurück">${IC.chevL}</button>
        <button class="icon-btn" data-act="calShift" data-d="1" aria-label="Weiter">${IC.chevR}</button>
        <button class="icon-btn" data-act="trainMenu" aria-label="Menü">${IC.dots}</button></div></div>
      <div class="cal-grid">${WD_SHORT.map(w => `<div class="wd">${w}</div>`).join('')}${cells}</div>`;
  }
  let html = `<div class="calbox" id="calbox">${cal}</div>`;
  const items = occurrences(sel, sel);
  html += items.map(workoutCardHtml).join('');
  if (!items.length) html += `<div class="card empty">${sel === t ? 'Heute ist Ruhetag.' : `${fmtDay(sel)}: kein Training geplant.`}</div>`;
  html += `<button class="btn block" data-act="addExtra" data-date="${sel}">${IC.plus} Training hinzufügen</button>`;
  return {
    top: topbar('Training', { right: streakHtml() }),
    html
  };
}
function workoutCardHtml(o) {
  const tpl = tplById(o.templateId);
  const sess = o.sessionId && getSession(o.sessionId);
  const name = sess ? sess.name : tpl ? tpl.name : 'Gelöschte Vorlage';
  const color = sess ? sess.color : tpl ? tpl.color : '#888';
  const items = sess ? sess.items : tpl ? tpl.items : [];
  const st = tplStats(items, it => exById(it.exerciseId));
  const status = occStatus(o);
  const stCls = { ok: 'ok', run: 'run', miss: 'miss', skip: 'plan', '': 'plan' }[status.cls];
  let stText = status.label;
  if (o.moved && !sess) stText += ` · verschoben von ${WD_SHORT[wdOf(o.origDate)]}`;
  if (o.extra && !sess) stText += ' · Zusatz';
  const timeTxt = sess ? (sess.finishedAt ? minutesTxt(sessionMinutes(sess)) : `seit ${fmtElapsed(sess)}`) : `≈ ${st.minutes} Minuten`;
  const setsTxt = sess ? `${doneSets(sess)}/${st.sets} Sätze` : exCount(items.length);
  return `<div class="wcard${o.skipped ? ' skipped' : ''}" data-act="occ" data-key="${esc(o.key)}" data-date="${o.date}" role="button">
    <div class="wc-head"><div class="wc-icon" style="background:${hexA(color, .22)};color:${color}">${IC.dumbbell}</div>
      <div class="wc-title"><div class="n">${esc(name)}</div><div class="st ${stCls}">${esc(stText)}</div></div>
      <button class="icon-btn" data-act="occMenu" data-key="${esc(o.key)}" data-date="${o.date}" aria-label="Optionen">${IC.dotsV}</button></div>
    <div class="wc-meta"><div>${IC.clock}<span>${timeTxt}</span></div><div>${IC.list}<span>${setsTxt}</span></div>
      ${st.muscles.length ? `<div class="full">${IC.person}<span class="ell">${esc(st.muscles.join(', '))}</span></div>` : ''}</div>
    ${items.length ? `<div class="wc-tiles">${items.slice(0, 5).map(it => tileHtml(exById(it.exerciseId))).join('')}</div>` : ''}</div>`;
}

/* ---------- Vorschau eines geplanten Trainings ---------- */
function viewPreview() {
  const p = UI.preview;
  const o = findOcc(p.key, p.date);
  if (!o) return null;
  if (o.sessionId) { UI.preview = null; UI.sessionId = o.sessionId; return viewSession(); }
  const tpl = tplById(o.templateId);
  if (!tpl) return null;
  const st = tplStats(tpl.items, it => exById(it.exerciseId));
  let html = `<div class="pills"><span class="pill">${IC.cal}${fmtDay(o.date)}</span><span class="pill">${IC.clock}≈ ${st.minutes} Minuten</span><span class="pill">${IC.list}${exCount(tpl.items.length)}</span></div>`;
  if (!tpl.items.length) html += `<div class="card empty">Diese Vorlage hat noch keine Übungen.<div style="margin-top:12px"><button class="btn sm accent" data-act="editTplPreview">Übungen hinzufügen</button></div></div>`;
  const cb = comebackInfo(o.date);
  const fake = { id: 'vorschau', date: o.date };
  if (cb && tpl.id === cb.templateId) {
    fake.comeback = { pct: cb.pct, week: cb.week, weeks: cb.weeks };
    html = html.replace('</div>', `<span class="pill hl">${IC.repeat}Wiedereinstieg · Woche ${cb.week}/${cb.weeks} · ${Math.round(cb.pct * 100)} %</span></div>`);
  }
  for (const it of tpl.items) {
    const ex = exById(it.exerciseId);
    if (!ex) continue;
    const item = makeItem(ex, it.sets, it.repMin, it.repMax, fake);
    const w = item.sets[0] && item.sets[0].weight;
    const inf = w != null ? `${satz(item.sets.length)} × ${fmtNum(w)} kg` : `${satz(item.sets.length)} × ${it.repMin}–${it.repMax} Wdh`;
    html += `<button class="ex-card" data-act="exInfo" data-id="${ex.id}">${tileHtml(ex)}<div class="grow"><div class="mg">${esc(ex.muscle)}</div><div class="nm">${esc(ex.name)}</div><div class="inf">${inf}</div>${item.adj ? adjTag(item.adj) : progTag(item, ex)}</div><span class="side">${IC.chevR}</span></button>`;
  }
  return {
    full: true,
    top: topbar(tpl.name, { back: 'closePreview', right: `<button class="icon-btn" data-act="occMenu" data-key="${esc(o.key)}" data-date="${o.date}" aria-label="Optionen">${IC.dotsV}</button>` }),
    html,
    bar: `<button class="btn spread" data-act="editTplPreview">Bearbeiten ${IC.edit}</button><button class="btn white spread" data-act="startPreview">Starten ${IC.play}</button>`
  };
}

/* ---------- Trainingsmodus ---------- */
function ringHtml(done, total) {
  const r = 16, c = 2 * Math.PI * r, f = total ? done / total : 0;
  return `<svg class="progress-ring" viewBox="0 0 40 40"><circle class="bg" cx="20" cy="20" r="${r}"/><circle class="fg" cx="20" cy="20" r="${r}" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/></svg>`;
}
function viewSession() {
  const s = getSession(UI.sessionId);
  const total = s.items.reduce((n, it) => n + it.sets.length, 0);
  let html = `<div class="pills"><span class="pill">${IC.cal}${fmtDay(s.date)}</span><span class="pill" id="elapsed">${IC.clock}${s.finishedAt ? minutesTxt(sessionMinutes(s)) : fmtElapsed(s)}</span><span class="pill${s.finishedAt ? ' hl' : ''}">${IC.check}${doneSets(s)}/${total} Sätze</span></div>`;
  const ciTxt = checkinLabel(s);
  if (ciTxt || s.comeback) {
    html += `<button class="card ci-banner tap" data-act="ciEdit"><div class="grow">${s.comeback ? `<div class="t">Wiedereinstieg · Woche ${s.comeback.week}/${s.comeback.weeks} · ${Math.round(s.comeback.pct * 100)} % Gewicht</div>` : ''}
      ${ciTxt ? `<div class="${s.comeback ? 's' : 't'}">Tagesform: ${esc(ciTxt)}</div>` : ''}<div class="s">Angepasste Übungen sind markiert. Tippen zum Ändern.</div></div>${IC.chevR}</button>`;
  }
  if (!s.items.length) html += '<div class="card empty">Noch keine Übungen. Füge unten Übungen hinzu.</div>';
  for (const it of s.items) {
    const ex = exById(it.exerciseId);
    const done = it.sets.filter(x => x.done);
    const allDone = it.sets.length && done.length === it.sets.length;
    let inf;
    if (done.length) {
      const top = done.reduce((a, b) => (b.weight || 0) > (a.weight || 0) ? b : a, done[0]);
      inf = `${done.length}/${it.sets.length} Sätze · bis ${fmtNum(top.weight)} kg`;
    } else {
      const w = it.sets[0] && it.sets[0].sw;
      inf = w != null ? `${satz(it.sets.length)} × ${fmtNum(w)} kg` : `${satz(it.sets.length)} × ${it.repMin}–${it.repMax} Wdh`;
    }
    html += `<button class="ex-card${allDone ? ' done' : ''}" data-act="openSet" data-item="${it.id}">${tileHtml(ex)}
      <div class="grow"><div class="mg">${esc(ex ? ex.muscle : '')}</div><div class="nm">${esc(ex ? ex.name : it.name)}</div><div class="inf">${inf}</div>${it.adj ? (it.adj.level !== 'comeback' ? adjTag(it.adj) : '') : progTag(it, ex)}</div>
      <span class="side">${allDone ? IC.checkCircle : ringHtml(done.length, it.sets.length)}</span></button>`;
  }
  if (s.items.length > 1) html += `<button class="btn block order-open" data-act="openOrder">${IC.sort} Reihenfolge ändern</button>`;
  return {
    full: true,
    top: topbar(s.name, { back: 'closeSession', right: `<button class="icon-btn" data-act="sessMenu" aria-label="Optionen">${IC.dotsV}</button>` }),
    html,
    bar: s.finishedAt
      ? `<button class="btn spread" data-act="sessAddEx">Hinzufügen ${IC.plus}</button><button class="btn white spread" data-act="closeSession">Fertig ${IC.check}</button>`
      : `<button class="btn spread" data-act="sessAddEx">Hinzufügen ${IC.plus}</button><button class="btn white spread" data-act="finishSession">Beenden ${IC.play}</button>`
  };
}
function firstOpenSet(it) { const i = it.sets.findIndex(x => !x.done); return i >= 0 ? i : Math.max(0, it.sets.length - 1); }
function openSetSheet(itemId) {
  const it = getSession(UI.sessionId).items.find(x => x.id === itemId);
  openSheet({ full: true, swipe: true, ctx: { itemId, active: firstOpenSet(it) }, render: renderSetSheet });
}
/* Nachbar in der Trainingsliste, für seitliches Wischen */
function neighborItem(dir) {
  const s = getSession(UI.sessionId), d = topSheet();
  if (!s || !d || !d.swipe) return null;
  return s.items[s.items.findIndex(x => x.id === d.ctx.itemId) + dir] || null;
}
/* Nächste Übung mit offenen Sätzen, zuerst nach der aktuellen, dann von vorn */
function nextOpenItem(s, itemId) {
  const i = s.items.findIndex(x => x.id === itemId);
  return [...s.items.slice(i + 1), ...s.items.slice(0, Math.max(0, i))].find(x => x.sets.some(y => !y.done)) || null;
}
function showItem(itemId, dir) {
  const d = topSheet();
  const it = getSession(UI.sessionId).items.find(x => x.id === itemId);
  flushFocus();
  Object.assign(d.ctx, { itemId, active: firstOpenSet(it), editing: false, _dir: dir });
  renderSheets(); render();
}
function stepperHtml(label, field, input, mode, value) {
  return `<div class="stp"><div class="l">${label}</div><input inputmode="${mode}" data-in="${input}" data-ch="stDone" value="${value}" placeholder="–" aria-label="${label}">
    <div class="c"><button data-act="stp" data-f="${field}" data-d="-1" aria-label="${label} weniger">${IC.minus}</button><button data-act="stp" data-f="${field}" data-d="1" aria-label="${label} mehr">${IC.plus}</button></div></div>`;
}
function renderSetSheet(ctx) {
  const s = getSession(UI.sessionId);
  const idx = s ? s.items.findIndex(x => x.id === ctx.itemId) : -1;
  const it = s && s.items[idx];
  if (!it) return { body: '' };
  const ex = exById(it.exerciseId);
  if (ctx.active >= it.sets.length) ctx.active = Math.max(0, it.sets.length - 1);
  const a = it.sets[ctx.active];
  let body = `<div class="set-head">${tileHtml(ex)}<div class="grow"><div class="mg">${esc(ex ? ex.muscle : '')} · ${satz(it.sets.length)} · ${it.repMin}–${it.repMax} Wdh</div><div class="nm">${esc(ex ? ex.name : it.name)}</div></div></div>`;
  if (a && a.sr != null) {
    body += `<div class="sugg-line"><span>Vorschlag Satz ${ctx.active + 1}</span><b>${a.sw != null ? `${fmtNum(a.sw)} kg × ${a.sr}` : `${a.sr} Wdh`}${a.srir != null ? ` · RIR ${a.srir}` : ''}</b></div>`;
  }
  body += `<div class="set-table"><div class="th"><div>SATZ</div><div>WDH</div><div>KG</div><div>RIR</div></div>`;
  it.sets.forEach((x, i) => {
    const cls = ['tr', x.done ? 'done' : '', i === ctx.active ? 'active' : ''].join(' ');
    const v = (val, f) => val == null ? '-' : f(val);
    const sg = !x.done && i !== ctx.active ? 'sg' : '';
    body += `<button class="${cls}" data-act="selSet" data-i="${i}"><div class="no">${x.done ? '✓' : i + 1}</div>
      <div class="${sg}">${v(x.reps, String)}</div><div class="${sg}">${v(x.weight, fmtNum)}</div><div class="${sg}">${v(x.rir, String)}</div></button>`;
  });
  body += `</div>`;
  if (a) {
    body += `<div class="steppers">${stepperHtml('WDH', 'reps', 'stReps', 'numeric', a.reps ?? '')}${stepperHtml('KG', 'weight', 'stWeight', 'decimal', inNum(a.weight))}${stepperHtml('RIR', 'rir', 'stRir', 'numeric', a.rir ?? '')}</div>`;
  }
  body += `<div class="set-links"><button class="link" data-act="addSet">+ Satz</button>
    ${a && a.done ? '<button class="link" data-act="unsetSet">Als offen markieren</button>' : ''}<button class="link" data-act="removeSet" ${it.sets.length ? '' : 'disabled'}>− Satz</button></div>`;
  if (it.adj) body += adjBox(it, s);
  else if (it.prog) body += progBox(it, ex);
  const last = Progression.lastPerformance(S, it.exerciseId, s.id, s.date);
  body += `<div class="set-info">${last
    ? `Letztes Mal (${fmtShort(last.date)}): ${last.sets.map(x => `<b>${fmtNum(x.weight)}</b>×${x.reps}${x.rir != null ? ` @${x.rir}` : ''}`).join(' · ')}`
    : 'Noch keine Historie. Trage dein Startgewicht ein, ab dem nächsten Mal bekommst du Vorschläge.'}</div>`;
  let main;
  if (!a) main = '<button class="btn white" data-act="addSet">Satz hinzufügen</button>';
  else if (it.sets.every(x => x.done) && !ctx.editing) {
    const n = s.finishedAt ? s.items[idx + 1] : nextOpenItem(s, it.id);
    const nx = n && exById(n.exerciseId);
    main = n ? `<button class="btn white spread" data-act="nextItem" data-item="${n.id}"><span class="ell">Weiter: ${esc(nx ? nx.name : n.name)}</span> ${IC.chevR}</button>`
      : s.finishedAt ? `<button class="btn white spread" data-act="sheetClose">Fertig ${IC.check}</button>`
      : `<button class="btn white spread" data-act="finishSession">Training beenden ${IC.check}</button>`;
  } else main = `<button class="btn white spread" data-act="saveSet">${a.done ? 'Fertig' : `Satz ${ctx.active + 1} speichern`} ${IC.check}</button>`;
  return { title: `Übung ${idx + 1} von ${s.items.length}`, body, foot: `<div class="rest-slot">${restHtml(s)}</div><div class="set-actions"><button class="gear" data-act="itemMenu" aria-label="Optionen">${IC.gear}</button>${main}</div>` };
}
function openItemMenu(itemId) {
  openSheet({
    ctx: { itemId },
    render({ itemId }) {
      const s = getSession(UI.sessionId);
      const idx = s.items.findIndex(x => x.id === itemId);
      const it = s.items[idx];
      if (!it) return { title: '', body: '' };
      const body = `<label class="field"><span>Wiederholungsbereich für dieses Training</span>
        <span class="range-in"><input inputmode="numeric" data-in="imMin" value="${it.repMin}"><span>–</span><input inputmode="numeric" data-in="imMax" value="${it.repMax}"></span></label>
        <div class="stack">
        <button class="btn block" data-act="imMove" data-d="-1" ${idx === 0 ? 'disabled' : ''}>Nach oben</button>
        <button class="btn block" data-act="imMove" data-d="1" ${idx === s.items.length - 1 ? 'disabled' : ''}>Nach unten</button>
        ${exerciseHistory(it.exerciseId).length ? `<button class="btn block" data-act="showProgress" data-id="${it.exerciseId}">Verlauf ansehen</button>` : ''}
        <button class="btn danger block" data-act="imRemove">Übung aus Training entfernen</button></div>`;
      return { title: it.name, body };
    }
  });
}
/* Reihenfolge der Übungen im laufenden Training: ziehen am Griff oder Pfeile */
function openOrderSheet() {
  openSheet({
    full: true,
    render() {
      const s = getSession(UI.sessionId);
      if (!s) return { title: '', body: '' };
      let body = '<p class="small muted" style="margin:0 4px 12px">Halte den Griff rechts und zieh die Übung an die gewünschte Stelle. Die Änderung gilt nur für dieses Training.</p><div class="list order-list">';
      s.items.forEach((it, i) => {
        const ex = exById(it.exerciseId);
        const done = it.sets.filter(x => x.done).length;
        body += `<div class="order-row" data-oi="${it.id}">${tileHtml(ex)}
          <div class="grow"><div class="t">${esc(ex ? ex.name : it.name)}</div><div class="small muted">${done}/${satz(it.sets.length)}</div></div>
          <button class="icon-btn" data-act="orderMove" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Nach oben">${IC.up}</button>
          <button class="icon-btn" data-act="orderMove" data-d="1" ${i === s.items.length - 1 ? 'disabled' : ''} aria-label="Nach unten">${IC.down}</button>
          <span class="drag-h" aria-hidden="true">${IC.grip}</span></div>`;
      });
      body += '</div>';
      return { title: 'Reihenfolge ändern', body, foot: `<button class="btn white block" data-act="sheetClose">Fertig ${IC.check}</button>` };
    }
  });
}
function moveSessionItem(id, to) {
  const s = getSession(UI.sessionId);
  const from = s.items.findIndex(x => x.id === id);
  if (from < 0 || to < 0 || to >= s.items.length || to === from) return;
  const [it] = s.items.splice(from, 1);
  s.items.splice(to, 0, it);
  save(); renderSheets(); render();
}

/* ---------- Ansicht: Statistiken ---------- */
function viewStats() {
  let html = `<div class="tabs-u"><button class="${UI.statTab === 'training' ? 'on' : ''}" data-act="statTab" data-t="training">Training</button>
    <button class="${UI.statTab === 'bw' ? 'on' : ''}" data-act="statTab" data-t="bw">Körpergewicht</button></div>`;
  html += UI.statTab === 'bw' ? statsBwHtml() : statsTrainingHtml();
  return { top: topbar('Statistiken'), html };
}
function statsTrainingHtml() {
  const t = todayISO();
  const fin = S.sessions.filter(s => s.finishedAt);
  const ws = weekStart(t), ms = t.slice(0, 8) + '01';
  let html = `<div class="stats3"><div class="stat"><div class="v">${fin.filter(s => s.date >= ws && s.date <= t).length}</div><div class="l">diese Woche</div></div>
    <div class="stat"><div class="v">${fin.filter(s => s.date >= ms && s.date <= t).length}</div><div class="l">diesen Monat</div></div>
    <div class="stat"><div class="v">${fin.length}</div><div class="l">gesamt</div></div></div>`;
  const ids = new Set();
  for (const s of fin) for (const it of s.items) if (it.sets.some(x => x.done)) ids.add(it.exerciseId);
  if (!ids.size) return html + '<div class="card empty">Sobald du ein Training abschließt, siehst du hier deinen Fortschritt pro Übung.</div>';
  const byMuscle = {};
  for (const id of ids) {
    const ex = exById(id);
    const m = ex ? ex.muscle : 'Sonstige';
    const h = exerciseHistory(id);
    if (!h.length) continue;
    (byMuscle[m] = byMuscle[m] || []).push({ id, ex, h });
  }
  const order = [...MUSCLES, 'Sonstige'];
  for (const m of order) {
    const list = byMuscle[m];
    if (!list) continue;
    list.sort((a, b) => b.h[b.h.length - 1].date.localeCompare(a.h[a.h.length - 1].date));
    html += `<div class="sec">${esc(m)} ${IC.chevR}</div>`;
    for (const { id, ex, h: hAll } of list) {
      const hc = hAll.filter(x => !x.adj);
      const h = hc.length ? hc : hAll;
      const win = h.slice(-7);
      const pts = win.map(x => ({ v: Math.round(x.e1rm * 10) / 10, ...dateLabels(x.date) }));
      const diff = win.length > 1 ? win[win.length - 1].e1rm - win[0].e1rm : 0;
      html += `<div class="card stat-card tap" data-act="showProgress" data-id="${id}"><div class="hd"><div class="grow"><div class="ttl">${esc(ex ? ex.name : 'Übung')}</div>
        <div class="sb">Letzte ${win.length} Training${win.length === 1 ? '' : 's'} · e1RM</div></div>${win.length > 1 ? chgHtml(diff) : ''}<span class="chg flat">${IC.chevR}</span></div>
        ${lineChart(pts, COLORS[0], { emptyText: `Erst eine Einheit: ${fmtNum(Math.round(win[0].e1rm * 10) / 10)} kg e1RM am ${fmtShort(win[0].date)}` })}</div>`;
    }
  }
  html += '<p class="small muted" style="margin:4px 6px">e1RM = geschätztes Maximalgewicht für eine Wiederholung, berechnet aus Gewicht, Wiederholungen und RIR. Bewusst leichtere Einheiten (Tagesform, Schmerzen, Wiedereinstieg) fließen nicht in die Kurven ein.</p>';
  return html;
}
function statsBwHtml() {
  const e = bwEntries();
  let html = '';
  if (!e.length) return '<div class="card empty">Noch kein Gewicht eingetragen. Das geht auf dem Dashboard oder hier.<div style="margin-top:12px"><button class="btn sm accent" data-act="bwAdd">Gewicht eintragen</button></div></div>';
  const last7 = e.slice(-7);
  const cur = e[e.length - 1];
  const green = '#34c759';
  html += `<div class="card stat-card"><div class="hd"><div class="grow"><div class="ttl">Körpergewicht</div><div class="sb">${last7.length === 1 ? 'Letzter Eintrag' : `Letzte ${last7.length} Einträge`}</div></div>
    <span class="chg flat"><span class="big">${fmtNum(cur.kg)} kg</span></span>${last7.length > 1 ? chgHtml(cur.kg - last7[0].kg) : ''}</div>
    ${lineChart(last7.map(x => ({ v: x.kg, l1: WD_SHORT[wdOf(x.date)], l2: String(parse(x.date).getDate()) })), green, { emptyText: 'Ab zwei Einträgen erscheint hier ein Diagramm.' })}</div>`;
  const t = todayISO();
  const last30 = e.filter(x => x.date >= addDays(t, -29));
  if (last30.length > 2) {
    html += `<div class="card stat-card"><div class="hd"><div class="grow"><div class="ttl">Letzte 30 Tage</div><div class="sb">${last30.length} Einträge</div></div>${chgHtml(last30[last30.length - 1].kg - last30[0].kg)}</div>
      ${lineChart(last30.map(x => ({ v: x.kg, ...dateLabels(x.date) })), green)}</div>`;
  }
  if (e.length > 30) {
    html += `<div class="card stat-card"><div class="hd"><div class="grow"><div class="ttl">Gesamt</div><div class="sb">seit ${fmtShort(e[0].date)}</div></div>${chgHtml(cur.kg - e[0].kg)}</div>
      ${lineChart(e.map(x => ({ v: x.kg, ...dateLabels(x.date) })), green)}</div>`;
  }
  html += `<div class="sec">Einträge</div><div class="list">${[...e].reverse().slice(0, 60).map(x => `<button class="row" data-act="bwEdit" data-date="${x.date}"><span class="grow"><div class="t">${fmtNum(x.kg)} kg</div><div class="s">${fmtLong(x.date)}</div></span>${IC.chevR}</button>`).join('')}</div>
    <button class="btn block" data-act="bwAdd">${IC.plus} Eintrag hinzufügen</button>`;
  return html;
}
function openProgress(exId) {
  openSheet({
    full: true,
    ctx: { exId },
    render({ exId }) {
      const ex = exById(exId);
      const h = exerciseHistory(exId);
      if (!h.length) return { title: ex ? ex.name : '', body: '<div class="empty">Noch keine abgeschlossenen Sätze.</div>' };
      const m = METRICS[UI.metric] || METRICS.e1rm;
      const bestW = h.reduce((b, x) => (x.top.weight || 0) > (b.top.weight || 0) ? x : b, h[0]);
      const best1 = h.reduce((b, x) => x.e1rm > b.e1rm ? x : b, h[0]);
      const hc = h.filter(x => !x.adj);
      const pts = (hc.length ? hc : h).map(x => ({ v: Math.round(m.get(x) * 10) / 10, ...dateLabels(x.date) }));
      let body = `<div class="seg" style="margin-bottom:12px">${Object.entries(METRICS).map(([k, mm]) => `<button class="${UI.metric === k ? 'on' : ''}" data-act="metric" data-m="${k}">${mm.label}</button>`).join('')}</div>
        <div class="card stat-card" style="padding-top:8px">${lineChart(pts, COLORS[0])}</div>
        <div class="grid2" style="margin-bottom:12px">
          <div class="stat"><div class="v">${fmtNum(bestW.top.weight)}<span class="small muted"> kg</span></div><div class="l">Bestes Gewicht · ${bestW.top.reps} Wdh · ${fmtShort(bestW.date)}</div></div>
          <div class="stat"><div class="v">${fmtNum(Math.round(best1.e1rm * 10) / 10)}<span class="small muted"> kg</span></div><div class="l">Bestes e1RM · ${fmtShort(best1.date)}</div></div></div>
        <div class="sec">Verlauf</div><div class="list">`;
      for (const x of [...h].reverse()) {
        body += `<button class="row" data-act="openSession" data-id="${x.sessionId}"><span class="grow"><div class="t small">${fmtDay(x.date)}${x.adj ? ' <span class="adj-mini">angepasst</span>' : ''}</div>
          <div class="hist-sets">${x.sets.map(st => `<span>${fmtNum(st.weight)} × ${st.reps}${st.rir != null ? ` <span class="muted">@${st.rir}</span>` : ''}</span>`).join('')}</div></span>${IC.chevR}</button>`;
      }
      body += '</div>';
      return { title: ex ? ex.name : 'Verlauf', body };
    }
  });
}
function openBwSheet(date) {
  const exists = S.bodyweights[date] != null;
  const last = bwLast(date);
  openSheet({ draft: true,
    ctx: { date, orig: exists ? date : null, val: exists ? inNum(S.bodyweights[date]) : last ? inNum(last.kg) : '' },
    render(ctx) {
      return {
        title: ctx.orig ? 'Eintrag bearbeiten' : 'Gewicht eintragen',
        body: `<label class="field"><span>Datum</span><input type="date" data-in="bwDate" value="${ctx.date}" max="${todayISO()}"></label>
          <label class="field"><span>Gewicht in kg</span><input inputmode="decimal" data-in="bwVal" value="${esc(ctx.val)}" placeholder="z. B. 74,5"></label>
          <div class="stack"><button class="btn white block" data-act="bwSave">Speichern</button>
          ${ctx.orig ? '<button class="btn danger block" data-act="bwDelete">Eintrag löschen</button>' : ''}</div>`
      };
    }
  });
}

/* ---------- Sheets: Training-Menüs ---------- */
function openOccMenu(key, date) {
  const o = findOcc(key, date);
  if (!o) { toast('Termin nicht gefunden'); return; }
  openSheet({
    ctx: { o },
    render({ o }) {
      const tpl = tplById(o.templateId);
      const sess = o.sessionId && getSession(o.sessionId);
      let body = `<div class="muted small" style="margin-bottom:8px">${fmtLong(o.date)}${o.moved ? ` · ursprünglich ${fmtDay(o.origDate)}` : ''}</div>`;
      if (sess) body += `<button class="btn white block" data-act="openSession" data-id="${sess.id}">${sess.finishedAt ? 'Training ansehen' : 'Training fortsetzen'}</button>`;
      if (!sess && !o.skipped) {
        const ws = weekStart(o.date);
        body += `<div class="sec">Verschieben</div><div class="week-chips">`;
        for (let i = 0; i < 7; i++) {
          const d = addDays(ws, i);
          body += `<button class="${d === o.date ? 'on' : ''}${d === o.origDate && d !== o.date ? ' orig' : ''}" data-act="moveTo" data-date="${d}">${WD_SHORT[i]}<b>${parse(d).getDate()}</b></button>`;
        }
        body += `</div><label class="field"><span>Oder anderes Datum</span><input type="date" data-ch="moveDate" value="${o.date}"></label>`;
        if (o.moved) body += `<button class="btn block" data-act="moveTo" data-date="${o.origDate}">Zurück auf ${fmtDay(o.origDate)}</button>`;
        body += `<p class="small muted">Verschiebt nur diesen Termin. Feste Wochentage änderst du im Wochenplan.</p>`;
      }
      body += '<div class="stack" style="margin-top:12px">';
      if (tpl) body += `<button class="btn block" data-act="editTpl" data-id="${tpl.id}">Vorlage „${esc(tpl.name)}“ bearbeiten</button>`;
      if (!sess) {
        if (o.extra) body += `<button class="btn danger block" data-act="removeExtra">Zusatztraining entfernen</button>`;
        else if (o.skipped) body += `<button class="btn block" data-act="skipOcc" data-v="0">Wiederherstellen</button>`;
        else body += `<button class="btn danger block" data-act="skipOcc" data-v="1">Diesen Termin auslassen</button>`;
      }
      body += '</div>';
      return { title: sess ? sess.name : tpl ? tpl.name : 'Termin', body };
    }
  });
}
function openTrainMenu() {
  openSheet({
    render() {
      return {
        title: 'Training',
        body: `<div class="list">
          <button class="row" data-act="calMode"><span class="grow"><div class="t">${UI.calMode === 'week' ? 'Monatsansicht' : 'Wochenansicht'}</div></span>${IC.cal}</button>
          <button class="row" data-act="weekPlan"><span class="grow"><div class="t">Wochenplan</div><div class="s">Feste Trainingstage festlegen</div></span>${IC.chevR}</button>
          <button class="row" data-act="templates"><span class="grow"><div class="t">Vorlagen</div><div class="s">Push, Pull und weitere bearbeiten</div></span>${IC.chevR}</button>
          <button class="row" data-act="catalog"><span class="grow"><div class="t">Übungskatalog</div><div class="s">${S.exercises.filter(e => !e.hidden).length} Übungen</div></span>${IC.chevR}</button>
          <button class="row" data-act="calToday"><span class="grow"><div class="t">Zu heute springen</div></span>${IC.chevR}</button></div>`
      };
    }
  });
}
function openSessMenu() {
  openSheet({
    render() {
      const s = getSession(UI.sessionId);
      return {
        title: s.name,
        body: `<label class="field"><span>Datum des Trainings</span><input type="date" data-ch="sessDate" value="${s.date}"></label>
          <div class="stack">${s.items.length > 1 ? '<button class="btn block" data-act="openOrder">Reihenfolge ändern</button>' : ''}${s.finishedAt ? '' : '<button class="btn block" data-act="ciEdit">Tagesform ändern</button>'}${s.finishedAt ? '<button class="btn block" data-act="reopenSession">Training wieder öffnen</button>' : '<button class="btn white block" data-act="finishSession">Training beenden</button>'}
          <button class="btn danger block" data-act="deleteSession">Training löschen</button></div>`
      };
    }
  });
}

/* ---------- Sheets: Wochenplan & Vorlagen ---------- */
function openWeekPlan() {
  const p = latestPlan();
  const days = Array(7).fill('');
  if (p) for (const s of p.slots) if (tplById(s.templateId)) days[s.weekday] = s.templateId;
  const t = todayISO();
  openSheet({ draft: true,
    ctx: { days, from: p && p.validFrom > t ? p.validFrom : t },
    render(ctx) {
      let body = '<div class="list">';
      for (let i = 0; i < 7; i++) {
        body += `<div class="wp-row"><div>${WD_LONG[i]}</div><select data-ch="wpDay" data-i="${i}"><option value="">Ruhetag</option>
          ${S.templates.map(x => `<option value="${x.id}" ${ctx.days[i] === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>`;
      }
      body += `</div><label class="field"><span>Gültig ab</span><input type="date" data-ch="wpFrom" value="${ctx.from}"></label>
        <button class="btn white block" data-act="savePlan">Wochenplan speichern</button>
        <p class="small muted">${p ? `Aktueller Plan gilt seit ${fmtLong(p.validFrom)}. ` : ''}Termine vor dem Datum bleiben unverändert. Einzeln verschobene Termine an Tagen, die es im neuen Plan nicht mehr gibt, werden zurückgesetzt.</p>`;
      return { title: 'Wochenplan', body };
    }
  });
}
function openTemplates() {
  openSheet({
    render() {
      return {
        title: 'Vorlagen',
        body: `<div class="list">${S.templates.map(t => {
          const st = tplStats(t.items, it => exById(it.exerciseId));
          return `<button class="row" data-act="editTpl" data-id="${t.id}"><span class="wc-icon" style="width:44px;height:44px;border-radius:12px;background:${hexA(t.color, .22)};color:${t.color}">${IC.dumbbell}</span>
            <span class="grow"><div class="t">${esc(t.name)}</div><div class="s">${exCount(t.items.length)} · ${st.sets} Sätze · ≈ ${st.minutes} Min</div></span>${IC.chevR}</button>`;
        }).join('')}</div><button class="btn block" data-act="newTpl">${IC.plus} Neue Vorlage</button>`
      };
    }
  });
}
function openTplEditor(id) {
  openSheet({
    full: true,
    ctx: { id },
    render({ id }) {
      const t = tplById(id);
      if (!t) return { title: '', body: '<div class="empty">Vorlage gelöscht</div>' };
      let body = `<label class="field"><span>Name</span><input data-in="tplName" value="${esc(t.name)}" maxlength="40"></label>
        <label class="field"><span>Farbe</span></label><div class="colors">${COLORS.map(c => `<button class="${c === t.color ? 'on' : ''}" style="background:${c}" data-act="tplColor" data-c="${c}" aria-label="Farbe"></button>`).join('')}</div>
        <div class="sec">Übungen</div>`;
      if (!t.items.length) body += `<div class="card empty">Noch keine Übungen. Füge Übungen aus dem Katalog hinzu.</div>`;
      else {
        body += '<div class="list">';
        t.items.forEach((it, i) => {
          const ex = exById(it.exerciseId) || { name: 'Unbekannte Übung', muscle: '', equipment: '' };
          body += `<div class="ti-item" data-ti="${it.id}">
            <div class="ti-head">${tileHtml(ex, '')}<div class="grow"><div class="t">${esc(ex.name)}</div><div class="small muted">${esc(ex.muscle)} · ${esc(ex.equipment)}</div></div></div>
            <div class="ti-ctrl"><span class="lab">Sätze</span>
              <span><span class="stepper"><button data-act="tiSets" data-d="-1">−</button><span class="v">${it.sets}</span><button data-act="tiSets" data-d="1">+</button></span></span>
              <span class="lab">Wdh-Bereich</span>
              <span class="range-in"><input inputmode="numeric" data-in="tiMin" data-ch="tiRange" value="${it.repMin}" aria-label="Minimum"><span>–</span><input inputmode="numeric" data-in="tiMax" data-ch="tiRange" value="${it.repMax}" aria-label="Maximum"></span>
              <span class="lab">Position</span>
              <span style="display:flex;gap:6px"><button class="icon-btn" data-act="tiMove" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Nach oben">${IC.up}</button>
                <button class="icon-btn" data-act="tiMove" data-d="1" ${i === t.items.length - 1 ? 'disabled' : ''} aria-label="Nach unten">${IC.down}</button>
                <button class="icon-btn" data-act="tiDel" style="color:var(--red)" aria-label="Entfernen">${IC.trash}</button></span></div></div>`;
        });
        body += '</div>';
      }
      body += `<button class="btn white block" data-act="tplAdd">${IC.plus} Übungen hinzufügen</button>
        <button class="btn danger block" style="margin-top:24px" data-act="tplDelete">Vorlage löschen</button>`;
      return { title: t.name || 'Vorlage', body };
    }
  });
}

/* ---------- Übungsauswahl / Katalog ---------- */
function exRowsHtml(list, mode) {
  if (!list.length) return '<div class="empty">Keine Übung gefunden</div>';
  return `<div class="count">${list.length} Übungen</div><div class="list">` + list.map(e => {
    if (mode === 'pick') {
      const on = UI.pick.sel.includes(e.id);
      return `<button class="row" data-act="pickToggle" data-id="${e.id}"><span class="check${on ? ' on' : ''}">${on ? CHECK_SVG : ''}</span>
        <span class="grow"><div class="t">${esc(e.name)}</div><div class="s">${esc(e.muscle)} · ${esc(e.equipment)}</div></span></button>`;
    }
    return `<button class="row" data-act="editEx" data-id="${e.id}">${tileHtml(e)}<span class="grow"><div class="t">${esc(e.name)}</div>
      <div class="s">${esc(e.muscle)} · ${esc(e.equipment)}${e.custom ? ' · eigene' : ''}${e.weights && e.weights.length ? ' · eigene Gewichte' : ''}</div></span>${IC.chevR}</button>`;
  }).join('') + '</div>';
}
function pickBtnLabel() { const n = UI.pick.sel.length; return n ? `${n} Übung${n > 1 ? 'en' : ''} hinzufügen` : 'Übungen auswählen'; }
function openPicker(title, onDone, preset = {}) {
  UI.pick = { sel: [], q: '', muscle: preset.muscle || '', equip: '' };
  openSheet({ draft: true,
    full: true,
    onDone,
    render() {
      return {
        title,
        right: '<button class="sh-btn" data-act="newEx">Neu</button>',
        body: `<input class="search" type="search" placeholder="Übung suchen" data-in="pickQ" value="${esc(UI.pick.q)}">
          <div class="filters">${muscleSelect('pickM', UI.pick.muscle)}${equipSelect('pickE', UI.pick.equip)}</div>
          <div id="pickList">${exRowsHtml(filterExercises(UI.pick), 'pick')}</div>`,
        foot: `<button class="btn white block" data-act="pickDone" id="pickBtn" ${UI.pick.sel.length ? '' : 'disabled'}>${pickBtnLabel()}</button>`
      };
    }
  });
}
function refreshPick() {
  const l = $('#pickList');
  if (l) l.innerHTML = exRowsHtml(filterExercises(UI.pick), 'pick');
  const b = $('#pickBtn');
  if (b) { b.textContent = pickBtnLabel(); b.disabled = !UI.pick.sel.length; }
}
function openCatalog() {
  openSheet({
    full: true,
    render() {
      return {
        title: 'Übungskatalog',
        right: '<button class="sh-btn" data-act="newEx">+ Neu</button>',
        body: `<input class="search" type="search" placeholder="Übung suchen" data-in="exQ" value="${esc(UI.ex.q)}">
          <div class="filters">${muscleSelect('exM', UI.ex.muscle)}${equipSelect('exE', UI.ex.equip)}</div>
          <div id="exList">${exRowsHtml(filterExercises(UI.ex), 'edit')}</div>`
      };
    }
  });
}
function refreshCatalog() { const l = $('#exList'); if (l) l.innerHTML = exRowsHtml(filterExercises(UI.ex), 'edit'); }
function openExEditor(id, onCreated) {
  const ex = id ? exById(id) : null;
  const draft = ex
    ? { name: ex.name, muscle: ex.muscle, equipment: ex.equipment, weightsText: (ex.weights || []).map(inNum).join('; ') }
    : { name: '', muscle: UI.ex.muscle || MUSCLES[0], equipment: UI.ex.equip || EQUIPMENT[0], weightsText: '' };
  openSheet({ draft: true,
    ctx: { id, draft, onCreated },
    render({ id, draft }) {
      const hist = id ? exerciseHistory(id) : [];
      const body = `<label class="field"><span>Name</span><input data-in="exdName" value="${esc(draft.name)}" maxlength="60" placeholder="z. B. Kabel-Seitheben einarmig"></label>
        <label class="field"><span>Muskelgruppe</span><select data-ch="exdMuscle">${MUSCLES.map(m => `<option ${m === draft.muscle ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select></label>
        <label class="field"><span>Ausrüstung</span><select data-ch="exdEquip">${EQUIPMENT.map(m => `<option ${m === draft.equipment ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select></label>
        <label class="field"><span>Eigene Gewichtsstufen (optional)</span>
          <textarea data-in="exdWeights" rows="3" placeholder="Leer = Standard für ${esc(draft.equipment)}: ${esc(weightSummary(S.equipmentWeights[draft.equipment]))}">${esc(draft.weightsText)}</textarea></label>
        <p class="small muted" style="margin-top:-6px">Für Geräte, die von deinem Standard abweichen. Werte mit Semikolon trennen, z. B. 5; 10; 12,5; 15</p>
        <div class="stack"><button class="btn white block" data-act="exdSave">Speichern</button>
        ${hist.length ? `<button class="btn block" data-act="showProgress" data-id="${id}">Verlauf ansehen (${hist.length} Einheiten)</button>` : ''}
        ${id ? `<button class="btn danger block" data-act="exdHide">Übung ausblenden</button>` : ''}</div>`;
      return { title: id ? 'Übung bearbeiten' : 'Neue Übung', body };
    }
  });
}

/* ---------- Einstellungen ---------- */
function openSettings() {
  openSheet({
    full: true,
    render() {
      const hidden = S.exercises.filter(e => e.hidden).length;
      const strat = Progression.STRATEGIES[S.settings.strategy] || Progression.STRATEGIES.double;
      let body = `<div class="sec">Training</div><div class="list">
        <button class="row" data-act="weekPlan"><span class="grow"><div class="t">Wochenplan</div></span>${IC.chevR}</button>
        <button class="row" data-act="templates"><span class="grow"><div class="t">Vorlagen</div><div class="s">${S.templates.map(t => esc(t.name)).join(', ')}</div></span>${IC.chevR}</button>
        <button class="row" data-act="catalog"><span class="grow"><div class="t">Übungskatalog</div></span>${IC.chevR}</button></div>
        <div class="sec">Anpassung</div><div class="list">
          <button class="row" data-act="comeback"><span class="grow"><div class="t">Wiedereinstieg</div><div class="s">${comebackInfo(todayISO()) ? 'Aktiv' : 'Ganzkörper mit weniger Gewicht nach einer Pause'}</div></span>${IC.chevR}</button>
          <div class="row"><span class="grow"><div class="t">Tagesform abfragen</div><div class="s">Vor jedem Training nach Fitness und Schmerzen fragen</div></span>
            <select data-ch="ciSetting" style="width:96px"><option value="1" ${S.settings.checkin ? 'selected' : ''}>An</option><option value="0" ${S.settings.checkin ? '' : 'selected'}>Aus</option></select></div>
          <div class="row"><span class="grow"><div class="t">Bildschirm anlassen</div><div class="s">Während ein Training geöffnet ist</div></span>
            <select data-ch="wakeSetting" style="width:96px"><option value="1" ${S.settings.wake ? 'selected' : ''}>An</option><option value="0" ${S.settings.wake ? '' : 'selected'}>Aus</option></select></div>
          <div class="row"><span class="grow"><div class="t">Pausentimer</div><div class="s">Startet nach jedem gespeicherten Satz</div></span>
            <select data-ch="restSetting" aria-label="Pausentimer" style="width:96px">${REST_TIMES.map(v => `<option value="${v}" ${S.settings.rest === v ? 'selected' : ''}>${v ? fmtRest(v) : 'Aus'}</option>`).join('')}</select></div>
          ${S.settings.rest ? `<div class="row"><span class="grow"><div class="t">Signal am Pausenende</div><div class="s">${navigator.vibrate ? 'Ton und Vibration' : 'Ton'}, solange die App offen ist</div></span>
            <select data-ch="restSigSetting" aria-label="Signal am Pausenende" style="width:96px"><option value="1" ${S.settings.restSignal ? 'selected' : ''}>An</option><option value="0" ${S.settings.restSignal ? '' : 'selected'}>Aus</option></select></div>` : ''}</div>
        <div class="sec">Gewichte in deinem Gym</div><div class="list">${EQUIPMENT.map(eq => `<button class="row" data-act="editWeights" data-eq="${esc(eq)}">
          <span class="grow"><div class="t">${esc(eq)}</div><div class="s">${esc(weightSummary(S.equipmentWeights[eq]))}</div></span>${IC.chevR}</button>`).join('')}</div>
        <div class="sec">Progression</div><div class="card"><select data-ch="strategy">${Object.entries(Progression.STRATEGIES).map(([k, s]) => `<option value="${k}" ${S.settings.strategy === k ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}</select>
          <p class="small muted" style="margin:10px 0 0">${esc(strat.description)}</p></div>
        <div class="sec">Körpergewicht</div><div class="card"><label class="field" style="margin:0"><span>Schrittweite der +/− Tasten</span>
          <select data-ch="bwStepSel">${[0.1, 0.2, 0.5, 1].map(v => `<option value="${v}" ${S.settings.bwStep === v ? 'selected' : ''}>${fmtNum(v)} kg</option>`).join('')}</select></label></div>
        <div class="sec">Datensicherung</div><div class="card"><div class="stack">
          <button class="btn white block" data-act="exportData">Backup exportieren</button>
          <label class="btn block">Backup importieren<input type="file" accept="application/json,.json" data-ch="importFile" hidden></label></div>
          <p class="small muted" style="margin:10px 0 0">Deine Daten liegen nur auf diesem Gerät. ${S.lastExport ? `Letztes Backup: ${fmtShort(S.lastExport.slice(0, 10))}` : 'Noch kein Backup erstellt.'}</p></div>
        <div class="sec">Speicher</div><div class="card small">${UI.persisted === true ? 'Dauerhafter Speicher ist aktiv.' : 'Dauerhafter Speicher ist nicht bestätigt. Als App auf dem Home-Bildschirm ist das Risiko gering, ein regelmäßiges Backup ist trotzdem sinnvoll.'}
          ${UI.persisted === true ? '' : '<div style="margin-top:10px"><button class="btn sm" data-act="persist">Dauerhaften Speicher anfordern</button></div>'}</div>`;
      if (hidden) body += `<button class="btn block" data-act="unhideAll" style="margin-top:12px">${hidden} ausgeblendete Übung${hidden > 1 ? 'en' : ''} wiederherstellen</button>`;
      body += `<div class="sec">Hilfe</div><div class="list">
          <button class="row" data-act="helpChat"><span class="grow"><div class="t">Frage stellen</div><div class="s">Hilfe-Chat öffnen (Claude-Konto nötig)</div></span>${IC.chevR}</button></div>
        <div class="sec">Feedback</div><div class="list">
          <button class="row" data-act="feedback" data-kind="fehler"><span class="grow"><div class="t">Fehler melden</div><div class="s">Etwas funktioniert nicht richtig</div></span>${IC.chevR}</button>
          <button class="row" data-act="feedback" data-kind="wunsch"><span class="grow"><div class="t">Wunsch oder Idee</div><div class="s">Neue Funktion oder Verbesserung vorschlagen</div></span>${IC.chevR}</button>
          <button class="row" data-act="feedbackList"><span class="grow"><div class="t">Bisheriges Feedback ansehen</div><div class="s">Status deiner Meldungen auf GitHub</div></span>${IC.chevR}</button></div>
        <div class="sec">App</div><div class="list">
          <button class="row" data-act="shareApp"><span class="grow"><div class="t">App teilen</div><div class="s">Link an Freunde oder Familie schicken</div></span>${IC.chevR}</button>
          ${UI.installPrompt && !isStandalone() ? `<button class="row" data-act="installApp"><span class="grow"><div class="t">App installieren</div></span>${IC.chevR}</button>` : ''}</div>
        <div class="card small"><b>Trainingslog ${VERSION}</b><br><span class="muted">${isStandalone() ? 'Als App installiert.' : installHelp()}</span></div>
        <button class="btn danger block" data-act="resetAll" style="margin-top:12px">Alle Daten löschen</button>`;
      return { title: 'Einstellungen', body };
    }
  });
}
function openWeightsEditor(eq) {
  const draft = { text: S.equipmentWeights[eq].map(inNum).join('; '), from: '', to: '', step: '' };
  openSheet({ draft: true,
    ctx: { eq, draft },
    render({ eq, draft }) {
      const body = `<p class="small muted" style="margin-top:0">Alle Gewichte, die es für ${esc(eq)} in deinem Gym gibt (in kg${eq === 'Körpergewicht' ? ', als Zusatzgewicht' : ''}${eq === 'Band' ? ', als Bandstufe' : ''}).</p>
        <label class="field"><span>Gewichtsstufen</span><textarea data-in="wText" rows="5">${esc(draft.text)}</textarea></label>
        <div class="card"><div class="small" style="font-weight:700;margin-bottom:8px">Bereich erzeugen</div>
          <div class="filters" style="grid-template-columns:1fr 1fr 1fr">
            <input inputmode="decimal" placeholder="von" data-in="wFrom" value="${esc(draft.from)}">
            <input inputmode="decimal" placeholder="bis" data-in="wTo" value="${esc(draft.to)}">
            <input inputmode="decimal" placeholder="Schritt" data-in="wStep" value="${esc(draft.step)}"></div>
          <button class="btn sm block" data-act="wGenerate">Erzeugen und ersetzen</button></div>
        <div class="stack"><button class="btn white block" data-act="wSave">Speichern</button>
        <button class="btn block" data-act="wDefault">Auf Standard zurücksetzen</button></div>`;
      return { title: eq, body };
    }
  });
}

const VIEWS = { home: viewHome, training: viewTraining, stats: viewStats };

/* ---------- Aktionen ---------- */
function startOccurrence(o) {
  const run = runningSession();
  if (run && !confirm(`Es läuft bereits ein Training (${run.name}). Trotzdem ein neues starten?`)) return;
  if (S.settings.checkin) { openCheckin({ o }); return; }
  doStart(o, null);
}
function moveWithUndo(date) {
  const o = topSheet().ctx.o, from = o.date;
  if (date === from) { closeSheet(); return; }
  const go = d => { moveOcc(o, d); if (UI.preview && UI.preview.key === o.key) UI.preview.date = d; save(); };
  go(date); closeSheet();
  toast(`Verschoben auf ${fmtDay(date)}`, () => { go(from); render(); });
}
function doStart(o, checkin) {
  closeAllSheets();
  UI.preview = null;
  startFromOcc(o, checkin);
}
const A = {
  tab(el) { closeAllSheets(); UI.sessionId = null; UI.preview = null; UI.tab = el.dataset.tab; render({ top: true }); },
  sheetBack() { dismissSheets(false); },
  sheetClose() { dismissSheets(true); },
  nextItem(el) { showItem(el.dataset.item, 1); },
  settings() { openSettings(); },
  streakInfo() {
    const n = score();
    toast(n ? `${n} Training${n > 1 ? 's' : ''} in Folge nach Plan absolviert. Ein verpasster Termin setzt den Score auf 0, ausgelassene zählen nicht.` : 'Absolviere deine geplanten Trainings, um deinen Score aufzubauen');
  },
  bwInfo() { toast('Am besten morgens nach dem Aufstehen wiegen'); },

  // Körpergewicht
  bwStep(el) {
    const t = todayISO();
    const cur = S.bodyweights[t] != null ? S.bodyweights[t] : (bwLast(t) || { kg: 75 }).kg;
    const base = S.bodyweights[t] != null ? cur + Number(el.dataset.d) * S.settings.bwStep : cur;
    S.bodyweights[t] = Math.round(base * 10) / 10;
    save(); render();
  },
  statsBw() { closeAllSheets(); UI.tab = 'stats'; UI.statTab = 'bw'; render({ top: true }); },
  bwAdd() { openBwSheet(todayISO()); },
  bwEdit(el) { openBwSheet(el.dataset.date); },
  bwSave() {
    const c = topSheet().ctx;
    const v = parseNum(c.val);
    if (!v || v < 20 || v > 400) { toast('Bitte ein gültiges Gewicht eingeben'); return; }
    if (!c.date) { toast('Bitte ein Datum wählen'); return; }
    if (c.orig && c.orig !== c.date) delete S.bodyweights[c.orig];
    S.bodyweights[c.date] = Math.round(v * 10) / 10;
    save(); closeSheet(); toast('Gewicht gespeichert');
  },
  bwDelete() { const c = topSheet().ctx; const kg = S.bodyweights[c.orig]; delete S.bodyweights[c.orig]; save(); closeSheet(); toast('Eintrag gelöscht', () => { S.bodyweights[c.orig] = kg; save(); render(); }); },

  // Kalender
  calMode() { UI.calMode = UI.calMode === 'week' ? 'month' : 'week'; closeAllSheets(); render(); },
  calToday() { UI.selDay = todayISO(); closeAllSheets(); render(); },
  calShift(el) {
    const d = Number(el.dataset.d);
    if (UI.calMode === 'week') UI.selDay = addDays(UI.selDay, d * 7);
    else {
      const a = parse(UI.selDay);
      const n = new Date(a.getFullYear(), a.getMonth() + d, 1);
      const t = todayISO();
      UI.selDay = t.slice(0, 7) === iso(n).slice(0, 7) ? t : iso(n);
    }
    render();
  },
  selDay(el) { UI.selDay = el.dataset.date; render(); },
  trainMenu() { openTrainMenu(); },
  occ(el) {
    const o = findOcc(el.dataset.key, el.dataset.date);
    if (!o) return;
    if (o.sessionId) openSession(o.sessionId);
    else { UI.preview = { key: o.key, date: o.date }; render({ top: true }); }
  },
  occMenu(el) { openOccMenu(el.dataset.key, el.dataset.date); },
  preview(el) { UI.preview = { key: el.dataset.key, date: el.dataset.date }; render({ top: true }); },
  startDirect(el) { const o = findOcc(el.dataset.key, el.dataset.date); if (o) startOccurrence(o); },
  closePreview() { UI.preview = null; render({ top: true }); },
  startPreview() { const o = findOcc(UI.preview.key, UI.preview.date); if (o) startOccurrence(o); },
  editTplPreview() { const o = findOcc(UI.preview.key, UI.preview.date); if (o) openTplEditor(o.templateId); },
  exInfo(el) {
    if (exerciseHistory(el.dataset.id).length) openProgress(el.dataset.id);
    else toast('Für diese Übung gibt es noch keinen Verlauf');
  },
  moveTo(el) { moveWithUndo(el.dataset.date); },
  skipOcc(el) { const o = topSheet().ctx.o; setSkipped(o, el.dataset.v === '1'); const v = el.dataset.v === '1'; save(); closeSheet(); toast(v ? 'Termin ausgelassen' : 'Termin wiederhergestellt', () => { setSkipped(o, !v); save(); render(); }); },
  removeExtra() { const o = topSheet().ctx.o; const x = S.extras.find(x => x.id === o.extraId); S.extras = S.extras.filter(y => y !== x); UI.preview = null; save(); closeSheet(); toast('Zusatztraining entfernt', () => { S.extras.push(x); save(); render(); }); },
  addExtra(el) {
    const date = el.dataset.date;
    openSheet({
      ctx: { date },
      render({ date }) {
        return {
          title: fmtDay(date),
          body: `<p class="small muted" style="margin-top:0">Welches Training möchtest du an diesem Tag hinzufügen?</p><div class="list">${S.templates.map(t => `<button class="row" data-act="addExtraTpl" data-id="${t.id}">
            <span class="wc-icon" style="width:44px;height:44px;border-radius:12px;background:${hexA(t.color, .22)};color:${t.color}">${IC.dumbbell}</span><span class="grow"><div class="t">${esc(t.name)}</div><div class="s">${exCount(t.items.length)}</div></span></button>`).join('')}</div>`
        };
      }
    });
  },
  addExtraTpl(el) { const date = topSheet().ctx.date; S.extras.push({ id: uid(), date, templateId: el.dataset.id }); save(); closeSheet(); toast('Training hinzugefügt'); },

  // Wochenplan & Vorlagen
  weekPlan() { openWeekPlan(); },
  templates() { openTemplates(); },
  catalog() { openCatalog(); },
  savePlan() {
    const d = topSheet().ctx;
    const from = d.from || todayISO();
    const slots = d.days.map((tid, i) => tid ? { id: `${i}-${tid}`, weekday: i, templateId: tid } : null).filter(Boolean);
    S.plans = S.plans.filter(p => p.validFrom < from);
    S.plans.push({ id: uid(), validFrom: from, slots });
    const slotIds = new Set(slots.map(s => s.id));
    for (const key of Object.keys(S.overrides)) {
      if (key.slice(0, 10) >= from && !slotIds.has(key.slice(11)) && !S.sessions.some(s => s.plannedKey === key)) delete S.overrides[key];
    }
    save(); closeSheet(); toast('Wochenplan gespeichert');
  },
  editTpl(el) { openTplEditor(el.dataset.id); },
  newTpl() {
    const t = { id: uid(), name: 'Neue Vorlage', color: COLORS[S.templates.length % COLORS.length], items: [] };
    S.templates.push(t); save(); renderSheets(); openTplEditor(t.id);
  },
  tplColor(el) { const t = tplById(topSheet().ctx.id); t.color = el.dataset.c; save(); renderSheets(); },
  tiMove(el) {
    const t = tplById(topSheet().ctx.id);
    const id = el.closest('[data-ti]').dataset.ti;
    const i = t.items.findIndex(x => x.id === id), j = i + Number(el.dataset.d);
    if (j < 0 || j >= t.items.length) return;
    [t.items[i], t.items[j]] = [t.items[j], t.items[i]];
    save(); renderSheets();
  },
  tiDel(el) { const t = tplById(topSheet().ctx.id); const id = el.closest('[data-ti]').dataset.ti;
    const at = t.items.findIndex(x => x.id === id), [it] = t.items.splice(at, 1);
    save(); renderSheets();
    toast('Übung entfernt', () => { t.items.splice(at, 0, it); save(); if (topSheet()) renderSheets(); render(); });
  },
  tiSets(el) {
    const t = tplById(topSheet().ctx.id);
    const it = t.items.find(x => x.id === el.closest('[data-ti]').dataset.ti);
    it.sets = Math.min(10, Math.max(1, it.sets + Number(el.dataset.d)));
    save(); renderSheets();
  },
  tplAdd() {
    const tid = topSheet().ctx.id;
    openPicker('Übungen hinzufügen', ids => {
      const t = tplById(tid);
      for (const id of ids) t.items.push({ id: uid(), exerciseId: id, sets: 3, repMin: 8, repMax: 12 });
      toast(`${exCount(ids.length)} hinzugefügt`);
    });
  },
  tplDelete() {
    const id = topSheet().ctx.id;
    const t = tplById(id);
    if (!confirm(`Vorlage „${t.name}“ wirklich löschen? Bereits absolvierte Trainings bleiben erhalten.`)) return;
    S.templates = S.templates.filter(x => x.id !== id);
    for (const p of S.plans) p.slots = p.slots.filter(s => s.templateId !== id);
    S.extras = S.extras.filter(x => x.templateId !== id || S.sessions.some(s => s.plannedKey === 'x|' + x.id));
    UI.preview = null;
    save(); closeSheet();
  },

  // Picker & Katalog
  pickToggle(el) {
    const id = el.dataset.id, sel = UI.pick.sel;
    const i = sel.indexOf(id);
    if (i >= 0) sel.splice(i, 1); else sel.push(id);
    const on = sel.includes(id);
    const c = $('.check', el);
    c.classList.toggle('on', on);
    c.innerHTML = on ? CHECK_SVG : '';
    const b = $('#pickBtn');
    if (b) { b.textContent = pickBtnLabel(); b.disabled = !sel.length; }
  },
  pickDone() { const d = topSheet(); const ids = [...UI.pick.sel]; sheetStack.pop(); if (ids.length) d.onDone(ids); save(); renderSheets(); render(); },
  newEx() { const fromPicker = topSheet() && topSheet().onDone; openExEditor(null, fromPicker ? id => { UI.pick.sel.push(id); } : null); },
  editEx(el) { openExEditor(el.dataset.id); },
  exdSave() {
    const { id, draft, onCreated } = topSheet().ctx;
    const name = draft.name.trim();
    if (!name) { toast('Bitte einen Namen eingeben'); return; }
    const weights = parseWeightList(draft.weightsText);
    if (id) {
      const ex = exById(id);
      Object.assign(ex, { name, muscle: draft.muscle, equipment: draft.equipment });
      if (weights.length) ex.weights = weights; else delete ex.weights;
    } else {
      const ex = { id: 'u-' + uid(), name, muscle: draft.muscle, equipment: draft.equipment, custom: true };
      if (weights.length) ex.weights = weights;
      S.exercises.push(ex);
      if (onCreated) onCreated(ex.id);
    }
    save(); sheetStack.pop(); renderSheets(); refreshPick(); refreshCatalog(); render(); toast('Übung gespeichert');
  },
  exdHide() { const ex = exById(topSheet().ctx.id); ex.hidden = true; save(); closeSheet(); toast('Übung ausgeblendet', () => { delete ex.hidden; save(); if (topSheet()) renderSheets(); render(); }); },
  unhideAll() { S.exercises.forEach(e => delete e.hidden); save(); renderSheets(); toast('Alle Übungen wieder sichtbar'); },

  // Statistik
  statTab(el) { UI.statTab = el.dataset.t; render(); },
  showProgress(el) { openProgress(el.dataset.id); },
  metric(el) { UI.metric = el.dataset.m; renderSheets(); },

  // Einstellungen
  editWeights(el) { openWeightsEditor(el.dataset.eq); },
  wGenerate() {
    const { draft } = topSheet().ctx;
    const f = parseNum(draft.from), t = parseNum(draft.to), st = parseNum(draft.step);
    if (f == null || t == null || !st || st <= 0 || t < f || (t - f) / st > 400) { toast('Bitte gültige Werte für von, bis und Schritt eingeben'); return; }
    draft.text = rangeList(f, t, st).map(inNum).join('; ');
    renderSheets();
  },
  wSave() {
    const { eq, draft } = topSheet().ctx;
    const list = parseWeightList(draft.text);
    if (!list.length) { toast('Mindestens ein Gewicht eingeben'); return; }
    S.equipmentWeights[eq] = list; save(); closeSheet(); toast('Gewichte gespeichert');
  },
  wDefault() { const { eq, draft } = topSheet().ctx; draft.text = DEFAULT_WEIGHTS[eq].map(inNum).join('; '); renderSheets(); },
  exportData() { exportData(); },
  async persist() { UI.persisted = await DB.requestPersist(); renderSheets(); if (!UI.persisted) toast('Der Browser hat die Anfrage nicht bestätigt'); },
  async resetAll() {
    if (!confirm('Wirklich ALLE Daten löschen? Das kann nicht rückgängig gemacht werden.')) return;
    if (!confirm('Letzte Rückfrage: Hast du ein Backup? Alle Trainings werden gelöscht.')) return;
    await DB.clear();
    S = defaultState(); await saveNow();
    UI.sessionId = null; UI.preview = null; closeAllSheets(); render({ top: true }); toast('Alle Daten gelöscht');
  },

  // Trainingsmodus
  openSession(el) { openSession(el.dataset.id); },
  closeSession() { saveNow(); UI.sessionId = null; render({ top: true }); },
  sessMenu() { openSessMenu(); },
  openSet(el) { openSetSheet(el.dataset.item); },
  selSet(el) { flushFocus(); Object.assign(topSheet().ctx, { active: Number(el.dataset.i), editing: true }); renderSheets(); },
  stp(el) {
    const c = topSheet().ctx;
    const s = getSession(UI.sessionId);
    const it = s.items.find(x => x.id === c.itemId);
    const set = it.sets[c.active];
    if (!set) return;
    const d = Number(el.dataset.d);
    if (el.dataset.f === 'reps') set.reps = Math.max(0, (set.reps ?? (d > 0 ? it.repMin - 1 : it.repMin + 1)) + d);
    if (el.dataset.f === 'rir') set.rir = set.rir == null ? Progression.TARGET_RIR : Math.max(0, Math.min(10, set.rir + d));
    if (el.dataset.f === 'weight') set.weight = Progression.nextWeight(set.weight, weightsFor(exById(it.exerciseId)), d);
    set.sugg = false;
    save(); renderSheets();
  },
  saveSet() {
    flushFocus();
    const c = topSheet().ctx;
    const s = getSession(UI.sessionId);
    const it = s.items.find(x => x.id === c.itemId);
    const set = it.sets[c.active];
    const ex = exById(it.exerciseId);
    if (set.weight == null) {
      if (ex && ex.equipment === 'Körpergewicht') set.weight = 0;
      else { toast('Bitte Gewicht eintragen'); return; }
    }
    if (set.reps == null) { toast('Bitte Wiederholungen eintragen'); return; }
    const fresh = !set.done;
    set.done = true; set.sugg = false;
    const next = it.sets[c.active + 1];
    if (next && !next.done && next.weight == null) next.weight = set.weight;
    save();
    const nextOpen = it.sets.findIndex((x, i) => !x.done && i > c.active);
    const anyOpen = it.sets.findIndex(x => !x.done);
    c.editing = false;
    if (anyOpen >= 0) c.active = nextOpen >= 0 ? nextOpen : anyOpen;
    // Pause nur nach einem neuen Satz und nicht nach dem letzten des Trainings
    if (fresh) { if (s.items.some(x => x.sets.some(y => !y.done))) { unlockAudio(); startRest(s); } else clearRest(); }
    renderSheets(); render();
  },
  unsetSet() {
    const c = topSheet().ctx;
    const it = getSession(UI.sessionId).items.find(x => x.id === c.itemId);
    it.sets[c.active].done = false; save(); renderSheets(); render();
  },
  restAdd(el) {
    const r = S.rest;
    if (!r) return;
    const d = Number(el.dataset.d) * 1000, over = Date.now() >= r.end;
    r.end = (over ? Date.now() : r.end) + d;
    r.total = over ? d / 1000 : Math.max(r.total, restLeft());
    r.rang = Date.now() >= r.end; // beim Kürzen auf null kein Ton
    save(); paintRest();
  },
  restStop() { clearRest(); paintRest(); },
  addSet() {
    const c = topSheet().ctx;
    const it = getSession(UI.sessionId).items.find(x => x.id === c.itemId);
    const prev = it.sets[it.sets.length - 1];
    it.sets.push(prev
      ? { weight: prev.weight, reps: prev.reps, rir: prev.srir ?? Progression.TARGET_RIR, done: false, sugg: true, sw: prev.sw, sr: prev.sr, srir: prev.srir ?? Progression.TARGET_RIR }
      : { weight: null, reps: it.repMin, rir: Progression.TARGET_RIR, done: false, sugg: true, sw: null, sr: it.repMin, srir: Progression.TARGET_RIR });
    c.active = it.sets.length - 1;
    save(); renderSheets();
  },
  removeSet() {
    const c = topSheet().ctx;
    const it = getSession(UI.sessionId).items.find(x => x.id === c.itemId);
    if (!it.sets.length) return;
    const last = it.sets[it.sets.length - 1];
    it.sets.pop();
    save(); renderSheets(); render();
    toast('Satz entfernt', () => { it.sets.push(last); save(); if (topSheet()) renderSheets(); render(); });
  },
  itemMenu() { openItemMenu(topSheet().ctx.itemId); },
  openOrder() { openOrderSheet(); },
  orderMove(el) {
    const id = el.closest('[data-oi]').dataset.oi;
    const s = getSession(UI.sessionId);
    moveSessionItem(id, s.items.findIndex(x => x.id === id) + Number(el.dataset.d));
  },
  imMove(el) {
    const s = getSession(UI.sessionId);
    const i = s.items.findIndex(x => x.id === topSheet().ctx.itemId), j = i + Number(el.dataset.d);
    if (j < 0 || j >= s.items.length) return;
    [s.items[i], s.items[j]] = [s.items[j], s.items[i]];
    save(); closeSheet();
  },
  imRemove() {
    const s = getSession(UI.sessionId);
    const id = topSheet().ctx.itemId;
    const it = s.items.find(x => x.id === id);
    const at = s.items.indexOf(it);
    s.items.splice(at, 1);
    save(); closeAllSheets(); render();
    toast(`${it.name} entfernt`, () => { s.items.splice(at, 0, it); save(); render(); });
  },
  sessAddEx() {
    const sid = UI.sessionId;
    openPicker('Übung hinzufügen', ids => {
      const s = getSession(sid);
      const tpl = tplById(s.templateId);
      for (const id of ids) {
        const ex = exById(id);
        const ti = tpl && tpl.items.find(x => x.exerciseId === id);
        s.items.push(makeItem(ex, ti ? ti.sets : 3, ti ? ti.repMin : 8, ti ? ti.repMax : 12, s));
      }
    });
  },
  finishSession() {
    const s = getSession(UI.sessionId);
    const open = s.items.reduce((n, it) => n + it.sets.filter(x => !x.done).length, 0);
    if (!doneSets(s)) { if (!confirm('Noch kein Satz gespeichert. Training trotzdem beenden?')) return; }
    else if (open && !confirm(`${satz(open)} noch nicht gespeichert. Offene Sätze zählen nicht in die Historie. Trotzdem beenden?`)) return;
    s.finishedAt = Date.now();
    clearRest();
    saveNow();
    closeAllSheets();
    UI.sessionId = null;
    render({ top: true });
    toast(`Training gespeichert: ${satz(doneSets(s))} in ${sessionMinutes(s)} Min`);
  },
  reopenSession() { const s = getSession(UI.sessionId); s.finishedAt = null; save(); closeSheet(); },
  deleteSession() {
    if (!confirm('Dieses Training inklusive aller Sätze löschen?')) return;
    S.sessions = S.sessions.filter(s => s.id !== UI.sessionId);
    if (S.rest && S.rest.sessionId === UI.sessionId) clearRest();
    UI.sessionId = null; saveNow(); closeAllSheets(); render({ top: true }); toast('Training gelöscht');
  }
};

/* ---------- Eingaben ---------- */
function activeSet() {
  const c = topSheet().ctx;
  const it = getSession(UI.sessionId).items.find(x => x.id === c.itemId);
  return it.sets[c.active];
}
const I = {
  stReps(el) { const s = activeSet(); s.reps = parseIntOrNull(el.value); s.sugg = false; save(); },
  stWeight(el) { const s = activeSet(); s.weight = parseNum(el.value); s.sugg = false; save(); },
  stRir(el) { const s = activeSet(); s.rir = parseIntOrNull(el.value); save(); },
  bwDate(el) { topSheet().ctx.date = el.value; },
  bwVal(el) { topSheet().ctx.val = el.value; },
  tplName(el) { const t = tplById(topSheet().ctx.id); t.name = el.value; const h = $$('#sheets .sheet h3').pop(); if (h) h.textContent = el.value; save(); },
  tiMin(el) { const t = tplById(topSheet().ctx.id); const it = t.items.find(x => x.id === el.closest('[data-ti]').dataset.ti); const v = parseIntOrNull(el.value); if (v) { it.repMin = v; save(); } },
  tiMax(el) { const t = tplById(topSheet().ctx.id); const it = t.items.find(x => x.id === el.closest('[data-ti]').dataset.ti); const v = parseIntOrNull(el.value); if (v) { it.repMax = v; save(); } },
  imMin(el) { const s = getSession(UI.sessionId); const it = s.items.find(x => x.id === topSheet().ctx.itemId); const v = parseIntOrNull(el.value); if (v) { it.repMin = v; if (it.repMax < v) it.repMax = v; save(); } },
  imMax(el) { const s = getSession(UI.sessionId); const it = s.items.find(x => x.id === topSheet().ctx.itemId); const v = parseIntOrNull(el.value); if (v && v >= it.repMin) { it.repMax = v; save(); } },
  pickQ(el) { UI.pick.q = el.value; refreshPick(); },
  exQ(el) { UI.ex.q = el.value; refreshCatalog(); },
  exdName(el) { topSheet().ctx.draft.name = el.value; },
  exdWeights(el) { topSheet().ctx.draft.weightsText = el.value; },
  wText(el) { topSheet().ctx.draft.text = el.value; },
  wFrom(el) { topSheet().ctx.draft.from = el.value; },
  wTo(el) { topSheet().ctx.draft.to = el.value; },
  wStep(el) { topSheet().ctx.draft.step = el.value; }
};
const C = {
  stDone() { renderSheets(); },
  bwToday(el) {
    const v = parseNum(String(el.value).replace(/kg/i, ''));
    const t = todayISO();
    if (v == null) { delete S.bodyweights[t]; }
    else if (v < 20 || v > 400) { toast('Bitte ein gültiges Gewicht eingeben'); }
    else S.bodyweights[t] = Math.round(v * 10) / 10;
    save(); render();
  },
  wpDay(el) { topSheet().ctx.days[Number(el.dataset.i)] = el.value; },
  wpFrom(el) { topSheet().ctx.from = el.value || todayISO(); },
  moveDate(el) {
    if (!el.value) return;
    moveWithUndo(el.value);
  },
  tiRange(el) {
    const t = tplById(topSheet().ctx.id);
    const it = t.items.find(x => x.id === el.closest('[data-ti]').dataset.ti);
    if (!it.repMin || it.repMin < 1) it.repMin = 1;
    if (it.repMax < it.repMin) [it.repMin, it.repMax] = [it.repMax, it.repMin];
    save(); renderSheets();
  },
  pickM(el) { UI.pick.muscle = el.value; refreshPick(); },
  pickE(el) { UI.pick.equip = el.value; refreshPick(); },
  exM(el) { UI.ex.muscle = el.value; refreshCatalog(); },
  exE(el) { UI.ex.equip = el.value; refreshCatalog(); },
  exdMuscle(el) { topSheet().ctx.draft.muscle = el.value; },
  exdEquip(el) { topSheet().ctx.draft.equipment = el.value; renderSheets(); },
  strategy(el) { S.settings.strategy = el.value; save(); renderSheets(); },
  bwStepSel(el) { S.settings.bwStep = Number(el.value); save(); },
  sessDate(el) {
    if (!el.value) return;
    const s = getSession(UI.sessionId);
    s.date = el.value; save(); render(); toast(`Datum geändert auf ${fmtDay(el.value)}`);
  },
  importFile(el) {
    const f = el.files && el.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      try {
        const data = JSON.parse(r.result);
        if (!data || !Array.isArray(data.sessions) || !Array.isArray(data.exercises)) throw new Error('Format');
        if (!confirm(`Backup mit ${data.sessions.length} Trainings importieren? Die aktuellen Daten werden ersetzt.`)) return;
        S = migrate(data);
        await saveNow();
        UI.sessionId = null; UI.preview = null; closeAllSheets(); render({ top: true }); toast('Backup importiert');
      } catch (e) { toast('Die Datei ist kein gültiges Trainingslog-Backup'); }
      el.value = '';
    };
    r.readAsText(f);
  }
};

/* ---------- Tagesform ---------- */
function checkinLabel(s) {
  const ci = s.checkin;
  if (!ci) return '';
  const parts = [];
  if (ci.fitness && ci.fitness !== 'normal') parts.push(FITNESS[ci.fitness].label);
  if (ci.pain && ci.pain.length) parts.push(`Schmerzen: ${ci.pain.join(', ')}`);
  return parts.join(' · ');
}
function adjTag(adj) {
  if (adj.level === 'comeback') return `<div class="adj-tag cb">${esc(adj.reasons.join(' · '))}</div>`;
  const cls = adj.level === 'pain' ? 'pain' : adj.level === 'sec' ? 'part' : '';
  return `<div class="adj-tag ${cls}">${adj.pct < 0.999 ? `−${Math.round((1 - adj.pct) * 100)} % · ` : ''}${esc(adj.reasons.join(' · '))}</div>`;
}
/* Hinweise zur Double Progression */
function progDiff(p, ex) {
  const sign = p.diff > 0 ? '+' : '−', v = fmtNum(Math.abs(p.diff));
  if (ex && ex.equipment === 'Band') return `${sign}${v} Stufe${Math.abs(p.diff) === 1 ? '' : 'n'}`;
  return `${sign}${v} kg${ex && isAssisted(ex) ? ' Unterstützung' : ''}`;
}
function progTag(it, ex) {
  return it.prog && it.prog.type === 'up' ? `<div class="adj-tag up">Steigerung ${progDiff(it.prog, ex)}</div>` : '';
}
function progBox(it, ex) {
  const p = it.prog, d = fmtShort(p.date);
  const T = {
    up: [`Steigerung ${progDiff(p, ex)}`, `Am ${d} hast du in allen Sätzen ${it.repMax} Wdh geschafft. Heute wieder ab ${it.repMin} Wdh.`],
    reps: ['Wiederholungen steigern', `Schaffst du in allen Sätzen ${it.repMax} Wdh mit RIR 1, geht es beim nächsten Mal mit dem Gewicht hoch.`],
    rir: ['Gewicht halten', `Am ${d} hast du ${it.repMax} Wdh geschafft, aber ohne Reserve. Mit RIR 1 in allen Sätzen steigerst du beim nächsten Mal.`],
    max: ['Obere Grenze erreicht', ex && ex.equipment === 'Körpergewicht' ? 'Nimm Zusatzgewicht oder erhöhe den Wdh-Bereich in der Vorlage.' : 'Es gibt keine höhere Gewichtsstufe. Erhöhe den Wdh-Bereich in der Vorlage oder ergänze Stufen in den Einstellungen.']
  }[p.type];
  return T ? `<div class="adj-box prog ${p.type}"><div class="h">${T[0]}</div><div class="muted">${T[1]}</div></div>` : '';
}
function adjBox(it, s) {
  const a = it.adj;
  const lines = [];
  if (a.pct < 0.999) lines.push(`Gewicht −${Math.round((1 - a.pct) * 100)} %${a.full != null ? ` (normal ${fmtNum(a.full)} kg)` : ''}`);
  if (it.sets.length < (a.fullSets || it.sets.length)) lines.push(`${a.fullSets - it.sets.length} ${a.fullSets - it.sets.length === 1 ? 'Satz' : 'Sätze'} weniger`);
  if (a.level === 'pain' || a.level === 'comeback') lines.push('Ziel: obere Wdh-Grenze');
  else if (a.level === 'fit') lines.push('Ziel: untere Wdh-Grenze');
  if (a.rir != null) lines.push(`RIR ${a.rir}`);
  const hint = a.level === 'pain'
    ? 'Langsam und kontrolliert ausführen. Wenn es schmerzt: abbrechen oder die Übung ersetzen.'
    : a.level === 'sec' ? 'Diese Übung belastet die schmerzende Muskelgruppe mit. Achte auf saubere Technik.'
    : a.level === 'comeback' ? 'Wiedereinstieg: Fokus auf Muskelgefühl und Technik, nicht auf Gewicht.'
    : 'Heute etwas leichter. Die nächste normale Einheit baut wieder auf deinem letzten vollen Training auf.';
  const canReset = !it.sets.some(x => x.done);
  return `<div class="adj-box ${a.level === 'sec' ? 'part' : a.level}"><div class="h">${esc(a.reasons.join(' · '))}</div><div>${lines.map(esc).join(' · ')}</div><div class="muted">${hint}</div>
    <div class="adj-actions">${a.level === 'pain' || a.level === 'sec' ? '<button class="link" data-act="adjReplace">Übung ersetzen</button>' : ''}
    ${canReset ? '<button class="link" data-act="adjReset">Anpassung aufheben</button>' : ''}</div></div>`;
}
/* ctx: { o } beim Start oder { sessionId } beim Ändern */
function openCheckin(ctx) {
  const s = ctx.sessionId && getSession(ctx.sessionId);
  const prev = s && s.checkin;
  ctx.fitness = prev ? prev.fitness : 'normal';
  ctx.pain = prev ? [...(prev.pain || [])] : [];
  openSheet({ ctx, render: renderCheckin });
}
function checkinPreview(ctx) {
  let items, fake;
  if (ctx.sessionId) {
    const s = getSession(ctx.sessionId);
    fake = { ...s, checkin: { fitness: ctx.fitness, pain: ctx.pain } };
    items = s.items.filter(it => !it.sets.some(x => x.done)).map(it => ({ exerciseId: it.exerciseId }));
  } else {
    const tpl = tplById(ctx.o.templateId);
    items = tpl ? tpl.items : [];
    fake = { date: ctx.o.date, checkin: { fitness: ctx.fitness, pain: ctx.pain } };
  }
  const rows = [];
  for (const it of items) {
    const ex = exById(it.exerciseId);
    if (!ex) continue;
    const a = adjustmentFor({ ...fake, comeback: null }, ex);
    if (!a.level) continue;
    const bits = [];
    if (a.pct < 0.999) bits.push(`−${Math.round((1 - a.pct) * 100)} %`);
    if (a.setDelta) bits.push(`${a.setDelta} Satz`);
    rows.push(`<div class="ci-row ${a.level === 'sec' ? 'part' : a.level}"><span>${esc(ex.name)}</span><b>${bits.join(', ') || 'angepasst'}</b></div>`);
  }
  return rows;
}
function renderCheckin(ctx) {
  const isStart = !!ctx.o;
  const open = ctx.showPain || ctx.pain.length;
  let body = `<div class="ci-title">Wie fühlst du dich heute?</div><div class="ci-grid">${Object.entries(FITNESS).map(([k, f]) =>
    `<button class="ci-opt${ctx.fitness === k ? ' on' : ''}" data-act="ciFit" data-v="${k}"><b>${f.label}</b><span>${f.sub}</span></button>`).join('')}</div>
    <button class="ci-pain" data-act="ciShowPain" aria-expanded="${!!open}"><span class="grow"><b>Schmerzen oder Zwicken?</b><span>${ctx.pain.length ? esc(ctx.pain.join(', ')) : 'Nur antippen, wenn etwas wehtut'}</span></span>${open ? IC.up : IC.down}</button>`;
  if (open) {
    body += `<div class="chips">${MUSCLES.map(m => `<button class="chip${ctx.pain.includes(m) ? ' on' : ''}" data-act="ciPain" data-m="${esc(m)}">${esc(m)}</button>`).join('')}</div>`;
  }
  const rows = checkinPreview(ctx);
  const sess = ctx.sessionId && getSession(ctx.sessionId);
  if (rows.length) {
    body += `<div class="sec">Anpassungen${sess && sess.comeback ? ' (zusätzlich zum Wiedereinstieg)' : ''}</div><div class="ci-list">${rows.join('')}</div>
      <p class="small muted" style="margin:8px 4px 0">Leichtere Einheiten senken deine späteren Vorschläge nicht.</p>`;
  }
  const plain = !ctx.pain.length && (ctx.fitness === 'normal' || ctx.fitness === 'top');
  return { title: 'Tagesform', body, foot: `<button class="btn white spread block" data-act="ciGo">${!isStart ? 'Übernehmen' : plain ? 'Alles gut, los geht’s' : 'Angepasst starten'} ${IC.play}</button>` };
}

/* ---------- Wiedereinstieg ---------- */
function comebackCardHtml() {
  const cb = comebackInfo(todayISO());
  if (cb) {
    const c = S.comeback;
    const total = c.weeks * 7, done = Math.min(total, daysBetween(c.startDate, todayISO()) + 1);
    return `<div class="sec">Wiedereinstieg</div><button class="card cb-card tap" data-act="comeback">
      <div class="t">Woche ${cb.week} von ${cb.weeks} · ${Math.round(cb.pct * 100)} % Gewicht</div>
      <div class="cb-bar"><i style="width:${Math.round(done / total * 100)}%"></i></div>
      <div class="s">Ganzkörper an deinen Trainingstagen bis ${fmtDay(cb.end)}, danach wieder dein normaler Plan.</div></button>`;
  }
  if (S.comeback && S.comeback.active && todayISO() < S.comeback.startDate) {
    return `<button class="card cb-card tap" data-act="comeback"><div class="t">Wiedereinstieg ab ${fmtDay(S.comeback.startDate)}</div><div class="s">${S.comeback.weeks} Woche${S.comeback.weeks > 1 ? 'n' : ''}, Start mit ${S.comeback.startPct} %</div></button>`;
  }
  return `<button class="card cb-slim tap" data-act="comeback"><span class="grow"><div class="t">Länger pausiert?</div><div class="s">Wiedereinstieg mit Ganzkörper und weniger Gewicht</div></span>${IC.chevR}</button>`;
}
function rampText(weeks, startPct) {
  const out = [];
  for (let w = 0; w < weeks; w++) out.push(`W${w + 1}: ${Math.round(weeks > 1 ? startPct + (COMEBACK_END_PCT - startPct) * w / (weeks - 1) : startPct)} %`);
  return out.join(' · ');
}
function openComeback() {
  const t = todayISO();
  const c = S.comeback;
  const active = !!(c && c.active);
  ensureComebackTemplate();
  save();
  openSheet({ draft: true,
    full: true,
    ctx: active ? { preset: null, weeks: c.weeks, startPct: c.startPct, startDate: c.startDate } : { preset: 'mid', weeks: 2, startPct: 60, startDate: t },
    render(ctx) {
      const tpl = ensureComebackTemplate();
      const isActive = !!(S.comeback && S.comeback.active);
      const hasPlan = S.plans.some(p => p.slots.length);
      let body = `<p class="small muted" style="margin-top:0">Nach einer Pause trainierst du ein paar Wochen Ganzkörper mit deutlich weniger Gewicht, um das Muskelgefühl zurückzubekommen und Verletzungen zu vermeiden. An deinen geplanten Trainingstagen steht in dieser Zeit die Ganzkörper-Vorlage statt deines normalen Trainings. Das Gewicht steigt jede Woche, danach geht es automatisch mit deinem Plan weiter.</p>`;
      if (!hasPlan) body += `<div class="hint small">Du hast noch keinen Wochenplan. Lege ihn fest, damit die Ganzkörper-Trainings im Kalender erscheinen.<div style="margin-top:10px"><button class="btn sm accent" data-act="weekPlan">Wochenplan festlegen</button></div></div>`;
      body += `<div class="sec">Wie lange hast du pausiert?</div><div class="stack" style="margin-bottom:12px">${Object.entries(COMEBACK_PRESETS).map(([k, p]) =>
        `<button class="ci-opt row-opt${ctx.preset === k ? ' on' : ''}" data-act="cbPreset" data-v="${k}"><b>${p.label}</b><span>${p.weeks} Woche${p.weeks > 1 ? 'n' : ''} · Start mit ${p.startPct} %</span></button>`).join('')}</div>
        <div class="card"><div class="ti-ctrl" style="margin-top:0"><span class="lab">Dauer</span>
          <span><span class="stepper"><button data-act="cbStep" data-f="weeks" data-d="-1">−</button><span class="v">${ctx.weeks} Wo.</span><button data-act="cbStep" data-f="weeks" data-d="1">+</button></span></span>
          <span class="lab">Start-Gewicht</span>
          <span><span class="stepper"><button data-act="cbStep" data-f="startPct" data-d="-5">−</button><span class="v">${ctx.startPct} %</span><button data-act="cbStep" data-f="startPct" data-d="5">+</button></span></span>
          <span class="lab">Beginn</span><span><input type="date" data-ch="cbDate" value="${ctx.startDate}" style="max-width:180px"></span></div>
          <p class="small muted" style="margin:12px 0 0">${rampText(ctx.weeks, ctx.startPct)}, jeweils bezogen auf dein letztes normales Training. Übungen ohne Historie: leichtes Startgewicht selbst wählen.</p></div>
        <div class="sec">Ganzkörper-Vorlage</div><div class="list"><button class="row" data-act="editTpl" data-id="${tpl.id}">
          <span class="wc-icon" style="width:44px;height:44px;border-radius:12px;background:${hexA(tpl.color, .22)};color:${tpl.color}">${IC.dumbbell}</span>
          <span class="grow"><div class="t">${esc(tpl.name)}</div><div class="s">${tpl.items.map(it => esc((exById(it.exerciseId) || {}).name || '')).join(', ') || 'Noch keine Übungen'}</div></span>${IC.chevR}</button></div>
        <div class="stack" style="margin-top:16px"><button class="btn white block" data-act="cbStart">${isActive ? 'Änderungen speichern' : 'Wiedereinstieg starten'}</button>
        ${isActive ? '<button class="btn danger block" data-act="cbEnd">Wiedereinstieg beenden</button>' : ''}</div>`;
      return { title: 'Wiedereinstieg', body };
    }
  });
}

Object.assign(A, {
  ciFit(el) { topSheet().ctx.fitness = el.dataset.v; renderSheets(); },
  ciShowPain() {
    const c = topSheet().ctx;
    if (c.showPain || c.pain.length) { c.showPain = false; c.pain = []; } else c.showPain = true;
    renderSheets();
  },
  ciPain(el) {
    const c = topSheet().ctx, m = el.dataset.m, i = c.pain.indexOf(m);
    c.showPain = true;
    if (i >= 0) c.pain.splice(i, 1); else c.pain.push(m);
    renderSheets();
  },
  ciGo() {
    const c = topSheet().ctx;
    const checkin = { fitness: c.fitness, pain: [...c.pain] };
    if (c.o) { doStart(c.o, checkin); return; }
    const s = getSession(c.sessionId);
    s.checkin = checkin;
    s.items = s.items.map(it => rebuildItem(s, it));
    save(); closeAllSheets(); render(); toast('Tagesform übernommen');
  },
  ciEdit() { closeAllSheets(); openCheckin({ sessionId: UI.sessionId }); },
  adjReset() {
    const s = getSession(UI.sessionId);
    const c = topSheet().ctx;
    const i = s.items.findIndex(x => x.id === c.itemId);
    s.items[i] = rebuildItem(s, s.items[i], { noAdjust: true });
    c.active = 0;
    save(); renderSheets(); render(); toast('Anpassung aufgehoben');
  },
  adjReplace() {
    const s = getSession(UI.sessionId);
    const itemId = topSheet().ctx.itemId;
    const it = s.items.find(x => x.id === itemId);
    const ex = exById(it.exerciseId);
    openPicker('Übung ersetzen', ids => {
      const i = s.items.findIndex(x => x.id === itemId);
      if (i < 0) return;
      const fresh = ids.map(id => makeItem(exById(id), it.planSets || it.sets.length, it.repMin, it.repMax, s));
      s.items.splice(i, 1, ...fresh);
      if (topSheet() && topSheet().swipe) Object.assign(topSheet().ctx, { itemId: fresh[0].id, active: 0, editing: false });
      toast(`Ersetzt durch ${fresh.map(x => x.name).join(', ')}`);
    }, { muscle: ex ? ex.muscle : '' });
  },
  comeback() { openComeback(); },
  cbPreset(el) { const c = topSheet().ctx, p = COMEBACK_PRESETS[el.dataset.v]; Object.assign(c, { preset: el.dataset.v, weeks: p.weeks, startPct: p.startPct }); renderSheets(); },
  cbStep(el) {
    const c = topSheet().ctx, d = Number(el.dataset.d);
    if (el.dataset.f === 'weeks') c.weeks = Math.min(6, Math.max(1, c.weeks + d));
    else c.startPct = Math.min(90, Math.max(30, c.startPct + d));
    c.preset = null; renderSheets();
  },
  cbStart() {
    const c = topSheet().ctx;
    const tpl = ensureComebackTemplate();
    if (!tpl.items.length) { toast('Die Ganzkörper-Vorlage hat noch keine Übungen'); return; }
    S.comeback = { active: true, startDate: c.startDate || todayISO(), weeks: c.weeks, startPct: c.startPct, templateId: tpl.id };
    save(); closeAllSheets(); render({ top: true });
    toast(`Wiedereinstieg aktiv: ${c.weeks} Woche${c.weeks > 1 ? 'n' : ''}, Start mit ${c.startPct} %`);
  },
  cbEnd() {
    if (!confirm('Wiedereinstieg beenden? Ab sofort gilt wieder dein normaler Plan.')) return;
    S.comeback.active = false;
    save(); closeAllSheets(); render({ top: true }); toast('Wiedereinstieg beendet');
  }
});
Object.assign(C, {
  wakeSetting(el) { S.settings.wake = el.value === '1'; save(); updateWake(); },
  restSetting(el) { S.settings.rest = Number(el.value); if (!S.settings.rest) clearRest(); save(); renderSheets(); },
  restSigSetting(el) { S.settings.restSignal = el.value === '1'; save(); if (S.settings.restSignal) { unlockAudio(); restSignal(); } },
  ciSetting(el) { S.settings.checkin = el.value === '1'; save(); },
  cbDate(el) { if (el.value) topSheet().ctx.startDate = el.value; }
});

/* ---------- Feedback, Teilen, Installation ---------- */
function isStandalone() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
function isAndroid() { return /android/i.test(navigator.userAgent); }
function installHelp() {
  return isAndroid()
    ? 'Installation: In Chrome oben rechts auf ⋮ tippen, dann „App installieren“ oder „Zum Startbildschirm hinzufügen“.'
    : 'Installation: In Safari auf Teilen tippen, dann „Zum Home-Bildschirm“.';
}
function deviceInfo() {
  const ua = navigator.userAgent;
  let os = /android ([\d.]+)/i.exec(ua) ? `Android ${/android ([\d.]+)/i.exec(ua)[1]}` : /iphone os ([\d_]+)/i.exec(ua) ? `iOS ${/iphone os ([\d_]+)/i.exec(ua)[1].replace(/_/g, '.')}` : navigator.platform || 'unbekannt';
  const browser = /edg\//i.test(ua) ? 'Edge' : /samsungbrowser/i.test(ua) ? 'Samsung Internet' : /chrome|crios/i.test(ua) ? 'Chrome' : /firefox|fxios/i.test(ua) ? 'Firefox' : /safari/i.test(ua) ? 'Safari' : 'Browser';
  return `App-Version ${VERSION} · ${os} · ${browser} · ${isStandalone() ? 'installiert' : 'im Browser'} · Bildschirm ${screen.width}×${screen.height} · ${todayISO()}`;
}
const FEEDBACK_KINDS = {
  fehler: { title: 'Fehler melden', main: 'Was ist passiert?', mainPh: 'Was hast du gesehen, und was hättest du erwartet?', second: 'Wie kam es dazu?', secondPh: 'Was hast du kurz davor gemacht? (optional)', field: 'was', field2: 'schritte' },
  wunsch: { title: 'Wunsch oder Idee', main: 'Was wünschst du dir?', mainPh: 'Beschreibe die Funktion oder Änderung in eigenen Worten.', second: 'Wofür brauchst du das?', secondPh: 'Optional, hilft bei der besten Lösung', field: 'wunsch', field2: 'warum' }
};
const FB_KEY = 'trainingslog-feedback';
function loadFbDraft() { try { return JSON.parse(localStorage.getItem(FB_KEY)) || {}; } catch (e) { return {}; } }
function saveFbDraft(c) {
  try {
    if (c && (c.title || c.main || c.second)) localStorage.setItem(FB_KEY, JSON.stringify({ kind: c.kind, title: c.title, main: c.main, second: c.second }));
    else localStorage.removeItem(FB_KEY);
  } catch (e) { /* Speicher gesperrt */ }
}
function openFeedback(kind) {
  const saved = loadFbDraft();
  openSheet({
    full: true,
    ctx: { title: '', main: '', second: '', ...saved, kind: kind || saved.kind || 'wunsch' },
    render(ctx) {
      const k = FEEDBACK_KINDS[ctx.kind];
      const body = `<div class="seg" style="margin-bottom:16px"><button class="${ctx.kind === 'fehler' ? 'on' : ''}" data-act="fbKind" data-k="fehler">Fehler</button><button class="${ctx.kind === 'wunsch' ? 'on' : ''}" data-act="fbKind" data-k="wunsch">Wunsch oder Idee</button></div>
        <label class="field"><span>Kurzer Titel</span><input data-in="fbTitle" value="${esc(ctx.title)}" maxlength="80" placeholder="${ctx.kind === 'fehler' ? 'z. B. Satz lässt sich nicht speichern' : 'z. B. Pausen-Timer nach jedem Satz'}"></label>
        <label class="field"><span>${k.main}</span><textarea data-in="fbMain" rows="5" placeholder="${k.mainPh}">${esc(ctx.main)}</textarea></label>
        <label class="field"><span>${k.second}</span><textarea data-in="fbSecond" rows="3" placeholder="${k.secondPh}">${esc(ctx.second)}</textarea></label>
        <div class="card small muted">So geht es weiter: Mit „Weiter zu GitHub“ öffnet sich das ausgefüllte Formular. Beim ersten Mal meldest du dich bei GitHub an oder legst ein kostenloses Konto an, dann tippst du auf „Create“ bzw. „Submit new issue“. Gerät und App-Version werden automatisch mitgeschickt. Neue Meldungen werden einmal pro Woche bearbeitet, über Antworten informiert dich GitHub per E-Mail.</div>`;
      return {
        title: 'Feedback',
        body,
        foot: `<button class="btn white block spread" data-act="fbSend">Weiter zu GitHub ${IC.play}</button>`
      };
    }
  });
}
function feedbackUrl(ctx) {
  const k = FEEDBACK_KINDS[ctx.kind];
  const prefix = ctx.kind === 'fehler' ? 'Fehler: ' : 'Wunsch: ';
  const params = new URLSearchParams({ template: `${ctx.kind}.yml`, title: prefix + (ctx.title.trim() || ctx.main.trim().slice(0, 60)), geraet: deviceInfo() });
  params.set(k.field, ctx.main.trim());
  if (ctx.second.trim()) params.set(k.field2, ctx.second.trim());
  return `https://github.com/${REPO}/issues/new?${params.toString()}`;
}

Object.assign(A, {
  feedback(el) { closeAllSheets(); openFeedback(el.dataset.kind); },
  fbKind(el) { topSheet().ctx.kind = el.dataset.k; renderSheets(); },
  fbSend() {
    const c = topSheet().ctx;
    if (!c.main.trim()) { toast('Bitte beschreibe kurz, worum es geht'); return; }
    window.open(feedbackUrl(c), '_blank', 'noopener');
    saveFbDraft(null);
    closeSheet();
    toast('Formular geöffnet. Zum Abschicken dort auf „Create“ tippen.');
  },
  // Die Version geht mit, damit der Chat einen veralteten Stand erkennt
  helpChat() { window.open(`${HELP_URL}#v${VERSION.replace(/\./g, '-')}`, '_blank', 'noopener'); },
  feedbackList() { window.open(`https://github.com/${REPO}/issues?q=is%3Aissue`, '_blank', 'noopener'); },
  async shareApp() {
    const data = { title: 'Trainingslog', text: 'Meine Trainings-App: Training planen, Sätze loggen, Fortschritt sehen. Öffne den Link und installiere sie auf dem Startbildschirm.', url: APP_URL };
    try {
      if (navigator.share) { await navigator.share(data); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(APP_URL); toast('Link kopiert'); } catch (e) { toast(APP_URL); }
  },
  async installApp() {
    const p = UI.installPrompt;
    if (!p) { toast(installHelp()); return; }
    p.prompt();
    try { await p.userChoice; } catch (e) { /* ignorieren */ }
    UI.installPrompt = null;
    closeAllSheets(); render();
  }
});
Object.assign(I, {
  fbTitle(el) { topSheet().ctx.title = el.value; saveFbDraft(topSheet().ctx); },
  fbMain(el) { topSheet().ctx.main = el.value; saveFbDraft(topSheet().ctx); },
  fbSecond(el) { topSheet().ctx.second = el.value; saveFbDraft(topSheet().ctx); }
});
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  UI.installPrompt = e;
  if (S && !UI.sessionId && UI.tab === 'home') render();
});
window.addEventListener('appinstalled', () => { UI.installPrompt = null; toast('Trainingslog wurde installiert'); });

async function exportData() {
  const json = JSON.stringify(S, null, 1);
  const name = `trainingslog-backup-${todayISO()}.json`;
  const file = new File([json], name, { type: 'application/json' });
  const mark = () => { S.lastExport = new Date().toISOString(); save(); render(); if (sheetStack.length) renderSheets(); };
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Trainingslog Backup' });
      mark(); return;
    }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
  mark();
}

/* ---------- Event-Delegation ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled || el.closest('.out')) return;
  const fn = A[el.dataset.act];
  if (!fn) return;
  e.preventDefault();
  e.stopPropagation();
  if (holdFired) { holdFired = false; return; }
  const d = topSheet();
  try { fn(el, e); if (d && d.draft && topSheet() === d) d.dirty = true; } catch (err) { console.error(err); toast('Fehler: ' + err.message); }
});
function onField(map, attr) {
  return e => {
    const el = e.target, fn = el.dataset && map[el.dataset[attr]];
    if (!fn || el.closest('.out')) return;
    const d = topSheet();
    if (d && d.draft && !/Q$/.test(el.dataset[attr])) d.dirty = true;
    fn(el, e);
  };
}
document.addEventListener('input', onField(I, 'in'));
document.addEventListener('change', onField(C, 'ch'));
document.addEventListener('focusin', e => {
  const el = e.target;
  if (el.matches && el.matches('.stp input, .weigh input')) setTimeout(() => { try { el.select(); } catch (_) { /* iOS */ } }, 0);
});
/* ---------- Gesten im Fenster ----------
   Nach unten ziehen schließt, seitlich wischen wechselt im Training die Übung. */
let drag = null;
document.addEventListener('touchstart', e => {
  drag = null;
  if (e.target.closest('.drag-h')) return; // Ziehgriff sortiert, schließt nicht
  const w = e.target.closest('.sheet-wrap:not(.out)');
  if (!w || e.touches.length > 1) return;
  const t = e.touches[0];
  drag = { w, x: t.clientX, y: t.clientY, time: e.timeStamp, last: t.clientY, lastTime: e.timeStamp, v: 0, mode: null, target: e.target };
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!drag || e.touches.length > 1) return;
  const t = e.touches[0], dx = t.clientX - drag.x, dy = t.clientY - drag.y;
  const sheet = $('.sheet', drag.w), body = $('.sheet-body', sheet);
  if (!drag.mode) {
    if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
    const inBody = body.contains(drag.target);
    const area = drag.target.closest('textarea');
    const horizontal = Math.abs(dx) > Math.abs(dy) * 1.3;
    if (horizontal) drag.mode = topSheet() && topSheet().swipe && inBody ? 'x' : 'none';
    else if (dy > 0 && sheet.contains(drag.target) && (!inBody || body.scrollTop <= 0) && !(area && area.scrollTop > 0)) drag.mode = 'y';
    else drag.mode = inBody && body.scrollHeight > body.clientHeight + 1 ? 'scroll' : 'none';
    if (drag.mode === 'y' || drag.mode === 'x') { stopHold(); flushFocus(); drag.w.classList.remove('in'); drag.w.classList.add('dragging'); }
  }
  if (drag.mode === 'scroll') return;
  if (e.cancelable) e.preventDefault();
  if (drag.mode === 'y') {
    const y = Math.max(0, dy);
    drag.v = (t.clientY - drag.last) / Math.max(1, e.timeStamp - drag.lastTime);
    drag.last = t.clientY; drag.lastTime = e.timeStamp;
    sheet.style.transform = `translateY(${y}px)`;
    $('.backdrop', drag.w).style.opacity = String(Math.max(0, 1 - y / sheet.offsetHeight));
  } else if (drag.mode === 'x') {
    drag.dx = dx;
    const can = neighborItem(dx < 0 ? 1 : -1);
    body.style.transform = `translateX(${dx * (can ? 0.6 : 0.15)}px)`;
  }
}, { passive: false });
function endDrag(e) {
  const d = drag;
  drag = null;
  if (!d || (d.mode !== 'y' && d.mode !== 'x')) return;
  const sheet = $('.sheet', d.w), body = $('.sheet-body', sheet);
  d.w.classList.remove('dragging');
  const cancelled = e.type === 'touchcancel';
  if (d.mode === 'x') {
    if (body) body.style.transform = '';
    const dir = d.dx < 0 ? 1 : -1;
    if (!cancelled && Math.abs(d.dx) > 60 && neighborItem(dir)) showItem(neighborItem(dir).id, dir);
    return;
  }
  const y = Math.max(0, d.last - d.y);
  const flick = d.v > 0.5 && e.timeStamp - d.lastTime < 120 && y > 30;
  // Vor dem Schließen neu auslesen, damit die Animation an der Fingerposition beginnt
  void sheet.offsetHeight;
  if (!cancelled && (flick || y > Math.min(170, sheet.offsetHeight * 0.28))) dismissSheets(true);
  else { sheet.style.transform = ''; $('.backdrop', d.w).style.opacity = ''; }
}
document.addEventListener('touchend', endDrag);
document.addEventListener('touchcancel', endDrag);

/* Übungen am Griff ziehen (Fenster „Reihenfolge ändern“) */
let sortDrag = null;
document.addEventListener('pointerdown', e => {
  const h = e.target.closest('.drag-h');
  if (!h || e.button || sortDrag) return;
  const row = h.closest('.order-row'), list = row && row.parentElement, body = row && row.closest('.sheet-body');
  if (!list || !body) return;
  e.preventDefault();
  const rows = [...list.children];
  const tops = rows.map(r => r.offsetTop);
  const from = rows.indexOf(row);
  sortDrag = { id: row.dataset.oi, row, rows, tops, from, to: from, body, y: e.clientY, scroll: body.scrollTop, pid: e.pointerId,
    step: rows.length > 1 ? tops[1] - tops[0] : row.offsetHeight };
  list.classList.add('sorting'); row.classList.add('lifted');
  try { h.setPointerCapture(e.pointerId); } catch (_) { /* ältere Browser */ }
});
document.addEventListener('pointermove', e => {
  const d = sortDrag;
  if (!d || e.pointerId !== d.pid) return;
  e.preventDefault();
  const r = d.body.getBoundingClientRect();
  if (e.clientY < r.top + 48) d.body.scrollTop -= 8;
  else if (e.clientY > r.bottom - 48) d.body.scrollTop += 8;
  const dy = e.clientY - d.y + d.body.scrollTop - d.scroll;
  d.row.style.transform = `translateY(${dy}px)`;
  const center = d.tops[d.from] + d.row.offsetHeight / 2 + dy;
  d.to = d.rows.filter((x, i) => i !== d.from && d.tops[i] + x.offsetHeight / 2 < center).length;
  d.rows.forEach((x, i) => {
    if (i === d.from) return;
    const shift = d.from < i && i <= d.to ? -d.step : d.to <= i && i < d.from ? d.step : 0;
    x.style.transform = shift ? `translateY(${shift}px)` : '';
  });
}, { passive: false });
function endSortDrag(e) {
  const d = sortDrag;
  if (!d || e.pointerId !== d.pid) return;
  sortDrag = null;
  d.row.parentElement && d.row.parentElement.classList.remove('sorting');
  d.row.classList.remove('lifted');
  for (const x of d.rows) x.style.transform = '';
  if (e.type === 'pointerup' && d.to !== d.from) moveSessionItem(d.id, d.to);
}
document.addEventListener('pointerup', endSortDrag);
document.addEventListener('pointercancel', endSortDrag);

/* +/− gedrückt halten zählt weiter */
const HOLD_ACTS = ['stp', 'bwStep'];
let hold = null, holdFired = false;
function stopHold() { if (hold) { clearTimeout(hold.timer); hold = null; } }
document.addEventListener('pointerdown', e => {
  stopHold(); holdFired = false;
  const el = e.target.closest('[data-act]');
  if (!el || !HOLD_ACTS.includes(el.dataset.act) || e.button) return;
  hold = { n: 0, x: e.clientX, y: e.clientY };
  const tick = () => {
    if (!hold || !el.isConnected) return stopHold();
    holdFired = true;
    A[el.dataset.act](el);
    hold.n++;
    hold.timer = setTimeout(tick, hold.n > 12 ? 60 : 120);
  };
  hold.timer = setTimeout(tick, 420);
});
document.addEventListener('pointermove', e => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 14) stopHold(); });
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, stopHold);
document.addEventListener('contextmenu', e => { if (e.target.closest(HOLD_ACTS.map(a => `[data-act="${a}"]`).join(','))) e.preventDefault(); });
// Wischen in der Wochenleiste
let touch = null;
document.addEventListener('touchstart', e => {
  if (!e.target.closest('#calbox')) { touch = null; return; }
  touch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
document.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y;
  touch = null;
  if (Math.abs(dx) > 50 && Math.abs(dy) < 40) A.calShift({ dataset: { d: dx < 0 ? '1' : '-1' } });
}, { passive: true });
// Laufzeit im Training aktualisieren
setInterval(() => {
  const el = $('#elapsed');
  if (!el || !UI.sessionId) return;
  const s = getSession(UI.sessionId);
  if (s && !s.finishedAt) el.innerHTML = IC.clock + fmtElapsed(s);
}, 20000);

/* ---------- Start ---------- */
async function init() {
  let loaded = null;
  try { loaded = await DB.load(); } catch (e) { loaded = null; }
  S = loaded ? migrate(loaded) : defaultState();
  await saveNow();
  UI.selDay = todayISO();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  Nav.depth = (history.state && history.state.d) || 0;
  // Laufendes Training direkt wieder öffnen
  const run = runningSession();
  if (run && Date.now() - run.startedAt < 6 * 3600000) UI.sessionId = run.id;
  render({ top: true });
  DB.isPersisted().then(p => {
    UI.persisted = p;
    if (!p) return DB.requestPersist().then(r => { UI.persisted = r; });
  });
}
init();
