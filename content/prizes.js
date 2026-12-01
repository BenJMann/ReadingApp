// content/prizes.js — premios de los juegos extra. Se revisan al terminar cada ronda,
// nunca a mitad del juego. Solo se ganan, nunca se pierden.
window.App = window.App || {};

App.PRIZES = [
  { id: "velocidad", name: "Velocidad", rule: "Superar su propia marca en modo con tiempo." },
  { id: "concentracion", name: "Concentración y enfoque", rule: "Terminar una ronda en velocidad Normal sin atrapar ninguna equivocada." },
  { id: "exactitud", name: "Exactitud", rule: "10 aciertos seguidos en cualquier juego extra." },
  { id: "constante", name: "Aprendiz constante", rule: "Cada 10 juegos extra jugados." },
];
