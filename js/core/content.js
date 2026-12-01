// js/core/content.js — acceso cómodo a los archivos de contenido (content/*.js).
window.App = window.App || {};

App.content = {
  levels: function (includeHidden) {
    return App.LEVELS.filter(function (l) { return includeHidden || !l.hidden; });
  },
  level: function (id) { return App.LEVELS.find(function (l) { return l.id === id; }); },
  mission: function (id) { return App.MISSIONS[id]; },
  missionsOf: function (levelId) {
    return App.content.level(levelId).missions.map(function (m) { return App.MISSIONS[m]; });
  },
  phase: function (missionId, phaseId) {
    return App.MISSIONS[missionId].phases.find(function (p) { return p.id === phaseId; });
  },
  exKey: function (missionId, phaseId, ex) { return missionId + ":" + phaseId + ":" + ex; },

  // Todas las misiones en orden de juego.
  allMissions: function () {
    const out = [];
    App.LEVELS.forEach(function (l) { l.missions.forEach(function (m) { out.push(App.MISSIONS[m]); }); });
    return out;
  },
  // Misiones anteriores a esta (para repaso).
  missionsBefore: function (missionId) {
    const all = App.content.allMissions();
    const i = all.findIndex(function (m) { return m.id === missionId; });
    return all.slice(0, i);
  },
  // Letras aprendidas hasta esta misión (incluida si inclusive=true).
  lettersUpTo: function (missionId, inclusive) {
    const list = App.content.missionsBefore(missionId);
    if (inclusive) list.push(App.MISSIONS[missionId]);
    const set = [];
    list.forEach(function (m) { (m.letters || []).forEach(function (l) { if (set.indexOf(l) < 0) set.push(l); }); });
    return set;
  },
  syllablesUpTo: function (missionId, inclusive) {
    const list = App.content.missionsBefore(missionId);
    if (inclusive) list.push(App.MISSIONS[missionId]);
    const set = [];
    list.forEach(function (m) { (m.syllables || []).forEach(function (s) { if (set.indexOf(s) < 0) set.push(s); }); });
    return set;
  },
  levelOfMission: function (missionId) { return App.content.level(App.MISSIONS[missionId].level); },
  letter: function (l) { return App.LETTERS[App.lower(l)]; },
  isVowel: function (l) { return "aeiouáéíóú".indexOf(App.lower(l)) >= 0; },
};
