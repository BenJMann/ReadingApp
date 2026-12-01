// js/screens/menus.js — pantallas de menú: Comenzar, inicio (niveles), nuevo nivel,
// mago, trofeos, galería y despedida.
window.App = window.App || {};
App.screens = App.screens || {};

// Barra inferior centrada con botones de navegación (nunca en esquinas).
App.ui.bottomNav = function (items) {
  const bar = App.el("nav", { class: "bottom-nav" });
  items.forEach(function (it) { bar.appendChild(App.ui.navButton(it[0], it[1], it[2], it[3])); });
  return bar;
};

// ---------- Comenzar ----------
// Los navegadores bloquean el audio hasta el primer clic: por eso esta pantalla.
App.screens.start = {
  show: function (root) {
    const btn = App.el("button", { class: "btn primary start-btn" }, [App.icon("play"), App.t("start")]);
    btn.addEventListener("click", function () {
      App.audio.unlock();
      App.restNudge();
      App.go(App.state.avatarChosen ? "welcome" : "avatar", { first: true });
    });
    root.appendChild(App.el("div", { class: "col start-screen" }, [
      App.svg(App.ART.owl, "start-owl"),
      App.el("h1", { class: "app-title", text: App.t("appTitle") }),
      btn,
    ]));
    btn.focus();
    App.keyHandler = function (e) { if (e.key === "Enter" || e.key === " ") { btn.click(); return true; } return false; };
  },
};

// ---------- Inicio: elegir nivel ----------
App.screens.welcome = {
  show: function (root) {
    const instr = App.ui.instruction();
    const top = App.el("div", { class: "top-bar" }, [App.owl.create(), instr.el]);
    const grid = App.el("div", { class: "level-grid" });
    App.content.levels(false).forEach(function (l) {
      const open = App.progress.levelUnlocked(l.id);
      const done = App.progress.levelDone(l.id);
      const card = App.el("button", { class: "level-card" + (open ? "" : " locked") + (done ? " done" : "") }, [
        App.svg(App.ART.levels[l.id], "level-img"),
        App.el("div", { class: "level-num", text: App.t("levelLabel", { num: l.num }) }),
        App.el("div", { class: "level-name", text: l.name }),
        done ? App.icon("check", "level-check") : (open ? null : App.icon("lock", "level-lock")),
      ]);
      card.addEventListener("click", function () {
        App.audio.say(App.t("levelLabel", { num: l.num }) + ". " + l.name);
        if (!open) return;
        App.go("newLevel", { levelId: l.id });
      });
      grid.appendChild(card);
    });
    root.appendChild(top);
    root.appendChild(App.el("div", { class: "screen-body" }, [grid]));
    root.appendChild(App.ui.bottomNav([
      ["gallery", App.t("gallery"), function () { App.go("gallery", {}); }],
      ["trophy", App.t("trophies"), function () { App.go("trophies", {}); }],
      ["pencil", App.t("editAvatar"), function () { App.go("avatar", {}); }],
      ["download", App.t("exportProgress"), function () { App.exportProgress(); App.ui.toast(App.t("exportDone")); }],
      ["upload", App.t("importProgress"), function () {
        App.importProgress().then(function (ok) {
          App.ui.toast(App.t(ok ? "importDone" : "importFail"));
          if (ok) { App.ui.applyScale(); App.go("welcome"); }
        });
      }],
    ]));
    instr.set(App.t("chooseLevel"));
  },
};

// ---------- Nuevo nivel: el búho llega con el pergamino ----------
App.screens.newLevel = {
  show: function (root, p) {
    const lvl = App.content.level(p.levelId);
    const instr = App.ui.instruction();
    const owl = App.owl.create("arriving");
    const scroll = App.ui.scroll(lvl.id, { big: true });
    scroll.classList.add("unrolling");
    root.appendChild(App.el("div", { class: "top-bar" }, [owl, instr.el]));
    root.appendChild(App.el("div", { class: "screen-body center" }, [scroll]));
    root.appendChild(App.ui.bottomNav([
      ["home", App.t("home"), function () { App.go("welcome"); }],
      ["gallery", App.t("gallery"), function () { App.go("gallery", { backLevel: lvl.id }); }],
      ["trophy", App.t("trophies"), function () { App.go("trophies", { backLevel: lvl.id }); }],
    ]));
    App.audio.sfx("whoosh");
    instr.set(App.t("owlBringsLevel", { num: lvl.num, name: lvl.name }), {
      after: function () { if (App.currentScreen === "newLevel") instr.set(App.t("chooseMission")); },
    });
  },
};

// ---------- Personalizar al mago ----------
App.screens.avatar = {
  show: function (root, p) {
    const instr = App.ui.instruction();
    const preview = App.el("div", { class: "avatar-preview" });
    const owlPrev = App.el("div", { class: "avatar-owl" });
    function refresh() {
      App.clear(preview).appendChild(App.avatar.figure("big"));
      App.clear(owlPrev).appendChild(App.svg(App.ART.owl, "owl-art"));
      owlPrev.appendChild(App.svg(App.owl.accessorySvg(), "owl-acc"));
    }
    function row(kind, label, field, render) {
      const r = App.el("div", { class: "avatar-row" }, [App.el("div", { class: "avatar-row-label", text: label })]);
      const opts = App.el("div", { class: "row" });
      App.avatar.available(kind).forEach(function (o) {
        const b = App.el("button", { class: "btn avatar-opt" + (App.state.avatar[field] === o.id ? " selected" : ""), "aria-label": o.name }, [render(o)]);
        b.addEventListener("click", function () {
          App.state.avatar[field] = o.id; App.save();
          opts.querySelectorAll(".avatar-opt").forEach(function (x) { x.classList.remove("selected"); });
          b.classList.add("selected"); refresh(); App.audio.say(o.name);
        });
        opts.appendChild(b);
      });
      r.appendChild(opts);
      return r;
    }
    const rows = App.el("div", { class: "col avatar-rows" }, [
      row("robe", App.t("avatarRobe"), "robe", function (o) { return App.el("span", { class: "swatch", style: { background: o.color } }); }),
      row("hat", App.t("avatarHat"), "hat", function (o) {
        return App.svg(App.avatar.svg(Object.assign({}, App.state.avatar, { hat: o.id })), "opt-img");
      }),
      row("tool", App.t("avatarTool"), "tool", function (o) {
        return App.svg(App.avatar.svg(Object.assign({}, App.state.avatar, { tool: o.id })), "opt-img");
      }),
    ]);
    // Accesorios del búho ganados como recompensa
    const owlItems = App.REWARDS.filter(function (r) { return r.kind === "owl" && App.state.rewards.indexOf(r.id) >= 0; });
    if (owlItems.length) {
      const opts = App.el("div", { class: "row" });
      [{ id: null, name: App.t("no") }].concat(owlItems).forEach(function (o) {
        const b = App.el("button", { class: "btn avatar-opt" + ((App.state.avatar.owl || null) === o.id ? " selected" : ""), "aria-label": o.name },
          [o.id ? App.svg(App.ART.owlAcc[o.id], "opt-img") : App.icon("no")]);
        b.addEventListener("click", function () {
          App.state.avatar.owl = o.id; App.save();
          opts.querySelectorAll(".avatar-opt").forEach(function (x) { x.classList.remove("selected"); });
          b.classList.add("selected"); refresh(); App.audio.say(o.name);
        });
        opts.appendChild(b);
      });
      rows.appendChild(App.el("div", { class: "avatar-row" }, [App.el("div", { class: "avatar-row-label", text: "Búho" }), opts]));
    }
    refresh();
    const done = App.el("button", { class: "btn primary" }, [App.icon("check"), App.t("avatarReady")]);
    done.addEventListener("click", function () {
      App.state.avatarChosen = true; App.save();
      App.go("welcome");
    });
    root.appendChild(App.el("div", { class: "top-bar" }, [App.owl.create(), instr.el]));
    root.appendChild(App.el("div", { class: "screen-body avatar-screen" }, [
      App.el("div", { class: "col" }, [preview, owlPrev]), rows,
    ]));
    root.appendChild(App.el("nav", { class: "bottom-nav" }, [done]));
    instr.set(App.t("avatarTitle"));
  },
};

// ---------- Trofeos: insignias, recompensas, inventario y premios ----------
App.screens.trophies = {
  show: function (root, p) {
    const instr = App.ui.instruction();
    const body = App.el("div", { class: "screen-body trophies" });
    function section(key, items) {
      const sec = App.el("section", { class: "trophy-section" });
      const h = App.el("button", { class: "trophy-head" }, [App.icon("speaker"), App.t("trophySections." + key)]);
      h.addEventListener("click", function () { App.audio.say(App.t("trophySections." + key)); });
      sec.appendChild(h);
      const grid = App.el("div", { class: "trophy-grid" });
      items.forEach(function (it) {
        const card = App.el("button", { class: "trophy" + (it.earned ? "" : " silhouette") }, [
          App.svg(it.svg, "trophy-img"),
          App.el("div", { class: "trophy-name", text: it.name }),
          it.count ? App.el("div", { class: "trophy-count", text: "× " + it.count }) : null,
        ]);
        card.addEventListener("click", function () { App.audio.say(it.earned ? it.name : it.name + ". " + App.t("notYet")); });
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      body.appendChild(sec);
    }
    const S = App.state;
    section("badges", App.BADGES.map(function (b) {
      const l = App.content.level(b.level);
      return { name: b.name, svg: App.ART.badge(l.id, l.num), earned: S.badges.indexOf(b.id) >= 0 };
    }));
    section("rewards", App.REWARDS.map(function (r) {
      return { name: r.name, svg: App.ui.rewardSvg(r), earned: S.rewards.indexOf(r.id) >= 0 };
    }));
    section("tools", App.TOOLS.map(function (t) {
      return { name: t.name || t.id, svg: App.WORD_IMAGES[t.id] || App.WORD_IMAGE_PLACEHOLDER, earned: S.tools.indexOf(t.id) >= 0 };
    }));
    section("prizes", App.PRIZES.map(function (pz) {
      return { name: pz.name, svg: App.ART.prizes[pz.id], earned: S.prizes[pz.id] > 0, count: S.prizes[pz.id] > 1 ? S.prizes[pz.id] : 0 };
    }).concat([{ name: App.t("gems"), svg: App.ICONS.gem, earned: S.collectibles > 0, count: S.collectibles }]));

    root.appendChild(App.el("div", { class: "top-bar" }, [App.owl.create(), instr.el]));
    root.appendChild(body);
    root.appendChild(App.ui.bottomNav([App.ui.backItem(p)]));
    instr.set(App.t("trophies"));
  },
};

// Imagen de una recompensa (para trofeos y para elegir).
App.ui.rewardSvg = function (r) {
  if (r.kind === "robe") {
    const av = Object.assign({}, App.state.avatar, { robe: r.id });
    return App.avatar.svg(av);
  }
  if (r.kind === "hat" || r.kind === "tool") {
    const av2 = Object.assign({}, App.state.avatar);
    av2[r.kind] = r.id;
    return App.avatar.svg(av2);
  }
  return App.ART.owl.replace("</svg>", "") + App.ART.owlAcc[r.id].replace(/<svg[^>]*>/, "").replace("</svg>", "") + "</svg>";
};

// Botón "Volver" a donde se estaba.
App.ui.backItem = function (p) {
  return ["home", App.t("back"), function () {
    if (p.back) App.go("mission", p.back);
    else if (p.backLevel) App.go("newLevel", { levelId: p.backLevel });
    else App.go("welcome");
  }];
};

// ---------- Galería ----------
App.screens.gallery = {
  show: function (root, p) {
    const instr = App.ui.instruction();
    const grid = App.el("div", { class: "gallery-grid" });
    App.state.gallery.forEach(function (g) {
      const card = App.el("button", { class: "gallery-card" }, [App.svg(App.color.finishedSvg(g), "gallery-img")]);
      card.addEventListener("click", function () {
        App.ui.dialog({ closeX: true, wide: true, body: App.svg(App.color.finishedSvg(g), "gallery-big") });
      });
      grid.appendChild(card);
    });
    root.appendChild(App.el("div", { class: "top-bar" }, [App.owl.create(), instr.el]));
    root.appendChild(App.el("div", { class: "screen-body" }, [grid]));
    root.appendChild(App.ui.bottomNav([App.ui.backItem(p)]));
    instr.set(App.state.gallery.length ? App.t("gallery") : App.t("galleryEmpty"));
  },
};

// ---------- Despedida ----------
App.screens.goodbye = {
  show: function (root) {
    const instr = App.ui.instruction();
    root.appendChild(App.el("div", { class: "col start-screen" }, [
      App.owl.create("big"), App.avatar.figure("big"), instr.el,
      App.el("button", { class: "btn", onclick: function () { App.go("welcome"); } }, [App.icon("home"), App.t("home")]),
    ]));
    instr.set(App.t("goodbye"));
  },
};
