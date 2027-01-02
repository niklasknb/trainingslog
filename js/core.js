'use strict';
/* Trainingslog – App-Logik (Vanilla JS, keine Abhängigkeiten) */

const VERSION = '2.6.0';
const REPO = 'niklasknb/trainingslog';
const HELP_URL = 'https://claude.ai/artifact/9UUPkXxsvR5rxAbWH1tq7w';
const APP_URL = 'https://niklasknb.github.io/trainingslog/';
const WD_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const WD_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const COLORS = ['#f2703f', '#3a5bff', '#34c759', '#a855f7', '#f5b83d', '#ef4444', '#14b8a6', '#ec4899'];
const CHECK_SVG = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';

let S = null;
const UI = {
  tab: 'home', calMode: 'week', selDay: null, sessionId: null, preview: null,
  ex: { q: '', muscle: '', equip: '' }, statTab: 'training', planDraft: null,
  metric: 'e1rm', pick: null, persisted: null
};
const sheetStack = [];

/* ---------- Hilfsfunktionen ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function pad(n) { return String(n).padStart(2, '0'); }
function iso(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function parse(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
function todayISO() { return iso(new Date()); }
function wdOf(s) { return (parse(s).getDay() + 6) % 7; }
function weekStart(s) { return addDays(s, -wdOf(s)); }
function daysBetween(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
function fmtShort(s) { const d = parse(s); return `${d.getDate()}.${d.getMonth() + 1}.`; }
function fmtDay(s) { const d = parse(s); return `${WD_SHORT[wdOf(s)]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`; }
function fmtLong(s) { const d = parse(s); return `${WD_LONG[wdOf(s)]}, ${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; }
function fmtNum(n) { if (n == null || n === '' || !isFinite(n)) return '–'; return String(Math.round(n * 100) / 100).replace('.', ','); }
function inNum(n) { return n == null ? '' : String(Math.round(n * 100) / 100).replace('.', ','); }
function parseNum(v) {
  if (v == null) return null;
  v = String(v).trim().replace(',', '.');
  if (v === '') return null;
  const n = Number(v);
  return isFinite(n) ? n : null;
}
function parseIntOrNull(v) { const n = parseNum(v); return n == null ? null : Math.max(0, Math.round(n)); }
function exCount(n) { return `${n} Übung${n === 1 ? '' : 'en'}`; }
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

/* Kurze Meldung unten; mit undo erscheint „Rückgängig“ */
function toast(msg, undo) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button>Rückgängig</button>' : ''}`;
  if (undo) t.querySelector('button').onclick = () => { t.classList.remove('show'); undo(); };
  t.classList.toggle('action', !!undo);
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), undo ? 6000 : Math.max(2200, msg.length * 45));
}

/* ---------- Zustand ---------- */
function defaultState() {
  return {
    version: 1,
    exercises: CATALOG.map(e => ({ ...e })),
    equipmentWeights: JSON.parse(JSON.stringify(DEFAULT_WEIGHTS)),
    templates: [
      { id: uid(), name: 'Push', color: COLORS[0], items: [] },
      { id: uid(), name: 'Pull', color: COLORS[1], items: [] }
    ],
    plans: [],
    overrides: {},
    extras: [],
    sessions: [],
    settings: { strategy: 'double', progV: 2, bwStep: 0.1, checkin: true, wake: true, rest: 120, restSignal: true },
    rest: null,
    comeback: null,
    bodyweights: {},
    lastExport: null
  };
}

function migrate(s) {
  const d = defaultState();
  for (const k of Object.keys(d)) if (s[k] == null) s[k] = d[k];
  // Ab 2.3 ist Double Progression Standard; danach zählt die Wahl in den Einstellungen
  if (!s.settings.progV) s.settings = { ...s.settings, strategy: 'double' };
  s.settings = { ...d.settings, ...s.settings };
  for (const eq of EQUIPMENT) if (!Array.isArray(s.equipmentWeights[eq])) s.equipmentWeights[eq] = [...DEFAULT_WEIGHTS[eq]];
  // Laufende Pause nur behalten, wenn sie noch aktuell ist und das Training dazu offen ist
  if (s.rest && !(Date.now() < s.rest.end + 60000 && s.sessions.some(x => x.id === s.rest.sessionId && !x.finishedAt))) s.rest = null;
  const have = new Set(s.exercises.map(e => e.id));
  for (const c of CATALOG) if (!have.has(c.id)) s.exercises.push({ ...c });
  const remap = { '#ff7a1a': COLORS[0], '#3b8cff': COLORS[1], '#3ccf7a': COLORS[2], '#b26bff': COLORS[3] };
  for (const t of s.templates) if (remap[t.color]) t.color = remap[t.color];
  for (const x of s.sessions) if (remap[x.color]) x.color = remap[x.color];
  if (s.comeback && s.comeback.active && todayISO() > addDays(s.comeback.startDate, s.comeback.weeks * 7 - 1)) s.comeback.active = false;
  return s;
}

let saveTimer = null;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => DB.save(S), 250); }
function saveNow() { clearTimeout(saveTimer); return DB.save(S); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && S) saveNow(); });
window.addEventListener('pagehide', () => { if (S) saveNow(); });

const exById = id => S.exercises.find(e => e.id === id);
const tplById = id => S.templates.find(t => t.id === id);
const getSession = id => S.sessions.find(s => s.id === id);
function weightsFor(ex) {
  if (!ex) return [];
  if (ex.weights && ex.weights.length) return ex.weights;
  return S.equipmentWeights[ex.equipment] || [];
}
function parseWeightList(text) {
  const vals = String(text || '').split(/[;\s]+/).map(parseNum).filter(v => v != null && v >= 0);
  return [...new Set(vals.map(v => Math.round(v * 100) / 100))].sort((a, b) => a - b);
}
function weightSummary(list) {
  if (!list || !list.length) return 'keine Stufen';
  const sorted = [...list].sort((a, b) => a - b);
  let step = null, even = sorted.length > 2;
  for (let i = 1; i < sorted.length; i++) {
    const d = Math.round((sorted[i] - sorted[i - 1]) * 100) / 100;
    if (step == null) step = d; else if (d !== step) even = false;
  }
  const base = `${fmtNum(sorted[0])}–${fmtNum(sorted[sorted.length - 1])} kg`;
  return even ? `${base}, ${fmtNum(step)}er Schritte` : `${base}, ${sorted.length} Stufen`;
}
function filterExercises(f, includeHidden) {
  const words = norm(f.q || '').split(/\s+/).filter(Boolean);
  return S.exercises
    .filter(e => includeHidden || !e.hidden)
    .filter(e => !f.muscle || e.muscle === f.muscle)
    .filter(e => !f.equip || e.equipment === f.equip)
    .filter(e => { const h = norm(`${e.name} ${e.muscle} ${e.equipment}`); return words.every(w => h.includes(w)); })
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));
}
function muscleSelect(key, val) {
  return `<select data-ch="${key}"><option value="">Alle Muskelgruppen</option>${MUSCLES.map(m => `<option ${m === val ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>`;
}
function equipSelect(key, val) {
  return `<select data-ch="${key}"><option value="">Alle Ausrüstung</option>${EQUIPMENT.map(m => `<option ${m === val ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>`;
}

/* ---------- Kalender-Logik ---------- */
function planFor(date) {
  let p = null;
  for (const pl of S.plans) if (pl.validFrom <= date && (!p || pl.validFrom >= p.validFrom)) p = pl;
  return p;
}
function latestPlan() {
  let p = null;
  for (const pl of S.plans) if (!p || pl.validFrom >= p.validFrom) p = pl;
  return p;
}

function occurrences(start, end) {
  const out = [];
  for (let d = start; d <= end; d = addDays(d, 1)) {
    const plan = planFor(d);
    if (!plan) continue;
    const wd = wdOf(d);
    for (const slot of plan.slots) {
      if (slot.weekday !== wd) continue;
      const key = d + '|' + slot.id;
      const ov = S.overrides[key];
      if (ov && ov.date && ov.date !== d) continue;
      out.push({ key, origDate: d, date: d, templateId: comebackTpl(d) || slot.templateId, skipped: !!(ov && ov.skipped) });
    }
  }
  for (const [key, ov] of Object.entries(S.overrides)) {
    if (!ov.date) continue;
    const origDate = key.slice(0, 10);
    if (ov.date === origDate || ov.date < start || ov.date > end) continue;
    const plan = planFor(origDate);
    const slot = plan && plan.slots.find(s => s.id === key.slice(11));
    if (!slot) continue;
    out.push({ key, origDate, date: ov.date, templateId: comebackTpl(ov.date) || slot.templateId, moved: true, skipped: !!ov.skipped });
  }
  for (const x of S.extras) {
    if (x.date >= start && x.date <= end) out.push({ key: 'x|' + x.id, extraId: x.id, origDate: x.date, date: x.date, templateId: x.templateId, extra: true });
  }
  const used = new Set();
  for (const o of out) {
    const s = S.sessions.find(s => s.plannedKey === o.key);
    if (s) { o.sessionId = s.id; o.date = s.date; used.add(s.id); }
  }
  for (const s of S.sessions) {
    if (used.has(s.id) || s.date < start || s.date > end) continue;
    out.push({ key: 's|' + s.id, origDate: s.date, date: s.date, templateId: s.templateId, sessionId: s.id, adhoc: true });
  }
  return out.filter(o => o.date >= start && o.date <= end).sort((a, b) => a.date.localeCompare(b.date));
}
function findOcc(key, date) { return occurrences(date, date).find(o => o.key === key); }

function occStatus(o) {
  const t = todayISO();
  const sess = o.sessionId && getSession(o.sessionId);
  if (sess) return sess.finishedAt ? { label: 'Erledigt', cls: 'ok' } : { label: 'Läuft', cls: 'run' };
  if (o.skipped) return { label: 'Ausgelassen', cls: 'skip' };
  if (o.date < t) return { label: 'Verpasst', cls: 'miss' };
  if (o.date === t) return { label: 'Heute', cls: 'run' };
  return { label: 'Geplant', cls: '' };
}

function moveOcc(o, date) {
  if (o.extra) {
    const x = S.extras.find(x => x.id === o.extraId);
    if (x) x.date = date;
    return;
  }
  const ov = S.overrides[o.key] || {};
  if (date === o.origDate) delete ov.date; else ov.date = date;
  ov.templateId = o.templateId;
  if (!ov.date && !ov.skipped) delete S.overrides[o.key]; else S.overrides[o.key] = ov;
}
function setSkipped(o, skipped) {
  const ov = S.overrides[o.key] || {};
  if (skipped) ov.skipped = true; else delete ov.skipped;
  ov.templateId = o.templateId;
  if (!ov.date && !ov.skipped) delete S.overrides[o.key]; else S.overrides[o.key] = ov;
}

/* ---------- Trainings-Logik ---------- */
/* ---------- Tagesform & Wiedereinstieg ---------- */
const FITNESS = {
  top: { label: 'Top fit', sub: 'Plan wie vorgesehen, RIR 1', pct: 1, setDelta: 0, reps: null, rir: 1 },
  normal: { label: 'Normal', sub: 'Plan wie vorgesehen, RIR 1', pct: 1, setDelta: 0, reps: null, rir: 1 },
  tired: { label: 'Etwas müde', sub: '−10 % Gewicht, untere Wdh-Grenze, RIR 2', pct: 0.9, setDelta: 0, reps: 'min', rir: 2 },
  bad: { label: 'Angeschlagen', sub: '−20 % Gewicht, 1 Satz weniger, RIR 3', pct: 0.8, setDelta: -1, reps: 'min', rir: 3 }
};
const RIR_COMEBACK = 3, RIR_PAIN = 4, RIR_PAIN_SEC = 3;
/* Übungen, bei denen das Gewicht unterstützt: weniger Gewicht ist schwerer */
const isAssisted = ex => /^assistierte/.test(norm(ex.name));
const PAIN_PCT = 0.5;        // Übung trainiert direkt die schmerzende Muskelgruppe
const PAIN_SEC_PCT = 0.75;   // schmerzende Muskelgruppe ist mitbelastet
const COMEBACK_END_PCT = 85; // Intensität in der letzten Wiedereinstiegswoche
const COMEBACK_PRESETS = {
  short: { label: '2–4 Wochen', weeks: 1, startPct: 70 },
  mid: { label: '1–3 Monate', weeks: 2, startPct: 60 },
  long: { label: 'Über 3 Monate', weeks: 3, startPct: 50 }
};
const COMEBACK_EXERCISES = ['c-beinpresse', 'c-brustpresse-maschine', 'c-latzug-breit', 'c-rudermaschine-brustgestuetzt', 'c-schulterpresse-maschine', 'c-beinbeuger-sitzend', 'c-kabel-crunches'];

/* Muskelgruppen, die eine Übung neben ihrer Hauptmuskelgruppe stark mitbelastet */
function secondaryMuscles(ex) {
  const n = norm(ex.name), m = ex.muscle, out = new Set();
  const has = re => re.test(n);
  const press = has(/druck|press|dips|liegestutz|push/) && !has(/beinpresse|wadenheben/);
  if (press && ['Brust', 'Schultern', 'Trizeps'].includes(m)) { if (m !== 'Schultern') out.add('Schultern'); if (m !== 'Trizeps') out.add('Trizeps'); }
  if (has(/rudern|row|klimmz|chin|latzug|pull-up|pulldown/) && ['Latissimus', 'Oberer Rücken'].includes(m)) { out.add('Bizeps'); out.add('Unterarme'); }
  if (has(/vorgebeugt|pendlay|t-bar|meadows/)) out.add('Unterer Rücken');
  if (has(/kreuzheben|good morning|rack pull|swing/)) { out.add('Unterer Rücken'); out.add('Gesäß'); out.add('Beinbizeps'); }
  if (has(/kniebeug|squat|ausfallschritt|split|step-up|beinpresse|hackenschmidt|lunge/) && m === 'Quadrizeps') { out.add('Gesäß'); out.add('Adduktoren'); }
  if (has(/kniebeug|squat|good morning/) && ex.equipment === 'Langhantel') out.add('Unterer Rücken');
  if (has(/hip thrust|glute bridge/)) out.add('Beinbizeps');
  if (has(/curl/) && m === 'Bizeps') out.add('Unterarme');
  if (has(/shrug|farmer/)) out.add('Unterarme');
  out.delete(m);
  return [...out];
}

function comebackInfo(date) {
  const c = S.comeback;
  if (!c || !c.active) return null;
  const end = addDays(c.startDate, c.weeks * 7 - 1);
  if (date < c.startDate || date > end) return null;
  const week = Math.floor(daysBetween(c.startDate, date) / 7);
  const pct = c.weeks > 1 ? c.startPct + (COMEBACK_END_PCT - c.startPct) * week / (c.weeks - 1) : c.startPct;
  return { week: week + 1, weeks: c.weeks, pct: Math.round(pct) / 100, end, templateId: c.templateId };
}
function comebackTpl(date) {
  const ci = comebackInfo(date);
  return ci && tplById(ci.templateId) ? ci.templateId : null;
}
function ensureComebackTemplate() {
  let t = S.comeback && tplById(S.comeback.templateId);
  if (!t) t = S.templates.find(x => x.comeback);
  if (!t) {
    t = { id: uid(), name: 'Ganzkörper', color: COLORS[6], comeback: true, items: [] };
    for (const id of COMEBACK_EXERCISES) if (exById(id)) t.items.push({ id: uid(), exerciseId: id, sets: 2, repMin: 12, repMax: 15 });
    S.templates.push(t);
  }
  return t;
}

/* Anpassung einer Übung an Wiedereinstieg, Tagesform und Schmerzen */
const ADJ_RANK = { comeback: 1, fit: 2, sec: 3, pain: 4 };
function adjustmentFor(session, ex) {
  let pct = 1, setDelta = 0, reps = null, level = null, rir = Progression.TARGET_RIR;
  const reasons = [];
  const bump = l => { if (!level || ADJ_RANK[l] > ADJ_RANK[level]) level = l; };
  if (session.comeback) { pct *= session.comeback.pct; reps = 'max'; rir = Math.max(rir, RIR_COMEBACK); reasons.push(`Wiedereinstieg ${Math.round(session.comeback.pct * 100)} %`); bump('comeback'); }
  const ci = session.checkin;
  if (ci) {
    const f = FITNESS[ci.fitness] || FITNESS.normal;
    rir = Math.max(rir, f.rir);
    if (f.pct < 1 || f.setDelta) { pct *= f.pct; setDelta += f.setDelta; if (f.reps && !reps) reps = f.reps; reasons.push(f.label); bump('fit'); }
    const pain = ci.pain || [];
    if (pain.includes(ex.muscle)) {
      pct *= PAIN_PCT; setDelta = Math.min(setDelta, 0) - 1; reps = 'max'; rir = Math.max(rir, RIR_PAIN);
      reasons.push(`Schmerzen ${ex.muscle}`); bump('pain');
    } else {
      const sec = secondaryMuscles(ex).filter(m => pain.includes(m));
      if (sec.length) { pct *= PAIN_SEC_PCT; rir = Math.max(rir, RIR_PAIN_SEC); reasons.push(`${sec.join(', ')} mitbelastet`); bump('sec'); }
    }
  }
  if (isAssisted(ex)) pct = 1; // weniger Unterstützung wäre schwerer statt leichter
  return { pct, setDelta, reps, rir, level, reasons };
}
function snapDown(w, list) {
  if (w == null) return null;
  if (!list || !list.length) return Math.max(0, Math.floor(w * 2) / 2);
  const sorted = [...list].sort((a, b) => a - b);
  let best = null;
  for (const v of sorted) if (v <= w + 1e-9) best = v;
  return best == null ? sorted[0] : best;
}
function makeItem(ex, setCount, repMin, repMax, session, opts = {}) {
  const adj = opts.noAdjust ? { pct: 1, setDelta: 0, reps: null, rir: Progression.TARGET_RIR, level: null, reasons: [] } : adjustmentFor(session, ex);
  const weights = weightsFor(ex);
  // Basis: letzte Einheit ohne Anpassung. Gibt es keine, die letzte angepasste Einheit so wie sie war.
  const clean = Progression.lastPerformance(S, ex.id, session.id, session.date, true);
  const last = clean || Progression.lastPerformance(S, ex.id, session.id, session.date);
  let pct = adj.pct;
  if (!clean && last && session.comeback && !opts.noAdjust && !isAssisted(ex)) pct /= session.comeback.pct;
  const n = Math.max(1, setCount + adj.setDelta);
  // Gesteigert wird nur an normalen Tagen und nur auf Basis einer normalen Einheit
  const sug = Progression.suggest(S, {
    last, setCount: n, repMin, repMax, weights, allowRaise: !adj.level && !!clean,
    weightDir: isAssisted(ex) ? -1 : 1, bodyweight: ex.equipment === 'Körpergewicht'
  });
  const base = sug.sets;
  const sets = base.map(x => {
    const w = x.weight == null ? null : pct < 0.999 ? snapDown(x.weight * pct, weights) : x.weight;
    const r = adj.reps === 'min' ? repMin : adj.reps === 'max' ? repMax : x.reps;
    return { weight: w, reps: r, rir: adj.rir, done: false, sugg: true, sw: w, sr: r, srir: adj.rir };
  });
  const item = { id: uid(), exerciseId: ex.id, name: ex.name, repMin, repMax, planSets: setCount, sets };
  if (!adj.level && sug.info && last) item.prog = { ...sug.info, date: last.date };
  if (adj.level) item.adj = { rir: adj.rir, pct: Math.round(pct * 100) / 100, level: adj.level, reasons: adj.reasons, full: base[0] ? base[0].weight : null, fullSets: setCount };
  return item;
}
function isAdjusted(s, it) { return !!(it.adj || s.comeback); }
/* Item neu berechnen (z. B. nach geänderter Tagesform), nur solange kein Satz erledigt ist */
function rebuildItem(s, it, opts) {
  if (it.sets.some(x => x.done)) return it;
  const ex = exById(it.exerciseId);
  if (!ex) return it;
  const fresh = makeItem(ex, it.planSets || it.sets.length, it.repMin, it.repMax, s, opts);
  fresh.id = it.id;
  return fresh;
}
function createSession(tpl, date, plannedKey, checkin) {
  const s = {
    id: uid(), date, templateId: tpl ? tpl.id : null, name: tpl ? tpl.name : 'Training', color: tpl ? tpl.color : COLORS[2],
    plannedKey, startedAt: Date.now(), finishedAt: null, items: []
  };
  if (checkin) s.checkin = checkin;
  const cb = comebackInfo(date);
  if (cb && tpl && tpl.id === cb.templateId) s.comeback = { pct: cb.pct, week: cb.week, weeks: cb.weeks };
  if (tpl) for (const it of tpl.items) {
    const ex = exById(it.exerciseId);
    if (ex) s.items.push(makeItem(ex, it.sets, it.repMin, it.repMax, s));
  }
  S.sessions.push(s);
  return s;
}
function startFromOcc(o, checkin) {
  const t = todayISO();
  let date = o.date;
  if (o.date > t) { moveOcc(o, t); date = t; }
  const tpl = tplById(o.templateId);
  if (!tpl) { toast('Die Vorlage existiert nicht mehr'); return; }
  if (!tpl.items.length) toast('Die Vorlage ist leer – füge Übungen im Training hinzu');
  const s = createSession(tpl, date, o.key, checkin);
  save();
  openSession(s.id);
}
function openSession(id) {
  while (sheetStack.length) sheetStack.pop();
  renderSheets();
  UI.sessionId = id;
  UI.preview = null;
  render({ top: true });
}
function doneSets(s) { return s.items.reduce((n, it) => n + it.sets.filter(x => x.done).length, 0); }
function runningSession() {
  return S.sessions.filter(s => !s.finishedAt).sort((a, b) => b.startedAt - a.startedAt)[0] || null;
}

/* ---------- Historie / Fortschritt ---------- */
function exerciseHistory(exId) {
  const res = [];
  for (const s of S.sessions) {
    if (!s.finishedAt) continue;
    for (const it of s.items) {
      if (it.exerciseId !== exId) continue;
      const sets = it.sets.filter(x => x.done && x.reps != null);
      if (!sets.length) continue;
      let top = sets[0], best1rm = 0, volume = 0, maxReps = 0;
      for (const x of sets) {
        const w = x.weight || 0;
        if (w > (top.weight || 0) || (w === (top.weight || 0) && x.reps > top.reps)) top = x;
        best1rm = Math.max(best1rm, Progression.e1rm(w, x.reps, x.rir));
        volume += w * x.reps;
        maxReps = Math.max(maxReps, x.reps);
      }
      res.push({ date: s.date, sessionId: s.id, finishedAt: s.finishedAt, sets, top, e1rm: best1rm, volume, maxReps, adj: isAdjusted(s, it) });
    }
  }
  return res.sort((a, b) => (a.date + a.finishedAt).localeCompare(b.date + b.finishedAt));
}
const METRICS = {
  top: { label: 'Gewicht', unit: 'kg', get: h => h.top.weight || 0 },
  e1rm: { label: 'e1RM', unit: 'kg', get: h => h.e1rm },
  volume: { label: 'Volumen', unit: 'kg', get: h => h.volume },
  reps: { label: 'Max. Wdh', unit: 'Wdh', get: h => h.maxReps }
};

