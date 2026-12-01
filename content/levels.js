// content/levels.js
// Niveles del juego, en orden. Los niveles VIII a X están ocultos (trabajo futuro).
//  name:    nombre completo que se muestra
//  badge:   id de la insignia que se gana al completar el nivel (content/badges.js)
//  missions: ids de misiones, en orden (content/missions/L*.js)
window.App = window.App || {};
App.MISSIONS = App.MISSIONS || {};

App.LEVELS = [
  { id: "L1", num: "I", name: "Novato: pre entrenamiento (primeros símbolos)", badge: "badge_L1",
    missions: ["L1M1", "L1M2", "L1M3", "L1M4"] },
  { id: "L2", num: "II", name: "Aprendiz: entrenamiento principiante (símbolos comunes)", badge: "badge_L2",
    missions: ["L2M1", "L2M2"] },
  { id: "L3", num: "III", name: "Aprendiz: entrenamiento intermedio (símbolos adicionales)", badge: "badge_L3",
    missions: ["L3M1", "L3M2", "L3M3"] },
  { id: "L4", num: "IV", name: "Aprendiz: entrenamiento avanzado (símbolos confusos)", badge: "badge_L4",
    missions: ["L4M1", "L4M2"] },
  { id: "L5", num: "V", name: "Prefecto: entrenamiento en identificación de trampas", badge: "badge_L5",
    missions: ["L5M1", "L5M2"] },
  { id: "L6", num: "VI", name: "Auror en entrenamiento (símbolos oscuros)", badge: "badge_L6",
    missions: ["L6M1"] },
  { id: "L7", num: "VII", name: "Auror: manejo de símbolos de alto riesgo", badge: "badge_L7",
    missions: ["L7M1", "L7M2"] },
  // Trabajo futuro: ocultos en la pantalla de inicio.
  { id: "L8", num: "VIII", name: "Animago en entrenamiento básico", hidden: true, missions: [] },
  { id: "L9", num: "IX", name: "Animago en entrenamiento avanzado", hidden: true, missions: [] },
  { id: "L10", num: "X", name: "Maestro de encantamientos", hidden: true, missions: [] },
];

// Ayuda para escribir fases: App.phase("letras", {"01": 1, "02": 2, ...})
// El número es la cantidad de llamas (1 a 5) de cada ejercicio, en orden.
App.phase = function (id, flames) {
  return { id: id, exercises: Object.keys(flames).sort().map(function (ex) { return { ex: ex, flames: flames[ex] }; }) };
};

// Fases estándar de los niveles II a VII (cámbialas en cada misión si hace falta).
App.STANDARD_PHASES = function () {
  return [
    App.phase("letras", { "01": 1, "02": 2, "03": 2, "04": 3, "05": 3, "06": 4, "07": 5 }),
    App.phase("silabas", { "08": 1, "09": 2, "10": 3, "11": 3, "12": 3, "13": 4, "14": 5 }),
    App.phase("palabras", { "15": 2, "16": 3, "17": 5 }),
  ];
};

// Sílabas consonante + vocal: App.cv("m") -> ["ma","me","mi","mo","mu"]
App.cv = function (c) { return ["a", "e", "i", "o", "u"].map(function (v) { return c + v; }); };
