// content/avatar.js — opciones para personalizar al mago.
// "start": disponibles desde el principio. Las demás se ganan como recompensas
// (content/rewards.js) y aparecen en el editor cuando ya se ganaron.
window.App = window.App || {};

App.AVATAR = {
  robes: [
    { id: "robe_azul", name: "Túnica azul", color: "#4f6a94", start: true },
    { id: "robe_gris", name: "Túnica gris", color: "#6b7280", start: true },
    { id: "robe_morado", name: "Túnica morada", color: "#6f5a8e", start: true },
    { id: "robe_vino", name: "Túnica vino", color: "#8a4f5c" },
    { id: "robe_bosque", name: "Túnica de bosque", color: "#4f7a5a" },
    { id: "robe_noche", name: "Túnica de noche", color: "#34405e" },
    { id: "robe_ambar", name: "Túnica ámbar", color: "#a07c45" },
  ],
  hats: [
    { id: "hat_punta", name: "Sombrero de punta", start: true },
    { id: "hat_none", name: "Sin sombrero", start: true },
    { id: "hat_estrellas", name: "Sombrero de estrellas" },
    { id: "hat_capucha", name: "Capucha" },
    { id: "hat_ancho", name: "Sombrero ancho" },
    { id: "hat_corona", name: "Corona de hojas" },
  ],
  tools: [
    { id: "tool_varita", name: "Varita", start: true },
    { id: "tool_none", name: "Sin herramienta", start: true },
    { id: "tool_baston", name: "Bastón" },
    { id: "tool_cristal", name: "Varita de cristal" },
    { id: "tool_libro", name: "Libro de hechizos" },
    { id: "tool_farol", name: "Farol mágico" },
  ],
};
