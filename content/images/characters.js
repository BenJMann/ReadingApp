// content/images/characters.js — búho, partes del mago, imágenes de niveles y premios.
// Dibujos originales, planos y de bloques, con contorno oscuro grueso. Se pueden reemplazar.
window.App = window.App || {};
App.ART = App.ART || {};

(function () {
  const L = 'stroke="#141820" stroke-width="5" stroke-linejoin="round"';

  // ---------- Búho (viewBox 200 x 220) ----------
  App.ART.owl =
    '<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><g ' + L + '>' +
    '<polygon class="wing-l" points="34,92 8,150 34,176" fill="#6e5841"/>' +
    '<polygon class="wing-r" points="166,92 192,150 166,176" fill="#6e5841"/>' +
    '<polygon points="38,46 56,8 82,40" fill="#6e5841"/><polygon points="162,46 144,8 118,40" fill="#6e5841"/>' +
    '<rect x="30" y="30" width="140" height="160" rx="20" fill="#8a6f52"/>' +
    '<rect x="60" y="112" width="80" height="68" rx="10" fill="#c2a77f"/>' +
    '<path d="M74 130l8 8 8-8M110 130l8 8 8-8M92 154l8 8 8-8" fill="none" stroke-width="4"/>' +
    '<rect x="44" y="52" width="52" height="52" rx="14" fill="#ebe7dc"/><rect x="104" y="52" width="52" height="52" rx="14" fill="#ebe7dc"/>' +
    '<rect class="pupil" x="60" y="66" width="20" height="24" rx="6" fill="#141820"/><rect class="pupil" x="120" y="66" width="20" height="24" rx="6" fill="#141820"/>' +
    '<polygon class="beak" points="88,100 112,100 100,120" fill="#d2ad62"/>' +
    '<rect x="64" y="186" width="22" height="14" rx="3" fill="#d2ad62"/><rect x="114" y="186" width="22" height="14" rx="3" fill="#d2ad62"/>' +
    '</g></svg>';

  // ---------- Mago (viewBox 0 -20 160 260) ----------
  // La túnica es un color; sombrero y herramienta son capas.
  App.ART.wizard = {
    skin: "#d6b08a",
    hair: "#4a3a2c",
    base: function (robe) {
      return (
        '<g ' + L + '>' +
        '<rect x="54" y="206" width="22" height="22" fill="#2e3648"/><rect x="84" y="206" width="22" height="22" fill="#2e3648"/>' +
        '<polygon points="50,96 110,96 132,214 28,214" fill="' + robe + '"/>' +
        '<rect x="44" y="142" width="72" height="10" fill="#d2ad62"/>' +
        '<rect x="20" y="100" width="24" height="70" rx="4" fill="' + robe + '"/><rect x="116" y="100" width="24" height="70" rx="4" fill="' + robe + '"/>' +
        '<rect x="22" y="168" width="20" height="18" rx="3" fill="' + App.ART.wizard.skin + '"/><rect x="118" y="168" width="20" height="18" rx="3" fill="' + App.ART.wizard.skin + '"/>' +
        '<rect x="50" y="38" width="60" height="60" rx="8" fill="' + App.ART.wizard.skin + '"/>' +
        '<rect x="47" y="34" width="66" height="16" rx="4" fill="' + App.ART.wizard.hair + '"/>' +
        '<rect x="63" y="60" width="9" height="12" fill="#141820" stroke-width="0"/><rect x="89" y="60" width="9" height="12" fill="#141820" stroke-width="0"/>' +
        '<rect x="70" y="82" width="20" height="5" fill="#141820" stroke-width="0"/>' +
        '</g>'
      );
    },
  };

  // Partes del mago: sombreros y herramientas (las túnicas son colores en content/avatar.js)
  App.ART.hats = {
    hat_none: "",
    hat_punta: '<g ' + L + '><polygon points="42,44 118,44 94,-14" fill="#3f4d6b"/><rect x="32" y="38" width="96" height="12" rx="3" fill="#3f4d6b"/></g>',
    hat_estrellas: '<g ' + L + '><polygon points="42,44 118,44 94,-14" fill="#4b3f6b"/><rect x="32" y="38" width="96" height="12" rx="3" fill="#4b3f6b"/>' +
      '<path d="M76 6l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#e3c27a" stroke-width="2"/><path d="M92 24l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#e3c27a" stroke-width="2"/></g>',
    hat_capucha: '<g ' + L + '><path d="M40 100V46c0-22 18-36 40-36s40 14 40 36v54h-10V52c0-10-10-16-30-16s-30 6-30 16v48z" fill="#5d6e92"/></g>',
    hat_ancho: '<g ' + L + '><rect x="54" y="0" width="52" height="40" rx="4" fill="#6b5a45"/><rect x="18" y="36" width="124" height="12" rx="4" fill="#6b5a45"/><rect x="54" y="26" width="52" height="8" fill="#d2ad62"/></g>',
    hat_corona: '<g ' + L + '><polygon points="46,40 46,14 60,28 72,6 80,24 88,6 100,28 114,14 114,40" fill="#78a872"/></g>',
  };
  App.ART.tools = {
    tool_none: "",
    tool_varita: '<g ' + L + '><path d="M130 178L152 120" stroke-width="9" stroke="#141820"/><path d="M130 178L152 120" stroke-width="4" stroke="#a07c55"/><path d="M152 104l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#e3c27a" stroke-width="3"/></g>',
    tool_baston: '<g ' + L + '><rect x="140" y="60" width="9" height="170" fill="#8a6f52"/><circle cx="144" cy="52" r="14" fill="#7fb0c9"/></g>',
    tool_cristal: '<g ' + L + '><path d="M130 178L150 126" stroke-width="9" stroke="#141820"/><path d="M130 178L150 126" stroke-width="4" stroke="#c9c2b0"/><polygon points="150,100 160,116 150,132 140,116" fill="#9fd0c7" stroke-width="3"/></g>',
    tool_libro: '<g ' + L + '><rect x="2" y="150" width="34" height="42" rx="3" fill="#8a4f5c"/><path d="M8 158h22M8 166h22" stroke-width="3"/></g>',
    tool_farol: '<g ' + L + '><path d="M128 186v14" stroke-width="4"/><rect x="116" y="200" width="26" height="30" rx="3" fill="#e3c27a"/><rect x="112" y="196" width="34" height="6" fill="#6b5a45"/></g>',
  };

  // Accesorios del búho (mismo viewBox que el búho: 200 x 220)
  App.ART.owlAcc = {
    owl_bufanda: '<svg viewBox="0 0 200 220"><g ' + L + '><rect x="34" y="104" width="132" height="16" rx="6" fill="#b9786a"/><rect x="128" y="112" width="18" height="44" rx="4" fill="#b9786a"/></g></svg>',
    owl_gafas: '<svg viewBox="0 0 200 220"><g fill="none" ' + L + '><rect x="44" y="56" width="52" height="44" rx="12"/><rect x="104" y="56" width="52" height="44" rx="12"/><path d="M96 74h8"/></g></svg>',
    owl_corbatin: '<svg viewBox="0 0 200 220"><g ' + L + '><polygon points="72,118 100,130 72,142" fill="#6f5a8e"/><polygon points="128,118 100,130 128,142" fill="#6f5a8e"/><rect x="94" y="124" width="12" height="12" fill="#6f5a8e"/></g></svg>',
    owl_gorro: '<svg viewBox="0 0 200 220"><g ' + L + '><polygon points="64,36 136,36 100,-2" fill="#4f7a5a"/><rect x="58" y="30" width="84" height="12" rx="4" fill="#4f7a5a"/><circle cx="100" cy="-2" r="8" fill="#ebe7dc"/></g></svg>',
  };

  // ---------- Imágenes de niveles (dibujo interior, viewBox 0 0 120 120) ----------
  const lvl = {
    L1: '<rect x="46" y="48" width="28" height="56" rx="3" fill="#ebe7dc"/><path d="M60 14c10 12 12 20 0 30-12-10-10-18 0-30z" fill="#d2ad62"/><rect x="34" y="100" width="52" height="10" rx="3" fill="#6b5a45"/>',
    L2: '<path d="M12 28c16-4 32-2 48 8 16-10 32-12 48-8v68c-16-4-32-2-48 8-16-10-32-12-48-8z" fill="#5d6e92"/><path d="M60 36v68"/><path d="M24 48h24M24 62h24M72 48h24M72 62h24" stroke-width="4"/>',
    L3: '<path d="M96 12C60 20 36 52 30 96l12-6c4-30 20-52 54-78z" fill="#ebe7dc"/><path d="M30 96l-8 14" stroke-width="6"/><path d="M48 62l20 4M58 44l20 4" stroke-width="3"/>',
    L4: '<circle cx="38" cy="60" r="22" fill="#d2ad62"/><circle cx="38" cy="60" r="8" fill="#2e3648"/><rect x="58" y="54" width="50" height="12" fill="#d2ad62"/><rect x="88" y="66" width="10" height="16" fill="#d2ad62"/><rect x="72" y="66" width="10" height="12" fill="#d2ad62"/>',
    L5: '<path d="M60 10l40 14v30c0 28-18 46-40 56-22-10-40-28-40-56V24z" fill="#4f7a5a"/><path d="M60 30v62M36 54h48" stroke-width="6"/>',
    L6: '<path d="M22 104L82 44" stroke-width="12"/><path d="M22 104L82 44" stroke="#a07c55" stroke-width="5"/><path d="M90 10l6 14 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#e3c27a"/>',
    L7: '<circle cx="60" cy="56" r="40" fill="#6fa79d"/><path d="M40 40c8-8 18-10 26-8" stroke="#ebe7dc" stroke-width="6" fill="none"/><rect x="30" y="94" width="60" height="16" rx="4" fill="#6b5a45"/>',
  };
  App.ART.levelInner = lvl;
  App.ART.levels = {};
  for (const k in lvl) {
    App.ART.levels[k] = '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><g ' + L + '>' + lvl[k] + '</g></svg>';
  }

  // Insignia: escudo con la imagen del nivel y su número.
  App.ART.badge = function (levelId, num) {
    return '<svg viewBox="0 0 140 170" xmlns="http://www.w3.org/2000/svg"><g ' + L + '>' +
      '<path d="M70 6l60 18v50c0 44-28 72-60 88C38 146 10 118 10 74V24z" fill="#38415a"/>' +
      '<path d="M70 18l48 14v42c0 36-22 60-48 74-26-14-48-38-48-74V32z" fill="#d2ad62"/></g>' +
      '<svg x="30" y="28" width="80" height="80" viewBox="0 0 120 120"><g ' + L + '>' + (lvl[levelId] || "") + '</g></svg>' +
      '<g ' + L + '><rect x="34" y="112" width="72" height="30" rx="4" fill="#8a4f5c"/></g>' +
      '<text x="70" y="135" text-anchor="middle" font-family="Atkinson, sans-serif" font-weight="700" font-size="24" fill="#ebe7dc">' + num + '</text></svg>';
  };

  // ---------- Premios de juegos extra ----------
  const P = function (inner) { return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><g ' + L + '>' + inner + '</g></svg>'; };
  App.ART.prizes = {
    velocidad: P('<circle cx="60" cy="64" r="44" fill="#d2ad62"/><path d="M66 22L40 70h20l-6 30 28-46H62z" fill="#ebe7dc"/>'),
    concentracion: P('<circle cx="60" cy="60" r="46" fill="#6fa79d"/><path d="M18 60c12-18 26-26 42-26s30 8 42 26c-12 18-26 26-42 26S30 78 18 60z" fill="#ebe7dc"/><circle cx="60" cy="60" r="12" fill="#141820"/>'),
    exactitud: P('<circle cx="60" cy="60" r="46" fill="#b9786a"/><circle cx="60" cy="60" r="30" fill="#ebe7dc"/><circle cx="60" cy="60" r="14" fill="#b9786a"/><path d="M60 60l40-40M88 18l12 2 2 12" />'),
    constante: P('<rect x="18" y="76" width="84" height="20" rx="3" fill="#5d6e92"/><rect x="24" y="54" width="72" height="20" rx="3" fill="#8a4f5c"/><rect x="30" y="32" width="60" height="20" rx="3" fill="#4f7a5a"/><path d="M60 8l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#e3c27a" stroke-width="3"/>'),
  };
})();
