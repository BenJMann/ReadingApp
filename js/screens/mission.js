// js/screens/mission.js — pantalla de niveles/misiones/ejercicios.
// Distribución fija: búho e instrucción arriba al centro, ejercicio al centro,
// teclado abajo, panel lateral plegable (pergamino, barras del mago, navegación).
window.App = window.App || {};
App.screens = App.screens || {};
App.engines = App.engines || {};

(function () {
  const UNIT_KIND = { letter: "letter", syl: "syl", word: "word" };

  App.screens.mission = {
    show: function (root, p) {
      const m = App.MISSIONS[p.missionId];
      const phaseId = p.phaseId || App.progress.currentPhase(m.id);
      const phase = App.content.phase(m.id, phaseId);
      let ex = p.ex || App.progress.nextExercise(m.id, phaseId);
      if (!App.progress.exerciseUnlocked(m.id, phaseId, ex)) ex = App.progress.nextExercise(m.id, phaseId);
      const exInfo = phase.exercises.find(function (e) { return e.ex === ex; });
      const def = App.EXERCISES[ex];

      const side = App.ui.sidePanel({ levelId: m.level, missionId: m.id, phaseId: phaseId });
      const instr = App.ui.instruction();
      const flames = App.ui.flames(exInfo.flames);
      const stage = App.el("div", { class: "stage" });
      const kbBox = App.el("div", { class: "kb-box" });
      const main = App.el("div", { class: "mission-main" }, [
        App.el("div", { class: "top-bar" }, [App.owl.create(), instr.el, flames]),
        stage, kbBox,
      ]);
      root.appendChild(App.el("div", { class: "mission-layout" }, [side.panel, side.opener, main]));
      App.kb.mount(kbBox, { hidden: def.engine === "color" });

      const myRun = App.runId;
      const ctx = {
        m: m, phaseId: phaseId, ex: ex, def: def, flames: exInfo.flames,
        unit: def.unit, kind: UNIT_KIND[def.unit],
        maxMistakes: exInfo.flames >= 4 ? 3 : 2,
        stage: stage, instr: instr, panel: side,
        alive: function () { return App.runId === myRun; },
        say: function (text, opts) { return ctx.alive() ? instr.set(text, opts) : Promise.resolve(); },
        sayKey: function (key, opts) { return ctx.say(App.t("ex." + key), opts); },
        sound: function (item, kind) { return App.audio.item(kind || ctx.kind, item); },
        itemKey: function (item, kind) { return (kind || ctx.kind) + ":" + App.lower(item); },
        right: function (node, item, firstTry, kind) {
          App.ui.good(node);
          if (item != null) App.progress.answered(ctx.itemKey(item, kind), firstTry);
        },
        wrong: function (node) { App.ui.bounce(node); },
        flag: function (item, kind) { App.progress.flag(ctx.itemKey(item, kind)); },
        // Contador de errores de una pregunta. miss() devuelve true cuando hay que mostrar la respuesta.
        question: function () {
          let n = 0;
          return { miss: function () { n++; return n >= ctx.maxMistakes; }, first: function () { return n === 0; }, count: function () { return n; } };
        },
        setHint: function (fn) { App.owl.setClick(fn); },
        onKey: function (fn) { App.keyHandler = fn; },
        kbHidden: function (h) { App.kb.setForcedHidden(h); },
        // Termina el ejercicio: celebra, guarda y sigue con el flujo.
        finish: function (praise, afterFn) {
          if (!ctx.alive()) return;
          App.keyHandler = null;
          App.ui.celebrate(praise || App.t("praise.exerciseDone")).then(function () {
            if (!ctx.alive()) return;
            const result = App.progress.completeExercise(m.id, phaseId, ex);
            side.refresh();
            return Promise.resolve(afterFn ? afterFn() : null).then(function () {
              if (ctx.alive()) return afterExercise(m, phaseId, ex, result, p);
            });
          });
        },
      };
      App.owl.setClick(null);
      if (App.dev) App.devCtx = ctx;   // solo para pruebas (?dev=1)
      App.engines[def.engine](ctx);
    },
  };

  // ---------- Qué pasa al terminar un ejercicio ----------
  function afterExercise(m, phaseId, ex, result, p) {
    let chain = Promise.resolve();
    if (result.phase) chain = chain.then(function () { return App.ui.celebrate(App.t("phaseDone")); }).then(function () { return pickTool(m.level); });
    if (result.mission) chain = chain.then(function () { return App.ui.celebrate(App.t("missionDone")); }).then(pickReward);
    if (result.level) return chain.then(function () { return levelBadge(m.level); }).then(function () { return afterLevel(m); });
    return chain.then(function () {
      const list = App.content.phase(m.id, phaseId).exercises;
      const i = list.findIndex(function (e) { return e.ex === ex; });
      const phaseDone = App.progress.phaseDone(m.id, phaseId);
      if (result.phase || (phaseDone && (p.single || i === list.length - 1))) return endSession(m, phaseId, result.mission);
      // Primera vez: siguiente pendiente. Repaso: el siguiente en orden.
      const next = phaseDone ? list[i + 1].ex : App.progress.nextExercise(m.id, phaseId);
      App.go("mission", { missionId: m.id, phaseId: phaseId, ex: next });
    });
  }

  // Ofrece 3 opciones de lo que falta por ganar (primero las del nivel actual).
  function offer(list, earned, levelId) {
    const pending = list.filter(function (x) { return earned.indexOf(x.id) < 0; });
    const mine = pending.filter(function (x) { return x.level === levelId; });
    return mine.concat(pending.filter(function (x) { return mine.indexOf(x) < 0; })).slice(0, 3);
  }

  function pickTool(levelId) {
    const opts = offer(App.TOOLS, App.state.tools, levelId);
    if (!opts.length) return;
    return choose(App.t("chooseTool"), opts.map(function (t) {
      return { id: t.id, name: t.name || t.id, svg: App.WORD_IMAGES[t.id] || App.WORD_IMAGE_PLACEHOLDER, word: true };
    })).then(function (id) {
      App.state.tools.push(id); App.save();
      App.ui.toast(App.t("toolAdded"));
    });
  }

  function pickReward() {
    // Una de cada tipo distinto (túnica, sombrero, herramienta, búho) cuando se puede.
    const pending = App.rng.shuffle(App.REWARDS.filter(function (r) { return App.state.rewards.indexOf(r.id) < 0; }));
    const opts = [];
    pending.forEach(function (r) { if (opts.length < 3 && !opts.some(function (o) { return o.kind === r.kind; })) opts.push(r); });
    pending.forEach(function (r) { if (opts.length < 3 && opts.indexOf(r) < 0) opts.push(r); });
    if (!opts.length) return;
    return choose(App.t("chooseReward"), opts.map(function (r) {
      return { id: r.id, name: r.name, svg: App.ui.rewardSvg(r) };
    })).then(function (id) {
      App.state.rewards.push(id);
      // La recompensa se pone de inmediato.
      const r = App.REWARDS.find(function (x) { return x.id === id; });
      if (r.kind === "owl") App.state.avatar.owl = id; else App.state.avatar[r.kind] = id;
      App.save();
      App.ui.toast(App.t("rewardAdded"));
    });
  }

  // Diálogo con 3 tarjetas grandes para elegir.
  function choose(title, items) {
    return new Promise(function (resolve) {
      const row = App.el("div", { class: "row choose-row" });
      let finishFn = null;
      items.forEach(function (it) {
        const card = App.el("button", { class: "choose-card" }, [
          App.svg(it.svg, "choose-img"),
          App.el("div", { class: "choose-name", text: it.name }),
        ]);
        card.addEventListener("click", function () {
          if (card.classList.contains("picked")) { finishFn(it.id); return; }
          row.querySelectorAll(".choose-card").forEach(function (c) { c.classList.remove("picked"); });
          card.classList.add("picked");
          if (it.word) App.audio.item("word", it.name); else App.audio.say(it.name);
          confirm.hidden = false; confirm.onclick = function () { finishFn(it.id); };
        });
        row.appendChild(card);
      });
      const confirm = App.el("button", { class: "btn primary", hidden: true }, [App.icon("check"), App.t("avatarReady")]);
      App.ui.dialog({ say: title, body: App.el("div", { class: "col" }, [row, confirm]),
        onOpen: function (box, finish) { finishFn = finish; } }).then(resolve);
    });
  }

  function levelBadge(levelId) {
    const lvl = App.content.level(levelId);
    const badge = App.BADGES.find(function (b) { return b.level === levelId; });
    return App.ui.celebrate(App.t("levelDone")).then(function () {
      if (!badge) return;
      return App.ui.dialog({
        image: App.ART.badge(lvl.id, lvl.num),
        say: App.t("badgeEarned", { badge: badge.name }) + " " + badge.celebrate,
        buttons: [{ label: App.t("acceptBadge"), icon: "check", value: "ok", primary: true }],
      }).then(function () {
        if (App.state.badges.indexOf(badge.id) < 0) App.state.badges.push(badge.id);
        App.save();
      });
    });
  }

  function afterLevel(m) {
    return App.ui.dialog({ say: App.t("afterLevel"), buttons: [
      { label: App.t("chooseLevelBtn"), icon: "home", value: "level", primary: true },
      { label: App.t("repeatMission"), icon: "repeat", value: "repeat" },
      { label: App.t("finishSession"), icon: "exit", value: "exit" },
    ] }).then(function (v) {
      if (v === "repeat") App.go("newLevel", { levelId: m.level });
      else if (v === "exit") App.go("goodbye");
      else App.go("welcome");
    });
  }

  // Siguiente fase o misión desbloqueada (o null).
  function nextUnit(m, phaseId) {
    const i = m.phases.findIndex(function (ph) { return ph.id === phaseId; });
    if (i < m.phases.length - 1 && App.progress.phaseUnlocked(m.id, m.phases[i + 1].id)) return { missionId: m.id, phaseId: m.phases[i + 1].id };
    const list = App.content.level(m.level).missions;
    const j = list.indexOf(m.id);
    if (j < list.length - 1 && App.progress.missionUnlocked(list[j + 1])) {
      const nm = App.MISSIONS[list[j + 1]];
      return { missionId: nm.id, phaseId: App.progress.currentPhase(nm.id) };
    }
    return null;
  }

  // "Fin de la sesión": salir, repetir la fase, repetir un ejercicio, seguir.
  function endSession(m, phaseId, missionJustDone) {
    const next = nextUnit(m, phaseId);
    const buttons = [
      { label: App.t("endExit"), icon: "exit", value: "exit" },
      { label: App.t("endRepeatPhase"), icon: "repeat", value: "phase" },
      { label: App.t("endRepeatExercise"), icon: "list", value: "one" },
    ];
    if (next) buttons.push({ label: App.t("endContinue"), icon: "next", value: "next" });
    if (App.progress.missionDone(m.id) && (m.bonusGames || []).length) buttons.push({ label: App.t("bonusButton"), icon: "broom", value: "bonus", primary: missionJustDone });
    const say = missionJustDone && (m.bonusGames || []).length ? App.t("endSessionSay") + " " + App.t("bonusTime") : App.t("endSessionSay");
    return App.ui.dialog({ title: App.t("endSession"), image: App.ART.owl, say: say, buttons: buttons }).then(function (v) {
      if (v === "exit") App.go("goodbye");
      else if (v === "phase") App.go("mission", { missionId: m.id, phaseId: phaseId, ex: App.content.phase(m.id, phaseId).exercises[0].ex });
      else if (v === "one") chooseExercise(m, phaseId);
      else if (v === "next") App.go("mission", next);
      else if (v === "bonus") App.go("bonus", { missionId: m.id });
    });
  }

  // Elegir un ejercicio para repetir (por su bloque e icono, sin nombres ni números).
  function chooseExercise(m, phaseId) {
    const row = App.el("div", { class: "row" });
    let finishFn;
    App.content.phase(m.id, phaseId).exercises.forEach(function (e) {
      const b = App.el("button", { class: "btn exercise-pick" }, [App.icon(App.ui.engineIcon(App.EXERCISES[e.ex])), App.ui.flames(e.flames)]);
      b.querySelector(".flames").addEventListener("click", function (ev) { ev.stopPropagation(); });
      b.addEventListener("click", function () { finishFn(e.ex); });
      row.appendChild(b);
    });
    App.ui.dialog({ say: App.t("chooseExercise"), body: row, closeX: true, onOpen: function (box, f) { finishFn = f; } }).then(function (ex) {
      if (ex) App.go("mission", { missionId: m.id, phaseId: phaseId, ex: ex, single: true });
      else endSession(m, phaseId, false);
    });
  }

  App.ui.engineIcon = function (def) {
    return { present: "eye", bank: "eye", keys: "keyboard", auditory: "speaker", pairs: "syllables",
      memory: "box", color: "picture", wordBuild: "wand" }[def.engine] || "star";
  };
})();
