// js/core/app.js — cambia de pantalla, maneja el teclado y la sugerencia de descanso.
window.App = window.App || {};
App.screens = App.screens || {};

(function () {
  let current = null;
  App.runId = 0;           // cambia en cada pantalla: los ejercicios viejos se detienen

  App.go = function (name, params) {
    if (current && current.leave) current.leave();
    App.audio.stop();
    App.runId++;
    App.keyHandler = null;
    App.keyOverride = null;
    App.ui.currentInstruction = null;
    document.querySelectorAll(".overlay").forEach(function (o) { o.remove(); });
    const root = App.clear(document.getElementById("screen"));
    root.className = "screen-" + name;
    current = App.screens[name];
    App.currentScreen = name;
    current.show(root, params || {});
  };

  // Teclado: primero diálogos, luego el ejercicio; la barra de espacio repite la instrucción.
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (App.keyOverride && App.keyOverride(e)) { e.preventDefault(); return; }
    if (App.keyHandler && App.keyHandler(e)) { e.preventDefault(); return; }
    if (e.key === " " || e.code === "Space") {
      e.preventDefault();
      if (App.ui.currentInstruction) App.ui.currentInstruction.replay();
    }
  });
  // Evita que la barra de espacio "pulse" el botón enfocado.
  document.addEventListener("keyup", function (e) { if (e.key === " ") e.preventDefault(); });

  // Pausa automática de juegos al cambiar de pestaña.
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && App.onHide) App.onHide();
  });

  // Sugerencia suave de descanso: una vez, tras ~10 minutos. Nunca bloquea nada.
  App.restNudge = function () {
    const started = Date.now();
    let done = false;
    setInterval(function () {
      if (done || Date.now() - started < 10 * 60 * 1000) return;
      if (App.currentScreen !== "mission" || document.querySelector(".overlay")) return;
      done = true;
      App.ui.dialog({ say: App.t("restSuggest"), image: App.ART.owl, buttons: [
        { label: App.t("restNo"), icon: "next", value: "no", primary: true },
        { label: App.t("restYes"), icon: "exit", value: "yes" },
      ] }).then(function (v) { if (v === "yes") App.go("goodbye"); });
    }, 30 * 1000);
  };

  // Arranque
  window.addEventListener("DOMContentLoaded", function () {
    App.ui.applyScale();
    // Solo para pruebas: ?dev=1&go=mission&m=L2M1&p=letras&ex=02 abre esa pantalla directamente.
    const q = new URLSearchParams(location.search);
    if (App.dev && q.get("go")) {
      return App.go(q.get("go"), { missionId: q.get("m"), phaseId: q.get("p"), ex: q.get("ex"), levelId: q.get("l"), game: q.get("g") });
    }
    App.go("start");
  });
})();

// ---------- El mago (figura compuesta por capas) ----------
App.avatar = {
  robeColor: function (id) {
    const r = App.AVATAR.robes.find(function (x) { return x.id === id; });
    return (r || App.AVATAR.robes[0]).color;
  },
  svg: function (av) {
    av = av || App.state.avatar;
    return '<svg viewBox="0 -20 160 260" xmlns="http://www.w3.org/2000/svg">' +
      App.ART.wizard.base(App.avatar.robeColor(av.robe)) +
      (App.ART.hats[av.hat] || "") + (App.ART.tools[av.tool] || "") + "</svg>";
  },
  figure: function (size) { return App.svg(App.avatar.svg(), "wizard " + (size || "")); },
  // Opciones disponibles: las de inicio + las ganadas como recompensa.
  available: function (kind) {
    const list = { robe: App.AVATAR.robes, hat: App.AVATAR.hats, tool: App.AVATAR.tools }[kind];
    return list.filter(function (o) { return o.start || App.state.rewards.indexOf(o.id) >= 0; });
  },
};
