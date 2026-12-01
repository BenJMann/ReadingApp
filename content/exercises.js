// content/exercises.js
// Qué hace cada ejercicio (01 a 17) y sus ajustes. Las LLAMAS de cada ejercicio
// se ponen en cada misión (content/missions/L*.js) para poder cambiarlas allí.
//  engine: motor que lo dibuja (js/exercises/*.js)
//  unit:   "letter" | "syl" | "word"
window.App = window.App || {};

App.EXERCISES = {
  // ---- Fase letras ----
  "01": { engine: "present", unit: "letter", clicksPerItem: 10, askRounds: 2 },
  "02": { engine: "bank", unit: "letter", ways: 2, cols: 5, rows: 4, targetsPerGrid: [4, 5], timed: true },
  "03": { engine: "keys", unit: "letter", reps: 5, reviewReps: 3 },
  "04": { engine: "auditory", unit: "letter", options: 3, reps: 2 },
  "05": { engine: "pairs", unit: "letter", parts: ["upperLower"] },
  "06": { engine: "memory", unit: "letter", ways: ["upper", "lower", "upperLower"], pairs: 4 },
  "07": { engine: "color", unit: "letter" },

  // ---- Fase sílabas ----
  "08": { engine: "present", unit: "syl", clicksPerItem: 5, askRounds: 1 },
  // syllablesToFind: cuántas sílabas de la misión se buscan (cada una en mayúscula y minúscula).
  "09": { engine: "bank", unit: "syl", ways: 1, cols: 5, rows: 4, targetsPerGrid: [4, 5], timed: true, syllablesToFind: 4 },
  "10": { engine: "keys", unit: "syl", reps: 10, reviewReps: 3 },
  "11": { engine: "auditory", unit: "syl", options: 3, reps: 1 },
  "12": { engine: "pairs", unit: "syl", parts: ["sameLower", "sameUpper", "upperLower"] },
  "13": { engine: "memory", unit: "syl", ways: ["upper", "lower", "upperLower"], pairs: 4 },
  "14": { engine: "color", unit: "syl" },

  // ---- Fase palabras ----
  // wordsPerRun: cuántas palabras se forman (se prefieren palabras con dibujo).
  "15": { engine: "wordBuild", unit: "word", wordsPerRun: 3, distractors: [3, 5] },
  "16": { engine: "auditory", unit: "word", options: 3, reps: 1, minWords: 5 },
  "17": { engine: "pairs", unit: "word", parts: ["sameLower", "sameUpper", "upperLower"] },
};
