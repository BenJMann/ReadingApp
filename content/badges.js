// content/badges.js — insignias: una por nivel, se gana al completar el nivel.
// El nombre corresponde al nivel. La imagen es el escudo con el dibujo del nivel.
//  celebrate: frase corta que se dice y se muestra al ganarla.
window.App = window.App || {};

App.BADGES = [
  { id: "badge_L1", level: "L1", name: "Novato", celebrate: "Dominas los primeros símbolos." },
  { id: "badge_L2", level: "L2", name: "Aprendiz principiante", celebrate: "Dominas los símbolos comunes." },
  { id: "badge_L3", level: "L3", name: "Aprendiz intermedio", celebrate: "Dominas los símbolos adicionales." },
  { id: "badge_L4", level: "L4", name: "Aprendiz avanzado", celebrate: "Dominas los símbolos confusos." },
  { id: "badge_L5", level: "L5", name: "Prefecto", celebrate: "Ya detectas las trampas." },
  { id: "badge_L6", level: "L6", name: "Auror en entrenamiento", celebrate: "Dominas los símbolos oscuros." },
  { id: "badge_L7", level: "L7", name: "Auror", celebrate: "Manejas los símbolos de alto riesgo." },
];
