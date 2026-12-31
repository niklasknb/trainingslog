'use strict';
/* Progressionslogik als austauschbares Modul.
   Jede Strategie bekommt den Kontext (letzte Leistung, Zielbereich, verfügbare Gewichte)
   und liefert pro Satz einen Vorschlag {weight, reps}. Neue Strategien (z. B. Double
   Progression oder RIR-basiert) werden einfach in STRATEGIES ergänzt. */
const Progression = (() => {

  function snap(weight, list) {
    if (weight == null || !list || !list.length) return weight;
    let best = list[0];
    for (const w of list) if (Math.abs(w - weight) < Math.abs(best - weight)) best = w;
    return best;
  }

  function nextWeight(current, list, dir) {
    if (!list || !list.length) {
      const base = current == null ? 0 : current;
      return Math.max(0, Math.round((base + dir * 2.5) * 100) / 100);
    }
    const sorted = [...list].sort((a, b) => a - b);
    if (current == null) return dir > 0 ? sorted[0] : sorted[0];
    if (dir > 0) {
      const n = sorted.find(w => w > current + 1e-9);
      return n == null ? sorted[sorted.length - 1] : n;
    }
    for (let i = sorted.length - 1; i >= 0; i--) if (sorted[i] < current - 1e-9) return sorted[i];
    return sorted[0];
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  /* Letzte abgeschlossene Einheit mit mindestens einem erledigten Satz dieser Übung. */
  /* cleanOnly: Einheiten überspringen, die wegen Tagesform, Schmerzen oder Wiedereinstieg
     bewusst leichter waren, damit sie spätere Vorschläge nicht nach unten ziehen. */
  function lastPerformance(state, exerciseId, excludeSessionId, beforeDate, cleanOnly) {
    let best = null;
    for (const s of state.sessions) {
      if (s.id === excludeSessionId || !s.finishedAt) continue;
      if (beforeDate && s.date > beforeDate) continue;
      if (cleanOnly && s.comeback) continue;
      for (const it of s.items) {
        if (it.exerciseId !== exerciseId) continue;
        if (cleanOnly && it.adj) continue;
        const sets = it.sets.filter(x => x.done && x.reps != null);
        if (!sets.length) continue;
        const sortKey = s.date + '|' + s.finishedAt;
        if (!best || sortKey > best.sortKey) best = { sortKey, date: s.date, sessionId: s.id, sets };
      }
    }
    return best;
  }

  const TARGET_RIR = 1; // Standard-Ziel für Wiederholungen in Reserve

  /* Double Progression: erst Wiederholungen bis zur oberen Grenze steigern, dann das Gewicht.
     ctx.allowRaise ist false an angepassten Tagen und wenn nur angepasste Einheiten vorliegen.
     ctx.weightDir ist -1, wenn weniger Gewicht schwerer ist (assistierte Klimmzüge).
     ctx.bodyweight: ohne Zusatzgewicht wird nicht automatisch Gewicht ergänzt. */
  function doubleProgression(ctx) {
    if (!ctx.last) return { sets: Array.from({ length: ctx.setCount }, () => ({ weight: null, reps: ctx.repMin })), info: { type: 'start' } };
    const dir = ctx.weightDir || 1;
    const refs = Array.from({ length: ctx.setCount }, (_, i) => ctx.last.sets[i] || ctx.last.sets[ctx.last.sets.length - 1]);
    const complete = ctx.last.sets.length >= ctx.setCount;
    const allTop = complete && refs.every(r => r.reps >= ctx.repMax);
    const rirOk = refs.every(r => r.rir == null || r.rir >= TARGET_RIR);
    if (allTop && rirOk && ctx.allowRaise !== false) {
      const next = refs.map(r => {
        if (ctx.bodyweight && !r.weight) return r.weight || 0;
        const n = nextWeight(r.weight, ctx.weights, dir);
        return (n - r.weight) * dir > 1e-9 ? n : snap(r.weight, ctx.weights);
      });
      const moved = refs.map((r, i) => (next[i] - (r.weight || 0)) * dir > 1e-9);
      if (moved.some(Boolean)) {
        const k = moved.indexOf(true);
        return {
          sets: next.map((w, i) => ({ weight: w, reps: moved[i] ? ctx.repMin : ctx.repMax })),
          info: { type: 'up', diff: Math.round((next[k] - (refs[k].weight || 0)) * 100) / 100 }
        };
      }
      return { sets: next.map(w => ({ weight: w, reps: ctx.repMax })), info: { type: 'max' } };
    }
    const sets = refs.map(r => {
      // RIR 0: gleiche Wdh, aber mit Reserve. RIR 1–2: eine mehr. Ab RIR 3: zwei mehr.
      const add = r.rir === 0 ? 0 : r.rir >= 3 ? 2 : 1;
      return { weight: snap(r.weight, ctx.weights), reps: clamp(r.reps + add, ctx.repMin, ctx.repMax) };
    });
    return { sets, info: { type: allTop && !rirOk ? 'rir' : 'reps' } };
  }

  const STRATEGIES = {
    double: {
      label: 'Double Progression',
      description: 'Du steigerst zuerst die Wiederholungen. Schaffst du in allen Sätzen die obere Grenze deines Bereichs mit mindestens RIR 1, schlägt die App die nächste Gewichtsstufe vor und beginnt wieder an der unteren Grenze. An angepassten Tagen wird nicht gesteigert.',
      suggest: doubleProgression
    },
    same: {
      label: 'Gleiches Gewicht wie letztes Mal',
      description: 'Schlägt pro Satz das Gewicht und die Wiederholungen der letzten Einheit vor. Die Wiederholungen werden dabei in deinen Zielbereich gelegt. Ohne Historie gibst du das Startgewicht selbst ein, Ziel ist die untere Grenze.',
      suggest(ctx) {
        const out = [];
        for (let i = 0; i < ctx.setCount; i++) {
          if (!ctx.last) { out.push({ weight: null, reps: ctx.repMin }); continue; }
          const ref = ctx.last.sets[i] || ctx.last.sets[ctx.last.sets.length - 1];
          out.push({
            weight: snap(ref.weight, ctx.weights),
            reps: clamp(ref.reps, ctx.repMin, ctx.repMax)
          });
        }
        return { sets: out, info: null };
      }
    }
  };

  function suggest(state, opts) {
    const strategy = STRATEGIES[state.settings.strategy] || STRATEGIES.double;
    const last = 'last' in opts ? opts.last
      : (lastPerformance(state, opts.exerciseId, opts.excludeSessionId, opts.beforeDate, true)
        || lastPerformance(state, opts.exerciseId, opts.excludeSessionId, opts.beforeDate));
    const res = strategy.suggest({
      last,
      setCount: opts.setCount,
      repMin: opts.repMin,
      repMax: opts.repMax,
      weights: opts.weights,
      allowRaise: opts.allowRaise,
      weightDir: opts.weightDir,
      bodyweight: opts.bodyweight
    });
    return { last, sets: res.sets, info: res.info };
  }

  function e1rm(weight, reps, rir) {
    if (!weight || !reps) return 0;
    return weight * (1 + (reps + (rir || 0)) / 30);
  }

  return { STRATEGIES, TARGET_RIR, suggest, lastPerformance, snap, nextWeight, e1rm };
})();
