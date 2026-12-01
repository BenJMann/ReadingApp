// content/rewards.js — recompensas (para el mago o el búho). Se gana UNA al completar
// cada misión: hay tantas como misiones (16). Se ofrecen 3 de las que faltan.
//  kind: "robe" | "hat" | "tool" (mago) | "owl" (accesorio del búho)
//  part: id de la parte en content/avatar.js o en content/images/characters.js
window.App = window.App || {};

App.REWARDS = [
  { id: "robe_vino", kind: "robe", name: "Túnica vino" },
  { id: "robe_bosque", kind: "robe", name: "Túnica de bosque" },
  { id: "robe_noche", kind: "robe", name: "Túnica de noche" },
  { id: "robe_ambar", kind: "robe", name: "Túnica ámbar" },
  { id: "hat_estrellas", kind: "hat", name: "Sombrero de estrellas" },
  { id: "hat_capucha", kind: "hat", name: "Capucha" },
  { id: "hat_ancho", kind: "hat", name: "Sombrero ancho" },
  { id: "hat_corona", kind: "hat", name: "Corona de hojas" },
  { id: "tool_baston", kind: "tool", name: "Bastón" },
  { id: "tool_cristal", kind: "tool", name: "Varita de cristal" },
  { id: "tool_libro", kind: "tool", name: "Libro de hechizos" },
  { id: "tool_farol", kind: "tool", name: "Farol mágico" },
  { id: "owl_bufanda", kind: "owl", name: "Bufanda para el búho" },
  { id: "owl_gafas", kind: "owl", name: "Gafas para el búho" },
  { id: "owl_corbatin", kind: "owl", name: "Corbatín para el búho" },
  { id: "owl_gorro", kind: "owl", name: "Gorro para el búho" },
];
