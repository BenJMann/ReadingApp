// content/tools.js — herramientas del inventario. Se gana UNA al completar cada fase
// de misión (en el Nivel I, cada misión). Hay tantas como fases (40).
// Son palabras que él forma en las misiones; el dibujo está en content/images/words.js.
// Se ofrecen 3 de las que faltan, primero las del nivel actual.
window.App = window.App || {};

App.TOOLS = [
  // Nivel I
  { id: "mano", level: "L1" }, { id: "tela", level: "L1" }, { id: "lupa", level: "L1" }, { id: "pila", level: "L1" },
  // Nivel II
  { id: "mapa", level: "L2" }, { id: "puma", level: "L2" }, { id: "pipa", level: "L2" },
  { id: "mesa", level: "L2" }, { id: "sapo", level: "L2" }, { id: "pala", level: "L2" },
  // Nivel III
  { id: "dedo", level: "L3" }, { id: "dado", level: "L3" }, { id: "pato", level: "L3" },
  { id: "foto", level: "L3" }, { id: "sofa", level: "L3" }, { id: "fido", name: "Fido", level: "L3" },
  { id: "niño", level: "L3" }, { id: "luna", level: "L3" }, { id: "piña", level: "L3" },
  // Nivel IV
  { id: "rana", level: "L4" }, { id: "perro", level: "L4" }, { id: "pera", level: "L4" },
  { id: "bota", level: "L4" }, { id: "vela", level: "L4" }, { id: "burro", level: "L4" },
  // Nivel V
  { id: "gato", level: "L5" }, { id: "guitarra", level: "L5" }, { id: "regalo", level: "L5" },
  { id: "jugo", level: "L5" }, { id: "jirafa", level: "L5" }, { id: "juguete", level: "L5" },
  // Nivel VI
  { id: "coco", level: "L6" }, { id: "cama", level: "L6" }, { id: "foca", level: "L6" },
  // Nivel VII
  { id: "llave", level: "L7" }, { id: "gallo", level: "L7" }, { id: "silla", level: "L7" },
  { id: "coche", level: "L7" }, { id: "leche", level: "L7" }, { id: "techo", level: "L7" },
];
