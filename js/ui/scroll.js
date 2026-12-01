// js/ui/scroll.js — el pergamino con las misiones de un nivel y el panel lateral.
// El pergamino lista MISIONES y FASES (nunca ejercicios por nombre o número).
// Cada fase muestra su fila de bloques de progreso.
window.App = window.App || {};
App.ui = App.ui || {};

App.ui.scroll = function (levelId, opts) {
  opts = opts || {};
  const lvl = App.content.level(levelId);
  const box = App.el("div", { class: "scroll" + (opts.big ? " big" : "") });
  box.appendChild(App.el("div", { class: "scroll-title" }, [
    App.svg(App.ART.levels[lvl.id] || "", "scroll-level-img"),
    App.el("span", { text: App.t("levelLabel", { num: lvl.num }) }),
  ]));

  lvl.missions.forEach(function (mid, i) {
    const m = App.MISSIONS[mid];
    const unlocked = App.progress.missionUnlocked(mid);
    const done = App.progress.missionDone(mid);
    const active = opts.missionId === mid;
    const row = App.el("div", { class: "mission-row" + (unlocked ? "" : " locked") + (done ? " done" : "") + (active ? " active" : "") });

    const title = App.el("button", { class: "mission-title", disabled: !unlocked }, [
      done ? App.icon("check", "check") : (unlocked ? null : App.icon("lock", "lock")),
      App.el("span", { text: m.title || App.t("missionTitle", { num: i + 1 }) }),
    ]);
    title.addEventListener("click", function () {
      if (!unlocked) return;
      App.go("mission", { missionId: mid, phaseId: App.progress.currentPhase(mid) });
    });
    const spk = App.el("button", { class: "mini-speaker", "aria-label": App.t("listen") }, [App.icon("speaker")]);
    spk.addEventListener("click", function () { App.audio.say(m.title || App.t("missionTitle", { num: i + 1 })); });
    row.appendChild(App.el("div", { class: "mission-head" }, [title, spk]));

    // Letras de la misión (pista visual, se escuchan al hacer clic)
    const letters = App.el("div", { class: "mission-letters" });
    (m.letters || []).forEach(function (l) {
      const t = App.el("button", { class: "mini-letter" + (App.content.isVowel(l) ? " vowel" : ""), disabled: !unlocked });
      t.innerHTML = App.escape(App.upper(l)) + " " + App.itemHTML(l);
      t.addEventListener("click", function () { App.audio.item("letter", l); });
      letters.appendChild(t);
    });
    row.appendChild(letters);

    m.phases.forEach(function (p) {
      const pUnlocked = App.progress.phaseUnlocked(mid, p.id);
      const pDone = App.progress.phaseDone(mid, p.id);
      const pRow = App.el("div", { class: "phase-row" + (pUnlocked ? "" : " locked") + (pDone ? " done" : "") +
        (active && opts.phaseId === p.id ? " active" : "") });
      if (m.showPhases !== false) {
        const pt = App.el("button", { class: "phase-title", disabled: !pUnlocked }, [
          pDone ? App.icon("check", "check") : (pUnlocked ? null : App.icon("lock", "lock")),
          App.el("span", { text: App.t("phases." + p.id) }),
        ]);
        pt.addEventListener("click", function () { if (pUnlocked) App.go("mission", { missionId: mid, phaseId: p.id }); });
        pRow.appendChild(pt);
      }
      pRow.appendChild(App.ui.blocks(mid, p.id, pUnlocked ? function (ex) {
        App.go("mission", { missionId: mid, phaseId: p.id, ex: ex });
      } : null));
      row.appendChild(pRow);
    });

    // Juegos extra: solo aparecen cuando la misión se completó al menos una vez.
    if (done && (m.bonusGames || []).length) {
      const b = App.el("button", { class: "btn bonus-btn" }, [App.icon("broom"), App.t("bonusButton")]);
      b.addEventListener("click", function () { App.go("bonus", { missionId: mid }); });
      row.appendChild(b);
    }
    box.appendChild(row);
  });
  return box;
};

// ---------- Barras del mago (solo suben) ----------
App.ui.statBars = function () {
  const s = App.progress.stats();
  const box = App.el("div", { class: "stats" });
  ["energia", "poder", "sabiduria"].forEach(function (k) {
    const bar = App.el("div", { class: "stat-bar" }, [App.el("div", { class: "stat-fill " + k, style: { width: Math.round(Math.max(0.03, s[k]) * 100) + "%" } })]);
    const lbl = App.el("button", { class: "stat-label" }, [App.icon("stat_" + k), App.el("span", { text: App.t("stats." + k) })]);
    lbl.addEventListener("click", function () { App.audio.say(App.t("stats." + k)); });
    box.appendChild(App.el("div", { class: "stat" }, [lbl, bar]));
  });
  return box;
};

// ---------- Panel lateral plegable ----------
App.ui.sidePanel = function (ctx) {
  const panel = App.el("aside", { class: "side-panel" });
  const opener = App.el("button", { class: "btn panel-open", "aria-label": App.t("panelOpen") }, [App.icon("panelOpen")]);

  function setOpen(open) {
    App.state.prefs.panelOpen = open; App.save();
    panel.hidden = !open; opener.hidden = open;
  }
  opener.addEventListener("click", function () { setOpen(true); });

  function render() {
    App.clear(panel);
    const closeBtn = App.el("button", { class: "btn panel-close", "aria-label": App.t("panelClose") }, [App.icon("panelClose"), App.el("span", { text: App.t("panelClose") })]);
    closeBtn.addEventListener("click", function () { setOpen(false); });
    panel.appendChild(closeBtn);
    panel.appendChild(App.avatar.figure("small"));
    panel.appendChild(App.ui.statBars());
    panel.appendChild(App.ui.scroll(ctx.levelId, { missionId: ctx.missionId, phaseId: ctx.phaseId }));
    const nav = App.el("div", { class: "panel-nav" }, [
      App.ui.navButton("home", App.t("home"), function () { App.go("welcome"); }),
      App.ui.navButton("gallery", App.t("gallery"), function () { App.go("gallery", { back: ctx }); }),
      App.ui.navButton("trophy", App.t("trophies"), function () { App.go("trophies", { back: ctx }); }),
    ]);
    panel.appendChild(nav);
    panel.appendChild(App.ui.fontControls());
  }
  render();
  panel.hidden = !App.state.prefs.panelOpen;
  opener.hidden = App.state.prefs.panelOpen;
  return { panel: panel, opener: opener, refresh: render };
};

// ---------- A+ / A- ----------
App.ui.applyScale = function () {
  document.documentElement.style.setProperty("--scale", App.state.prefs.scale);
  document.body.classList.toggle("reduce-motion", !!App.state.prefs.reduceMotion);
};
App.ui.fontControls = function () {
  function change(d) {
    App.state.prefs.scale = Math.max(0.8, Math.min(1.6, +(App.state.prefs.scale + d).toFixed(2)));
    App.save(); App.ui.applyScale();
  }
  return App.el("div", { class: "row font-controls" }, [
    App.el("button", { class: "btn", "aria-label": App.t("fontSmaller"), onclick: function () { change(-0.1); } }, ["A−"]),
    App.el("button", { class: "btn", "aria-label": App.t("fontBigger"), onclick: function () { change(0.1); } }, ["A+"]),
  ]);
};
