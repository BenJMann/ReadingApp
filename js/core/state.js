// js/core/state.js — progreso guardado en este navegador (localStorage)
// y en un archivo independiente (Exportar / Importar progreso).
window.App = window.App || {};

(function () {
  const KEY = App.storageKey || "codigos-secretos-progreso";   // testing.html usa otra clave
  const VERSION = 1;

  function fresh() {
    return {
      version: VERSION,
      prefs: { scale: 1, kbVisible: true, kbCase: "both", panelOpen: true,
               speed: "slow", timed: false, reduceMotion: false },
      avatar: { robe: "robe_azul", hat: "hat_punta", tool: "tool_varita" },
      avatarChosen: false,
      ex: {},             // "L2M1:letras:03": { done: true, plays: n, best: ms }
      phases: {},         // "L2M1:letras": true
      missions: {},       // "L2M1": true
      levels: {},         // "L2": true
      flags: {},          // "syl:ma": veces marcada para repaso
      mastery: {},        // "syl:ma": { days: ["2026-12-01"], mastered: false }
      badges: [], rewards: [], tools: [], gallery: [],
      prizes: { velocidad: 0, concentracion: 0, exactitud: 0, constante: 0 },
      collectibles: 0,
      bonus: { played: 0, best: {}, accuracy: {}, streak: 0 },
      seen: {},           // misiones / niveles ya presentados por el búho
    };
  }

  function merge(base, data) {
    // Mantiene campos nuevos si el archivo es de una versión anterior.
    for (const k in data) {
      if (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]) && data[k] && typeof data[k] === "object") {
        merge(base[k], data[k]);
      } else base[k] = data[k];
    }
    return base;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return merge(fresh(), JSON.parse(raw));
    } catch (e) { /* almacenamiento bloqueado o dañado: empezamos de cero */ }
    return fresh();
  }

  App.state = load();
  App.dev = App.dev || /[?&]dev=1/.test(location.search);

  App.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(App.state)); } catch (e) { /* sin almacenamiento */ }
  };

  App.exportProgress = function () {
    const blob = new Blob([JSON.stringify(App.state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const d = new Date().toISOString().slice(0, 10);
    a.href = URL.createObjectURL(blob);
    a.download = "progreso-codigos-secretos-" + d + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  };

  // Devuelve una promesa: true si se cargó bien.
  App.importProgress = function () {
    return new Promise(function (resolve) {
      const input = document.createElement("input");
      input.type = "file"; input.accept = ".json,application/json";
      input.onchange = function () {
        const file = input.files[0];
        if (!file) return resolve(false);
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const data = JSON.parse(reader.result);
            if (!data || typeof data !== "object" || !data.version) return resolve(false);
            App.state = merge(fresh(), data);
            App.save();
            resolve(true);
          } catch (e) { resolve(false); }
        };
        reader.readAsText(file);
      };
      input.click();
    });
  };

  App.today = function () {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };

  const C = function () { return App.content; };

  App.progress = {
    // ---------- desbloqueo ----------
    levelUnlocked: function (levelId) {
      if (App.dev) return true;
      const levels = App.LEVELS;
      const i = levels.findIndex(function (l) { return l.id === levelId; });
      return i === 0 || !!App.state.levels[levels[i - 1].id];
    },
    missionUnlocked: function (missionId) {
      if (App.dev) return true;
      const m = App.MISSIONS[missionId];
      if (!App.progress.levelUnlocked(m.level)) return false;
      const list = C().level(m.level).missions;
      const i = list.indexOf(missionId);
      return i === 0 || !!App.state.missions[list[i - 1]];
    },
    phaseUnlocked: function (missionId, phaseId) {
      if (App.dev) return true;
      if (!App.progress.missionUnlocked(missionId)) return false;
      const phases = App.MISSIONS[missionId].phases;
      const i = phases.findIndex(function (p) { return p.id === phaseId; });
      return i === 0 || !!App.state.phases[missionId + ":" + phases[i - 1].id];
    },
    // La primera vez, los ejercicios van en orden fijo; después, libres.
    exerciseUnlocked: function (missionId, phaseId, ex) {
      if (App.dev) return true;
      if (!App.progress.phaseUnlocked(missionId, phaseId)) return false;
      if (App.state.phases[missionId + ":" + phaseId]) return true;
      const list = C().phase(missionId, phaseId).exercises;
      const i = list.findIndex(function (e) { return e.ex === ex; });
      return i === 0 || App.progress.exDone(missionId, phaseId, list[i - 1].ex);
    },

    exDone: function (missionId, phaseId, ex) {
      const r = App.state.ex[C().exKey(missionId, phaseId, ex)];
      return !!(r && r.done);
    },
    phaseDone: function (missionId, phaseId) { return !!App.state.phases[missionId + ":" + phaseId]; },
    missionDone: function (missionId) { return !!App.state.missions[missionId]; },
    levelDone: function (levelId) { return !!App.state.levels[levelId]; },

    // Siguiente ejercicio pendiente de una fase (o el primero).
    nextExercise: function (missionId, phaseId) {
      const list = C().phase(missionId, phaseId).exercises;
      const pending = list.find(function (e) { return !App.progress.exDone(missionId, phaseId, e.ex); });
      return (pending || list[0]).ex;
    },
    // Primera fase disponible y no completada (o la primera).
    currentPhase: function (missionId) {
      const phases = App.MISSIONS[missionId].phases;
      const p = phases.find(function (ph) { return !App.progress.phaseDone(missionId, ph.id) && App.progress.phaseUnlocked(missionId, ph.id); });
      return (p || phases[0]).id;
    },

    // Marca un ejercicio como completado y devuelve qué se completó de nuevo.
    completeExercise: function (missionId, phaseId, ex) {
      const key = C().exKey(missionId, phaseId, ex);
      const rec = App.state.ex[key] || (App.state.ex[key] = { done: false, plays: 0 });
      rec.done = true; rec.plays++;
      const result = { phase: false, mission: false, level: false };
      const phase = C().phase(missionId, phaseId);
      const pKey = missionId + ":" + phaseId;
      if (!App.state.phases[pKey] && phase.exercises.every(function (e) { return App.progress.exDone(missionId, phaseId, e.ex); })) {
        App.state.phases[pKey] = true; result.phase = true;
      }
      const m = App.MISSIONS[missionId];
      if (!App.state.missions[missionId] && m.phases.every(function (p) { return App.state.phases[missionId + ":" + p.id]; })) {
        App.state.missions[missionId] = true; result.mission = true;
      }
      const lvl = C().level(m.level);
      if (!App.state.levels[lvl.id] && lvl.missions.every(function (mid) { return App.state.missions[mid]; })) {
        App.state.levels[lvl.id] = true; result.level = true;
      }
      App.save();
      return result;
    },

    // ---------- repaso y dominio ----------
    // itemKey: "letter:m", "syl:ma", "word:mapa"
    flag: function (itemKey) {
      App.state.flags[itemKey] = (App.state.flags[itemKey] || 0) + 1;
      App.save();
    },
    flagged: function (kind) {
      const out = [];
      for (const k in App.state.flags) if (k.indexOf(kind + ":") === 0 && App.state.flags[k] > 0) out.push(k.slice(kind.length + 1));
      return out.sort(function (a, b) { return App.state.flags[kind + ":" + b] - App.state.flags[kind + ":" + a]; });
    },
    // Respuesta correcta a la primera: cuenta para "dominado" (2 días distintos).
    // Si se acierta a la primera en otro día, la marca de repaso baja.
    answered: function (itemKey, firstTry) {
      if (!firstTry) return;
      const m = App.state.mastery[itemKey] || (App.state.mastery[itemKey] = { days: [], mastered: false });
      const d = App.today();
      if (m.days.indexOf(d) < 0) {
        m.days.push(d);
        if (App.state.flags[itemKey]) App.state.flags[itemKey]--;
      }
      if (m.days.length >= 2) m.mastered = true;
      App.save();
    },
    masteredCount: function () {
      let n = 0;
      for (const k in App.state.mastery) if (App.state.mastery[k].mastered) n++;
      return n;
    },

    // ---------- barras del mago (solo suben) ----------
    stats: function () {
      let exTotal = 0, exDone = 0, phTotal = 0, phDone = 0;
      App.content.allMissions().forEach(function (m) {
        m.phases.forEach(function (p) {
          phTotal++;
          if (App.state.phases[m.id + ":" + p.id]) phDone++;
          p.exercises.forEach(function (e) {
            exTotal++;
            if (App.progress.exDone(m.id, p.id, e.ex)) exDone++;
          });
        });
      });
      let itemTotal = 0;
      App.content.allMissions().forEach(function (m) {
        itemTotal += (m.letters || []).length + (m.syllables || []).length;
      });
      return {
        energia: exTotal ? exDone / exTotal : 0,
        poder: phTotal ? phDone / phTotal : 0,
        sabiduria: Math.min(1, App.progress.masteredCount() / Math.max(1, itemTotal)),
      };
    },
  };
})();
