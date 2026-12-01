// js/exercises/common.js — ayudas compartidas por los motores de ejercicios.
window.App = window.App || {};
App.engines = App.engines || {};
App.ex = App.ex || {};

// Mayúscula de un elemento según su tipo: "ll" -> "Ll", "ch" -> "Ch", "ma" -> "MA".
App.ex.upper = function (item, unit) {
  if (unit === "letter" && (item === "ll" || item === "ch")) return item[0].toUpperCase() + item[1];
  return App.upper(item);
};
// Variante al azar (mayúscula o minúscula).
App.ex.randomCase = function (item, unit) { return Math.random() < 0.5 ? App.ex.upper(item, unit) : item; };

// Unidades de una palabra para bancos de letras: "llave" -> ["ll","a","v","e"].
App.ex.units = function (word) {
  const w = App.lower(word), out = [];
  for (let i = 0; i < w.length; i++) {
    const two = w.substr(i, 2);
    if (two === "ll" || two === "ch" || two === "rr") { out.push(two); i++; }
    else out.push(w[i]);
  }
  return out;
};
// Caracteres que se escriben en el teclado (sin tildes, pero con ñ).
App.ex.normKey = function (k) {
  const l = App.lower(k);
  return l === "ñ" ? "ñ" : l.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};
App.ex.typeChars = function (text) { return App.lower(text).split("").map(App.ex.normKey); };

// Flecha/cursor que invita a hacer clic en un elemento.
App.ex.pointer = function (container) {
  const p = App.icon("pointer", "pointer");
  container.appendChild(p);
  let hopTimer = null;
  const api = {
    el: p,
    at: function (el) {
      if (!el || !el.isConnected) { p.hidden = true; return; }
      p.hidden = false;
      const c = container.getBoundingClientRect(), r = el.getBoundingClientRect();
      p.style.left = (r.left - c.left + r.width / 2 - 24) + "px";
      p.style.top = (r.top - c.top - 56) + "px";
    },
    // Va saltando de un elemento a otro (para invitar a elegir).
    hop: function (els) {
      api.stop();
      let i = 0;
      api.at(els[0]);
      hopTimer = setInterval(function () { i = (i + 1) % els.length; api.at(els[i]); }, 900);
    },
    stop: function () { clearInterval(hopTimer); hopTimer = null; },
    hide: function () { api.stop(); p.hidden = true; },
  };
  return api;
};

// Puntos de progreso (forma llena / vacía) para contar sin tener que contar.
App.ex.dots = function (n) {
  const row = App.el("div", { class: "dots" });
  for (let i = 0; i < n; i++) row.appendChild(App.icon("blockEmpty", "dot"));
  return {
    el: row,
    fill: function (k) {
      row.querySelectorAll(".dot").forEach(function (d, i) {
        const full = i < k;
        if (d.dataset.full === String(full)) return;
        d.dataset.full = String(full);
        d.innerHTML = App.ICONS[full ? "blockFull" : "blockEmpty"];
      });
    },
  };
};

// Elementos de la misión según la unidad.
App.ex.missionItems = function (ctx) {
  return ctx.unit === "letter" ? ctx.m.letters.slice() : ctx.unit === "syl" ? ctx.m.syllables.slice() : [];
};

// Tarjeta con mayúscula y minúscula juntas: "M m"
App.ex.pairCard = function (item, unit) {
  const t = App.el("button", { class: "tile tile-pair" + (unit === "letter" && App.content.isVowel(item) ? " vowel" : "") });
  t.innerHTML = '<span class="up">' + App.escape(App.ex.upper(item, unit)) + '</span><span class="low">' + App.itemHTML(item) + "</span>";
  return t;
};
