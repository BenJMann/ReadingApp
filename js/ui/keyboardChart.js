// js/ui/keyboardChart.js — teclado en pantalla (solo letras del alfabeto español,
// en el orden QWERTY con Ñ). Vocales de otro color. Se puede ocultar y mostrar
// muy fácil, y elegir MAYÚSCULAS / minúsculas / ambas. Se recuerda la elección.
window.App = window.App || {};

App.kb = (function () {
  const ROWS = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ñ"],
    ["z", "x", "c", "v", "b", "n", "m"],
  ];
  let wrap = null, keysBox = null, toggleBtn = null, caseBtn = null;
  let forcedHidden = null;   // algunos ejercicios lo ocultan por defecto

  function visible() { return forcedHidden === null ? App.state.prefs.kbVisible : !forcedHidden; }

  function label(k) {
    const c = App.state.prefs.kbCase;
    if (c === "upper") return App.escape(App.upper(k));
    if (c === "lower") return App.itemHTML(k);
    return App.escape(App.upper(k)) + " " + App.itemHTML(k);
  }

  function renderKeys() {
    App.clear(keysBox);
    ROWS.forEach(function (r) {
      const row = App.el("div", { class: "kb-row" });
      r.forEach(function (k) {
        const key = App.el("div", { class: "kb-key" + (App.content.isVowel(k) ? " vowel" : ""), "data-k": k });
        key.innerHTML = label(k);
        row.appendChild(key);
      });
      keysBox.appendChild(row);
    });
  }

  function apply() {
    const v = visible();
    keysBox.hidden = !v;
    caseBtn.hidden = !v;
    App.clear(toggleBtn);
    toggleBtn.appendChild(App.icon(v ? "keyboardHide" : "keyboard"));
    toggleBtn.appendChild(App.el("span", { class: "nav-label", text: App.t(v ? "kbHide" : "kbShow") }));
    toggleBtn.classList.toggle("primary", !v);
    caseBtn.lastChild.textContent = App.t({ upper: "kbCaseUpper", lower: "kbCaseLower", both: "kbCaseBoth" }[App.state.prefs.kbCase]);
  }

  return {
    mount: function (container, opts) {
      opts = opts || {};
      forcedHidden = opts.hidden ? true : null;
      keysBox = App.el("div", { class: "kb-keys" });
      toggleBtn = App.el("button", { class: "btn kb-toggle" });
      caseBtn = App.el("button", { class: "btn kb-case" }, [App.icon("case"), App.el("span", { class: "nav-label" })]);
      toggleBtn.addEventListener("click", function () {
        const v = !visible();
        forcedHidden = null;
        App.state.prefs.kbVisible = v; App.save();
        apply();
      });
      caseBtn.addEventListener("click", function () {
        const order = ["both", "upper", "lower"];
        App.state.prefs.kbCase = order[(order.indexOf(App.state.prefs.kbCase) + 1) % 3];
        App.save(); renderKeys(); apply();
      });
      wrap = App.el("div", { class: "kb" }, [keysBox, App.el("div", { class: "kb-controls" }, [toggleBtn, caseBtn])]);
      container.appendChild(wrap);
      renderKeys(); apply();
      return wrap;
    },
    // Ocultar por defecto (colorear, juegos extra). El botón sigue visible.
    setForcedHidden: function (h) { forcedHidden = h ? true : null; if (wrap) apply(); },
    // Ilumina teclas (pista tras un error). chars: "ll" -> ["l","l"]
    light: function (chars, ms) {
      if (!keysBox) return;
      if (!visible()) { forcedHidden = null; apply(); }
      String(chars).split("").forEach(function (c) {
        const k = keysBox.querySelector('[data-k="' + App.lower(c) + '"]');
        if (k) { k.classList.add("lit"); setTimeout(function () { k.classList.remove("lit"); }, ms || 1800); }
      });
    },
    // Destello breve en la tecla presionada.
    press: function (c) {
      if (!keysBox) return;
      const k = keysBox.querySelector('[data-k="' + App.lower(c) + '"]');
      if (k) { k.classList.add("pressed"); setTimeout(function () { k.classList.remove("pressed"); }, 250); }
    },
  };
})();
