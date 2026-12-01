// js/ui/widgets.js — piezas pequeñas de interfaz: instrucción con altavoz,
// llamas de dificultad, bloques de progreso, diálogos, celebración y avisos.
window.App = window.App || {};
App.ui = App.ui || {};

// ---------- Instrucción: texto + altavoz + resaltado palabra por palabra ----------
// La barra de espacio repite la última instrucción.
App.ui.instruction = function () {
  const textEl = App.el("div", { class: "instr-text" });
  const speaker = App.el("button", { class: "btn icon-only speaker", "aria-label": App.t("listen") }, [App.icon("speaker")]);
  const root = App.el("div", { class: "instruction" }, [speaker, textEl]);
  let current = "", after = null;

  function render(text) {
    App.clear(textEl);
    text.split(/\s+/).forEach(function (w) { textEl.appendChild(App.el("span", { class: "w", text: w + " " })); });
  }
  function play() {
    const spans = textEl.querySelectorAll(".w");
    if (App.owl) App.owl.talk(true);
    return App.audio.say(current, function (i) {
      spans.forEach(function (s, j) { s.classList.toggle("on", j === i); });
    }).then(function (r) {
      spans.forEach(function (s) { s.classList.remove("on"); });
      if (App.owl) App.owl.talk(false);
      // Si otro sonido interrumpió la instrucción, no se reproduce lo que venía después.
      if (after && r !== "stopped") return after();
    });
  }
  speaker.addEventListener("click", function () { play(); });

  const api = {
    el: root,
    // set(texto, {silent, after}) — se reproduce automáticamente UNA vez.
    set: function (text, opts) {
      opts = opts || {};
      current = text; after = opts.after || null;
      render(text);
      App.ui.currentInstruction = api;
      return opts.silent ? Promise.resolve() : play();
    },
    replay: play,
    text: function () { return current; },
  };
  return api;
};

// ---------- Fila de 5 llamas ----------
App.ui.flames = function (n) {
  const row = App.el("button", { class: "flames", "aria-label": App.t("flames." + n) });
  for (let i = 1; i <= 5; i++) {
    const f = App.icon(i <= n ? "flameFull" : "flameEmpty", "flame" + (i <= n ? " lit" : ""));
    if (i <= n) f.style.color = "var(--flame-" + n + ")";
    row.appendChild(f);
  }
  row.addEventListener("click", function () { App.audio.say(App.t("flames." + n)); });
  return row;
};

// ---------- Bloques de progreso de una fase ----------
// Llenos = completados; vacíos = pendientes (se distinguen por FORMA, no solo color).
App.ui.blocks = function (missionId, phaseId, onPick) {
  const row = App.el("div", { class: "blocks" });
  App.content.phase(missionId, phaseId).exercises.forEach(function (e) {
    const done = App.progress.exDone(missionId, phaseId, e.ex);
    const free = onPick && App.progress.exerciseUnlocked(missionId, phaseId, e.ex);
    const b = App.el(free ? "button" : "span", { class: "block" + (done ? " done" : "") + (free ? " pick" : "") },
      [App.icon(done ? "blockFull" : "blockEmpty")]);
    if (free) b.addEventListener("click", function (ev) { ev.stopPropagation(); onPick(e.ex); });
    row.appendChild(b);
  });
  return row;
};

// ---------- Diálogo ----------
// App.ui.dialog({ title, say, image (svg), body (nodo), buttons:[{label, icon, value, primary}], closeX })
// Devuelve una promesa con el value del botón elegido.
App.ui.dialog = function (opts) {
  return new Promise(function (resolve) {
    const instr = opts.say ? App.ui.instruction() : null;
    const box = App.el("div", { class: "dialog" + (opts.wide ? " wide" : "") });
    const overlay = App.el("div", { class: "overlay" }, [box]);
    function finish(v) {
      overlay.remove();
      App.ui.currentInstruction = prevInstr;
      App.keyOverride = prevKey;
      resolve(v);
    }
    const prevInstr = App.ui.currentInstruction;
    const prevKey = App.keyOverride;
    if (opts.closeX) box.appendChild(App.el("button", { class: "btn icon-only close-x", "aria-label": App.t("close"), onclick: function () { finish(null); } }, [App.icon("close")]));
    if (opts.image) box.appendChild(App.svg(opts.image, "dialog-image"));
    if (opts.title) box.appendChild(App.el("h2", { text: opts.title }));
    if (instr) box.appendChild(instr.el);
    if (opts.body) box.appendChild(opts.body);
    if (opts.buttons) {
      const row = App.el("div", { class: "row dialog-buttons" });
      opts.buttons.forEach(function (b) {
        row.appendChild(App.el("button", { class: "btn" + (b.primary ? " primary" : ""), onclick: function () { finish(b.value); } },
          [b.icon ? App.icon(b.icon) : null, b.label]));
      });
      box.appendChild(row);
    }
    document.body.appendChild(overlay);
    App.keyOverride = function (e) {
      if (e.key === " ") { if (instr) instr.replay(); return true; }
      if (e.key === "Escape" && opts.closeX) { finish(null); return true; }
      return false;
    };
    if (instr) instr.set(opts.say);
    if (opts.onOpen) opts.onOpen(box, finish);
    const first = box.querySelector(".dialog-buttons .btn.primary") || box.querySelector(".dialog-buttons .btn");
    if (first) first.focus();
  });
};

// ---------- Celebración corta ----------
App.ui.celebrate = function (text, opts) {
  opts = opts || {};
  return new Promise(function (resolve) {
    const sparkles = App.el("div", { class: "sparkles" });
    for (let i = 0; i < 14; i++) {
      const s = App.icon("star", "spark");
      s.style.setProperty("--dx", (Math.cos(i / 14 * Math.PI * 2) * (180 + (i % 3) * 50)) + "px");
      s.style.setProperty("--dy", (Math.sin(i / 14 * Math.PI * 2) * (140 + (i % 2) * 60)) + "px");
      sparkles.appendChild(s);
    }
    const box = App.el("div", { class: "celebrate" }, [
      sparkles,
      opts.image ? App.svg(opts.image, "celebrate-image") : null,
      App.el("div", { class: "celebrate-text", text: text }),
    ]);
    const overlay = App.el("div", { class: "overlay soft" }, [box]);
    document.body.appendChild(overlay);
    App.audio.sfx("sparkle");
    if (App.owl) App.owl.happy();
    App.audio.say(text).then(function () { return App.wait(opts.hold || 500); }).then(function () {
      overlay.remove(); resolve();
    });
  });
};

// ---------- Aviso pequeño (centrado, nunca en esquinas) ----------
App.ui.toast = function (text, ms) {
  const t = App.el("div", { class: "toast", text: text });
  document.body.appendChild(t);
  setTimeout(function () { t.classList.add("out"); }, ms || 1800);
  setTimeout(function () { t.remove(); }, (ms || 1800) + 400);
};

App.audio.onPending = function () { App.ui.toast(App.t("soundPending")); };

// ---------- Botón de navegación con icono + texto ----------
App.ui.navButton = function (icon, label, onclick, cls) {
  return App.el("button", { class: "btn nav-btn " + (cls || ""), onclick: onclick, "aria-label": label },
    [App.icon(icon), App.el("span", { class: "nav-label", text: label })]);
};

// ---------- Tarjeta de elemento (letra/sílaba/palabra) ----------
App.ui.tile = function (text, opts) {
  opts = opts || {};
  const t = App.el(opts.tag || "button", { class: "tile " + (opts.cls || "") });
  t.innerHTML = App.itemHTML(text, opts.plain);
  if (opts.vowelColor && text.length === 1 && App.content.isVowel(text)) t.classList.add("vowel");
  return t;
};

// Pequeño rebote visual + sonido
App.ui.bounce = function (node) {
  App.audio.sfx("bounce");
  node.classList.remove("bouncing"); void node.offsetWidth; node.classList.add("bouncing");
};
App.ui.good = function (node) {
  App.audio.sfx("bell");
  if (node) { node.classList.remove("glow"); void node.offsetWidth; node.classList.add("glow"); }
};
