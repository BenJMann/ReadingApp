// content/bonusGames.js — juegos extra (opcionales) de cada misión.
// Se desbloquean cuando la misión se completó al menos una vez. Nunca bloquean el avance.
//  type: "broom" (Escoba voladora) | "sort" (Cubos a su caja) | "earnTool" (Gana un objeto)
//  unit: "letter" | "syl" | "word"
//  targets:     elementos nuevos que hay que atrapar (~70%)
//  review:      repaso (~30%); se añaden también los marcados para repaso
//  distractors: otros elementos que flotan (incluye parecidos como b/d, p/q en llamas altas)
//  boxes / by:  cajas del juego de ordenar. by = "letter" (misma letra), "case" (mayúscula/minúscula),
//               "consonant" (consonante de la sílaba)
//  roundTargets: aciertos por ronda (la ronda termina por número, nunca por errores)
//  difficulty:  llamas (1 a 5), FIJAS por juego.
window.App = window.App || {};

App.BONUS_GAMES = [
  // ---- Nivel I ----
  { id: "L1M1_broom", mission: "L1M1", type: "broom", unit: "letter", targets: ["a", "e", "A", "E"], review: ["i"], distractors: ["o", "u", "m"], roundTargets: 10, difficulty: 2, defaultSpeed: "slow" },
  { id: "L1M1_sort", mission: "L1M1", type: "sort", unit: "letter", boxes: ["a", "e"], by: "letter", items: ["a", "A", "e", "E"], roundTargets: 10, difficulty: 2, defaultSpeed: "slow" },
  { id: "L1M1_earn", mission: "L1M1", type: "earnTool", unit: "letter", difficulty: 1 },

  { id: "L1M2_broom", mission: "L1M2", type: "broom", unit: "letter", targets: ["i", "o", "I", "O"], review: ["a", "e"], distractors: ["u", "s", "l"], roundTargets: 10, difficulty: 2, defaultSpeed: "slow" },
  { id: "L1M2_sort", mission: "L1M2", type: "sort", unit: "letter", boxes: ["i", "o"], by: "letter", items: ["i", "I", "o", "O"], roundTargets: 10, difficulty: 2, defaultSpeed: "slow" },
  { id: "L1M2_earn", mission: "L1M2", type: "earnTool", unit: "letter", difficulty: 1 },

  { id: "L1M3_broom", mission: "L1M3", type: "broom", unit: "letter", targets: ["u", "U"], review: ["o", "a"], distractors: ["e", "i", "n"], roundTargets: 10, difficulty: 2, defaultSpeed: "slow" },
  { id: "L1M3_sort", mission: "L1M3", type: "sort", unit: "letter", boxes: ["u", "o"], by: "letter", items: ["u", "U", "o", "O"], roundTargets: 10, difficulty: 2, defaultSpeed: "slow" },
  { id: "L1M3_earn", mission: "L1M3", type: "earnTool", unit: "letter", difficulty: 1 },

  { id: "L1M4_broom", mission: "L1M4", type: "broom", unit: "letter", targets: ["a", "e", "i", "o", "u"], review: ["A", "E", "I", "O", "U"], distractors: ["m", "p", "s"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L1M4_sort", mission: "L1M4", type: "sort", unit: "letter", boxes: ["A", "a"], by: "case", items: ["a", "A", "e", "E", "i", "I", "o", "O", "u", "U"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L1M4_earn", mission: "L1M4", type: "earnTool", unit: "letter", difficulty: 2 },

  // ---- Nivel II ----
  { id: "L2M1_broom", mission: "L2M1", type: "broom", unit: "syl", targets: ["ma", "me", "mi", "mo", "mu", "pa", "pe", "pi", "po", "pu"], review: ["a", "o"], distractors: ["ma", "me", "mi", "pa", "pe"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L2M1_sort", mission: "L2M1", type: "sort", unit: "syl", boxes: ["m", "p"], by: "consonant", items: ["ma", "me", "mi", "mo", "mu", "pa", "pe", "pi", "po", "pu"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L2M1_earn", mission: "L2M1", type: "earnTool", unit: "word", difficulty: 2 },

  { id: "L2M2_broom", mission: "L2M2", type: "broom", unit: "syl", targets: ["sa", "se", "si", "so", "su", "la", "le", "li", "lo", "lu"], review: ["ma", "pe"], distractors: ["mo", "pu", "sa", "lo"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L2M2_sort", mission: "L2M2", type: "sort", unit: "syl", boxes: ["s", "l"], by: "consonant", items: ["sa", "se", "si", "so", "su", "la", "le", "li", "lo", "lu"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L2M2_earn", mission: "L2M2", type: "earnTool", unit: "word", difficulty: 2 },

  // ---- Nivel III ----
  { id: "L3M1_broom", mission: "L3M1", type: "broom", unit: "syl", targets: ["ta", "te", "ti", "to", "tu", "da", "de", "di", "do", "du"], review: ["la", "si"], distractors: ["pa", "ba", "lo"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L3M1_sort", mission: "L3M1", type: "sort", unit: "syl", boxes: ["t", "d"], by: "consonant", items: ["ta", "te", "ti", "to", "tu", "da", "de", "di", "do", "du"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L3M1_earn", mission: "L3M1", type: "earnTool", unit: "word", difficulty: 2 },

  { id: "L3M2_broom", mission: "L3M2", type: "broom", unit: "syl", targets: ["fa", "fe", "fi", "fo", "fu"], review: ["ta", "de"], distractors: ["sa", "pa", "to"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L3M2_sort", mission: "L3M2", type: "sort", unit: "syl", boxes: ["f", "t"], by: "consonant", items: ["fa", "fe", "fi", "fo", "fu", "ta", "te", "ti", "to", "tu"], roundTargets: 10, difficulty: 3, defaultSpeed: "slow" },
  { id: "L3M2_earn", mission: "L3M2", type: "earnTool", unit: "word", difficulty: 2 },

  { id: "L3M3_broom", mission: "L3M3", type: "broom", unit: "syl", targets: ["na", "ne", "ni", "no", "nu", "ña", "ñe", "ñi", "ño", "ñu"], review: ["fa", "ma"], distractors: ["ma", "mu", "nu"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L3M3_sort", mission: "L3M3", type: "sort", unit: "syl", boxes: ["n", "ñ"], by: "consonant", items: ["na", "ne", "ni", "no", "nu", "ña", "ñe", "ñi", "ño", "ñu"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L3M3_earn", mission: "L3M3", type: "earnTool", unit: "word", difficulty: 2 },

  // ---- Nivel IV ----
  { id: "L4M1_broom", mission: "L4M1", type: "broom", unit: "syl", targets: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"], review: ["na", "ño"], distractors: ["la", "lo", "da"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L4M1_sort", mission: "L4M1", type: "sort", unit: "syl", boxes: ["r", "rr"], by: "consonant", items: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L4M1_earn", mission: "L4M1", type: "earnTool", unit: "word", difficulty: 3 },

  // Parecidos b/d y p como distractores: llamas altas.
  { id: "L4M2_broom", mission: "L4M2", type: "broom", unit: "syl", targets: ["va", "ve", "vi", "vo", "vu", "ba", "be", "bi", "bo", "bu"], review: ["ra", "rre"], distractors: ["da", "de", "pa", "po"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L4M2_sort", mission: "L4M2", type: "sort", unit: "syl", boxes: ["b", "d"], by: "consonant", items: ["ba", "be", "bi", "bo", "bu", "da", "de", "di", "do", "du"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L4M2_earn", mission: "L4M2", type: "earnTool", unit: "word", difficulty: 3 },

  // ---- Nivel V ----
  { id: "L5M1_broom", mission: "L5M1", type: "broom", unit: "syl", targets: ["ga", "gue", "gui", "go", "gu"], review: ["ba", "vo"], distractors: ["ja", "ca", "go"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L5M1_sort", mission: "L5M1", type: "sort", unit: "syl", boxes: ["g", "r"], by: "consonant", items: ["ga", "gue", "gui", "go", "gu", "ra", "re", "ri", "ro", "ru"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L5M1_earn", mission: "L5M1", type: "earnTool", unit: "word", difficulty: 3 },

  { id: "L5M2_broom", mission: "L5M2", type: "broom", unit: "syl", targets: ["ja", "je", "ji", "jo", "ju"], review: ["ga", "gui"], distractors: ["ga", "go", "fa"], roundTargets: 10, difficulty: 4, defaultSpeed: "slow" },
  { id: "L5M2_sort", mission: "L5M2", type: "sort", unit: "syl", boxes: ["j", "g"], by: "consonant", items: ["ja", "je", "ji", "jo", "ju", "ga", "gue", "gui", "go", "gu"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L5M2_earn", mission: "L5M2", type: "earnTool", unit: "word", difficulty: 3 },

  // ---- Nivel VI ----
  { id: "L6M1_broom", mission: "L6M1", type: "broom", unit: "syl", targets: ["ca", "que", "qui", "co", "cu"], review: ["ja", "gue"], distractors: ["ga", "go", "gui"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L6M1_sort", mission: "L6M1", type: "sort", unit: "syl", boxes: ["c", "q"], by: "consonant", items: ["ca", "que", "qui", "co", "cu"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L6M1_earn", mission: "L6M1", type: "earnTool", unit: "word", difficulty: 4 },

  // ---- Nivel VII ----
  { id: "L7M1_broom", mission: "L7M1", type: "broom", unit: "syl", targets: ["lla", "lle", "lli", "llo", "llu"], review: ["co", "qui"], distractors: ["la", "le", "lo"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L7M1_sort", mission: "L7M1", type: "sort", unit: "syl", boxes: ["ll", "l"], by: "consonant", items: ["lla", "lle", "lli", "llo", "llu", "la", "le", "li", "lo", "lu"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L7M1_earn", mission: "L7M1", type: "earnTool", unit: "word", difficulty: 4 },

  { id: "L7M2_broom", mission: "L7M2", type: "broom", unit: "syl", targets: ["cha", "che", "chi", "cho", "chu"], review: ["lla", "llo"], distractors: ["ca", "co", "cu"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L7M2_sort", mission: "L7M2", type: "sort", unit: "syl", boxes: ["ch", "c"], by: "consonant", items: ["cha", "che", "chi", "cho", "chu", "ca", "co", "cu"], roundTargets: 10, difficulty: 5, defaultSpeed: "slow" },
  { id: "L7M2_earn", mission: "L7M2", type: "earnTool", unit: "word", difficulty: 4 },
];
