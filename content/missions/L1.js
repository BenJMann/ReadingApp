// content/missions/L1.js — Nivel I: vocales.
// Misiones 1 a 3: ejercicios 01 a 05. Misión 4 (repaso): ejercicios 06 y 07 con las 5 vocales.
//  letters:    letras nuevas de la misión
//  pictures:   dibujo para colorear de cada ejercicio de colorear (content/pictures/*.js)
//  bonusGames: juegos extra de la misión (content/bonusGames.js)
App.MISSIONS.L1M1 = {
  id: "L1M1", level: "L1", title: "Misión 1", letters: ["a", "e"], syllables: [], showPhases: false,
  phases: [App.phase("main", { "01": 1, "02": 2, "03": 2, "04": 3, "05": 5 })],
  bonusGames: ["L1M1_broom", "L1M1_sort", "L1M1_earn"],
};
App.MISSIONS.L1M2 = {
  id: "L1M2", level: "L1", title: "Misión 2", letters: ["i", "o"], syllables: [], showPhases: false,
  phases: [App.phase("main", { "01": 1, "02": 2, "03": 2, "04": 3, "05": 5 })],
  bonusGames: ["L1M2_broom", "L1M2_sort", "L1M2_earn"],
};
App.MISSIONS.L1M3 = {
  id: "L1M3", level: "L1", title: "Misión 3", letters: ["u"], syllables: [], showPhases: false,
  phases: [App.phase("main", { "01": 1, "02": 2, "03": 2, "04": 3, "05": 5 })],
  bonusGames: ["L1M3_broom", "L1M3_sort", "L1M3_earn"],
};
App.MISSIONS.L1M4 = {
  id: "L1M4", level: "L1", title: "Misión 4: repaso", letters: ["a", "e", "i", "o", "u"], syllables: [], showPhases: false,
  review: true,
  phases: [App.phase("main", { "06": 4, "07": 5 })],
  pictures: { "07": "pic_torre" },
  bonusGames: ["L1M4_broom", "L1M4_sort", "L1M4_earn"],
};
