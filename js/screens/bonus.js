// js/screens/bonus.js — juegos extra (opcionales): Escoba voladora, Cubos a su caja y Gana un objeto.
// Excepciones permitidas aquí: objetos en movimiento y modo con tiempo opcional.
// Sin vidas, sin "fin del juego", sin castigos: la ronda termina tras un número fijo de aciertos.
window.App = window.App || {};
App.screens = App.screens || {};

(function () {
  const BASE_SPEED = { still: 0, slow: 45, normal: 95 };   // píxeles por segundo
  const ICON = { broom: "broom", sort: "box", earnTool: "gift" };

  function gameDef(id) { return App.BONUS_GAMES.find(function (g) { return g.id === id; }); }
  function soundKind(unit) { return unit === "letter" ? "letter" : unit === "syl" ? "syl" : "word"; }

  // ---------- Pantalla: elegir juego ----------
  App.screens.bonus = {
    show: function (root, p) {
      const m = App.MISSIONS[p.missionId];
      const layout = frame(root, m);
      if (p.game) return settings(layout, m, gameDef(p.game));
      const row = App.el("div", { class: "row bonus-choose" });
      (m.bonusGames || []).forEach(function (id) {
        const g = gameDef(id);
        if (!g) return;
        const card = App.el("button", { class: "bonus-card" }, [
          App.icon(ICON[g.type], "bonus-icon"),
          App.el("div", { class: "bonus-name", text: App.t("bonus." + g.type) }),
          App.ui.flames(g.difficulty),
        ]);
        card.querySelector(".flames").addEventListener("click", function (e) { e.stopPropagation(); });
        card.addEventListener("click", function () { App.go("bonus", { missionId: m.id, game: id }); });
        row.appendChild(card);
      });
      layout.stage.appendChild(row);
      layout.instr.set(App.t("bonusTime"));
    },
    leave: function () { App.onHide = null; if (App.bonusStop) App.bonusStop(); },
  };

  // Misma distribución que la pantalla de misiones; el teclado empieza oculto.
  function frame(root, m) {
    const side = App.ui.sidePanel({ levelId: m.level, missionId: m.id });
    const instr = App.ui.instruction();
    const stage = App.el("div", { class: "stage bonus-stage" });
    const kbBox = App.el("div", { class: "kb-box" });
    const top = App.el("div", { class: "top-bar" }, [App.owl.create(), instr.el]);
    root.appendChild(App.el("div", { class: "mission-layout" }, [side.panel, side.opener,
      App.el("div", { class: "mission-main" }, [top, stage, kbBox])]));
    App.kb.mount(kbBox, { hidden: true });
    return { stage: stage, instr: instr, top: top, m: m };
  }

  // ---------- Ajustes antes de jugar (se guardan) ----------
  function settings(L, m, g) {
    const prefs = App.state.prefs;
    const box = App.el("div", { class: "col bonus-settings" });
    box.appendChild(App.el("div", { class: "row" }, [App.icon(ICON[g.type], "bonus-icon"), App.el("h2", { text: App.t("bonus." + g.type) }), App.ui.flames(g.difficulty)]));
    if (g.type !== "earnTool") {
      box.appendChild(App.ui.speedPicker());
      const timed = App.el("button", { class: "btn toggle" + (prefs.timed ? " on" : "") }, [App.icon("timer"), App.t("bonus.timed")]);
      timed.addEventListener("click", function () { prefs.timed = !prefs.timed; timed.classList.toggle("on", prefs.timed); App.save(); App.audio.say(App.t("bonus.timed")); });
      const rm = App.el("button", { class: "btn toggle" + (prefs.reduceMotion ? " on" : "") }, [App.icon("motion"), App.t("bonus.reduceMotion")]);
      rm.addEventListener("click", function () { prefs.reduceMotion = !prefs.reduceMotion; rm.classList.toggle("on", prefs.reduceMotion); App.save(); App.audio.say(App.t("bonus.reduceMotion")); });
      box.appendChild(App.el("div", { class: "row" }, [timed, rm]));
    }
    const play = App.el("button", { class: "btn primary big-btn" }, [App.icon("play"), App.t("bonus.play")]);
    play.addEventListener("click", function () {
      App.clear(L.stage);
      if (g.type === "broom") broom(L, m, g);
      else if (g.type === "sort") sort(L, m, g);
      else earnTool(L, m, g);
    });
    box.appendChild(play);
    L.stage.appendChild(box);
    L.instr.set(App.t("bonus." + g.type));
  }

  App.ui.speedPicker = function (onChange) {
    const row = App.el("div", { class: "row speed-picker" });
    ["still", "slow", "normal"].forEach(function (s) {
      const b = App.el("button", { class: "btn" + (App.state.prefs.speed === s ? " on" : "") }, [App.icon(s), App.t("bonus.speeds." + s)]);
      b.addEventListener("click", function () {
        App.state.prefs.speed = s; App.save();
        row.querySelectorAll(".btn").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on"); App.audio.say(App.t("bonus.speeds." + s));
        if (onChange) onChange(s);
      });
      row.appendChild(b);
    });
    return row;
  };

  // ---------- Elección de objetivos: ~70% nuevos, ~30% repaso (marcados primero) ----------
  function targetPicker(g) {
    const kind = soundKind(g.unit);
    const flagged = App.progress.flagged(kind === "letter" ? "letter" : kind);
    const review = (g.review || []).concat(flagged.filter(function (f) { return (g.targets || []).indexOf(f) < 0; }).slice(0, 2));
    let last = null;
    return function () {
      let t;
      do {
        t = Math.random() < 0.7 || !review.length ? App.rng.pick(g.targets) : App.rng.pick(review);
      } while (t === last && (g.targets.length + review.length) > 1);
      last = t;
      return t;
    };
  }

  // ---------- Barra de juego: objetivo, pausa, velocidad, tiempo ----------
  function hud(L, g, onPause) {
    const target = App.el("button", { class: "tile big model" });
    const pause = App.el("button", { class: "btn pause-btn" }, [App.icon("pause"), App.el("span", { text: App.t("bonus.pause") })]);
    const timer = App.el("div", { class: "timer", hidden: !App.state.prefs.timed }, [App.icon("timer"), App.el("span", { text: "0" })]);
    const dots = App.ex.dots(g.roundTargets || 10);
    const bar = App.el("div", { class: "row bonus-hud" }, [target, dots.el, timer, pause]);
    pause.addEventListener("click", onPause);
    return { el: bar, target: target, pause: pause, timer: timer, dots: dots };
  }

  // Bucle con tiempo transcurrido (misma velocidad en portátiles rápidos y lentos).
  function loop(step) {
    let last = performance.now(), raf = 0, running = true, paused = false;
    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!paused) step(dt);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      stop: function () { running = false; cancelAnimationFrame(raf); },
      pause: function (v) { paused = v; last = performance.now(); },
      paused: function () { return paused; },
    };
  }

  // Pausa con diálogo (el botón de pausa siempre visible; pausa automática al cambiar de pestaña).
  function pausable(L, lp, onSpeed) {
    function doPause() {
      if (lp.paused()) return;
      lp.pause(true);
      const body = App.el("div", { class: "col" }, [App.ui.speedPicker(onSpeed)]);
      App.ui.dialog({ say: App.t("bonus.pause"), body: body, buttons: [{ label: App.t("bonus.resume"), icon: "play", value: 1, primary: true }] })
        .then(function () { lp.pause(false); });
    }
    App.onHide = doPause;
    return doPause;
  }

  // ---------- Fin de ronda: resumen, gema y premios ----------
  function endRound(L, m, g, stats) {
    const S = App.state.bonus;
    S.played++;
    const acc = S.accuracy[g.id] || (S.accuracy[g.id] = { hits: 0, tries: 0 });
    acc.hits += stats.hits; acc.tries += stats.hits + stats.wrong;
    App.state.collectibles++;
    const prizes = [];
    if (stats.timedMs != null) {
      const prev = S.best[g.id];
      if (prev && stats.timedMs < prev) prizes.push("velocidad");
      if (!prev || stats.timedMs < prev) S.best[g.id] = stats.timedMs;
    }
    if (stats.speed === "normal" && stats.wrong === 0 && g.type !== "earnTool") prizes.push("concentracion");
    if (S.streak >= 10) { prizes.push("exactitud"); S.streak = 0; }
    if (S.played % 10 === 0) prizes.push("constante");
    prizes.forEach(function (pz) { App.state.prizes[pz] = (App.state.prizes[pz] || 0) + 1; });
    App.save();

    const caught = App.el("div", { class: "row caught" });
    stats.items.slice(0, 10).forEach(function (it) { caught.appendChild(App.ui.tile(it, { tag: "div", cls: "small" })); });
    let say = App.t("bonus.roundDone") + " " + App.t("bonus.collectible");
    if (stats.timedMs != null) say += " " + App.t("timeResult", { t: Math.round(stats.timedMs / 1000) });
    prizes.forEach(function (pz) { say += " " + App.t("bonus.prizeEarned", { name: App.PRIZES.find(function (x) { return x.id === pz; }).name }); });
    const body = App.el("div", { class: "col" }, [
      App.el("div", { class: "muted", text: App.t(g.type === "sort" ? "bonus.sorted" : "bonus.caught") }), caught,
      App.el("div", { class: "row" }, [App.icon("gem", "prize-img")].concat(prizes.map(function (pz) { return App.svg(App.ART.prizes[pz], "prize-img"); }))),
    ]);
    App.audio.sfx("sparkle");
    App.ui.dialog({ title: App.t("bonus.roundDone"), say: say, body: body, buttons: [
      { label: App.t("bonus.playAgain"), icon: "repeat", value: "again", primary: true },
      { label: App.t("back"), icon: "next", value: "back" },
    ] }).then(function (v) {
      if (v === "again") App.go("bonus", { missionId: m.id, game: g.id });
      else App.go("bonus", { missionId: m.id });
    });
  }

  function rect(el, parent) {
    const a = el.getBoundingClientRect(), b = parent.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, cx: a.left - b.left + a.width / 2, cy: a.top - b.top + a.height / 2 };
  }

  // ================= Escoba voladora =================
  function broom(L, m, g) {
    const kind = soundKind(g.unit);
    const nextTarget = targetPicker(g);
    const arena = App.el("div", { class: "arena sky" });
    let lp = null;
    const H = hud(L, g, function () { doPause(); });
    L.stage.appendChild(App.el("div", { class: "col bonus-game" }, [H.el, arena]));
    const rider = App.el("div", { class: "rider" }, [App.avatar.figure("rider-wizard"), App.icon("broom", "rider-broom")]);
    arena.appendChild(rider);

    const W = function () { return arena.clientWidth; }, Hh = function () { return arena.clientHeight; };
    const SIZE = 96;
    let target = nextTarget();
    let caughtCount = 0;
    const stats = { hits: 0, wrong: 0, items: [], speed: App.state.prefs.speed };
    const balls = [];
    let pos = { x: 120, y: 200 }, aim = { x: 120, y: 200 };
    const keys = {};

    function maxBalls() { return App.state.prefs.reduceMotion ? 2 : (g.difficulty >= 3 ? 4 : 3); }
    function speed() {
      let s = BASE_SPEED[App.state.prefs.speed] * (1 + (g.difficulty - 1) * 0.12);
      if (App.state.prefs.reduceMotion) s *= 0.6;
      return s;
    }
    function others() {
      const pool = g.targets.concat(g.distractors || [], g.review || []);
      return pool.filter(function (x) { return App.lower(x) !== App.lower(target) && !App.picker.twins(x, target); });
    }
    function spawn(value, x) {
      const b = App.el("button", { class: "ball" });
      b.innerHTML = App.itemHTML(value);
      const lane = balls.length;
      const o = { el: b, v: value, x: x != null ? x : W() + 40 + Math.random() * 200, y: 30 + ((lane * 137 + Math.random() * 60) % Math.max(60, Hh() - SIZE - 60)), bounce: 0 };
      b.addEventListener("click", function (e) { e.stopPropagation(); catchBall(o); });
      arena.appendChild(b);
      balls.push(o);
      place(o);
      return o;
    }
    function place(o) { o.el.style.transform = "translate(" + o.x + "px," + o.y + "px)"; }
    function fill() {
      // Siempre hay al menos una esfera con el objetivo.
      if (!balls.some(function (b) { return App.lower(b.v) === App.lower(target); })) spawn(target, App.state.prefs.speed === "still" ? W() * 0.75 : null);
      while (balls.length < maxBalls()) {
        const still = App.state.prefs.speed === "still";
        spawn(App.rng.pick(others().length ? others() : g.targets), still ? 220 + Math.random() * (W() - 380) : null);
      }
    }
    function remove(o) { o.el.remove(); balls.splice(balls.indexOf(o), 1); }
    function showTarget() {
      H.target.innerHTML = App.itemHTML(target);
      L.instr.set(App.t("bonus.catchThis"), { after: function () { return App.audio.item(kind, target); } });
    }
    H.target.addEventListener("click", function () { App.audio.item(kind, target); });
    App.owl.setClick(function () { App.audio.item(kind, target); });

    function catchBall(o) {
      if (lp.paused()) return;
      App.audio.item(kind, o.v);
      if (App.lower(o.v) === App.lower(target)) {
        App.audio.sfx("bell");
        o.el.classList.add("caught");
        stats.hits++; stats.items.push(o.v); App.state.bonus.streak++;
        caughtCount++; H.dots.fill(caughtCount);
        setTimeout(function () { remove(o); }, 250);
        if (caughtCount >= (g.roundTargets || 10)) return finish();
        target = nextTarget();
        balls.slice().forEach(function (b) { if (App.lower(b.v) === App.lower(target)) remove(b); });
        showTarget();
      } else {
        // Rebota en la escoba; no se pierde nada.
        App.audio.sfx("bounce");
        stats.wrong++; App.state.bonus.streak = 0;
        o.bounce = 0.5;
      }
    }

    arena.addEventListener("mousemove", function (e) {
      const r = arena.getBoundingClientRect();
      aim.x = e.clientX - r.left - 60; aim.y = e.clientY - r.top - 60;
    });
    App.keyHandler = function (e) {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key) < 0) return false;
      keys[e.key] = true; return true;
    };
    function keyup(e) { delete keys[e.key]; }
    document.addEventListener("keyup", keyup);

    const t0 = performance.now();
    lp = loop(function (dt) {
      // Mover al mago (teclas o ratón)
      const k = 420 * dt;
      if (keys.ArrowUp) aim.y -= k; if (keys.ArrowDown) aim.y += k;
      if (keys.ArrowLeft) aim.x -= k; if (keys.ArrowRight) aim.x += k;
      aim.x = Math.max(0, Math.min(W() - 130, aim.x)); aim.y = Math.max(0, Math.min(Hh() - 130, aim.y));
      pos.x += (aim.x - pos.x) * Math.min(1, dt * 8); pos.y += (aim.y - pos.y) * Math.min(1, dt * 8);
      rider.style.transform = "translate(" + pos.x + "px," + pos.y + "px)";
      const sp = speed();
      balls.slice().forEach(function (o) {
        if (o.bounce > 0) { o.x += 260 * dt; o.bounce -= dt; }
        else o.x -= sp * dt;
        if (o.x < -SIZE - 20) {
          // Si se escapa, vuelve a entrar más tarde por la derecha.
          o.x = W() + 60 + Math.random() * 120;
        }
        place(o);
        // Atrapar con la escoba
        const dx = (o.x + SIZE / 2) - (pos.x + 65), dy = (o.y + SIZE / 2) - (pos.y + 65);
        if (o.bounce <= 0 && dx * dx + dy * dy < 70 * 70) catchBall(o);
      });
      fill();
      if (App.state.prefs.timed) H.timer.lastChild.textContent = String(Math.floor((performance.now() - t0) / 1000));
    });
    const doPause = pausable(L, lp, function () {});
    App.bonusStop = function () { lp.stop(); document.removeEventListener("keyup", keyup); };

    function finish() {
      lp.stop(); document.removeEventListener("keyup", keyup); App.keyHandler = null;
      if (App.state.prefs.timed) stats.timedMs = performance.now() - t0;
      setTimeout(function () { endRound(L, m, g, stats); }, 500);
    }
    showTarget();
  }

  // ================= Cubos a su caja =================
  function boxOf(item, g) {
    if (g.by === "case") return item === App.upper(item) ? g.boxes[0] : g.boxes[1];
    if (g.by === "letter") return App.lower(item);
    // consonante de la sílaba: "rra" -> "rr", "que" -> "q", "lla" -> "ll"
    let c = App.lower(item).replace(/[aeiou]$/, "");
    if (/^(q|g)u$/.test(c)) c = c[0];
    return c;
  }
  function boxLabel(b, g) { return g.by === "case" ? b : App.ex.upper(b, "letter") + " " + b; }

  function sort(L, m, g) {
    const kind = soundKind(g.unit);
    const arena = App.el("div", { class: "arena sort-arena" });
    const H = hud(L, g, function () { doPause(); });
    H.target.hidden = true;
    L.stage.appendChild(App.el("div", { class: "col bonus-game" }, [H.el, arena]));
    const boxes = App.el("div", { class: "row sort-boxes" });
    const boxEls = g.boxes.map(function (b) {
      const el = App.el("button", { class: "sort-box" }, [App.icon("box", "box-icon"), App.el("span", { class: "box-label", html: g.by === "case" ? App.escape(b) : App.escape(App.ex.upper(b, "letter")) + " " + App.itemHTML(b) })]);
      el._box = b;
      el.addEventListener("click", function () { if (cur) drop(el); else App.audio.item("letter", b); });
      boxes.appendChild(el);
      return el;
    });
    arena.appendChild(boxes);
    const stats = { hits: 0, wrong: 0, items: [], speed: App.state.prefs.speed };
    let count = 0, cur = null, lp = null;
    const items = g.items.slice();

    function newBlock() {
      const v = App.rng.pick(items);
      const el = App.el("div", { class: "block-fall" });
      el.innerHTML = App.itemHTML(v);
      arena.appendChild(el);
      cur = { el: el, v: v, x: arena.clientWidth / 2 - 55, y: -10, aimX: null, back: 0 };
      App.audio.item(kind, v);
      L.instr.set(App.t("bonus.sortThis"), { silent: count > 0, after: function () { return App.audio.item(kind, v); } });
      App.owl.setClick(function () { if (cur) App.audio.item(kind, cur.v); });
    }
    function underBox() {
      if (!cur) return null;
      const cx = cur.x + 55;
      let best = null, bd = 1e9;
      boxEls.forEach(function (b) { const r = rect(b, arena); const d = Math.abs(r.cx - cx); if (d < bd) { bd = d; best = b; } });
      return best;
    }
    function drop(boxEl) {
      if (!cur || lp.paused()) return;
      if (boxOf(cur.v, g) === boxEl._box) {
        App.audio.sfx("bell");
        boxEl.classList.remove("glow"); void boxEl.offsetWidth; boxEl.classList.add("glow");
        stats.hits++; stats.items.push(cur.v); App.state.bonus.streak++;
        count++; H.dots.fill(count);
        cur.el.remove(); cur = null;
        if (count >= (g.roundTargets || 10)) return finish();
        setTimeout(newBlock, 400);
      } else {
        // Rebota hacia arriba y puede intentar otra vez.
        App.audio.sfx("bounce");
        stats.wrong++; App.state.bonus.streak = 0;
        App.progress.flag(kind + ":" + App.lower(cur.v));
        cur.y = 0; cur.back = 0.4;
      }
    }
    arena.addEventListener("mousemove", function (e) {
      if (!cur) return;
      cur.aimX = e.clientX - arena.getBoundingClientRect().left - 55;
    });
    App.keyHandler = function (e) {
      if (!cur) return false;
      if (e.key === "ArrowLeft") { cur.aimX = (cur.aimX != null ? cur.aimX : cur.x) - 120; return true; }
      if (e.key === "ArrowRight") { cur.aimX = (cur.aimX != null ? cur.aimX : cur.x) + 120; return true; }
      if (e.key === "ArrowDown" || e.key === "Enter") { drop(underBox()); return true; }
      return false;
    };
    const t0 = performance.now();
    lp = loop(function (dt) {
      if (!cur) return;
      const maxY = rect(boxes, arena).y - 130;   // se queda flotando sobre las cajas
      let sp = BASE_SPEED[App.state.prefs.speed] * (1 + (g.difficulty - 1) * 0.1);
      if (App.state.prefs.speed === "still") sp = 400;   // "Quieto": baja y espera
      if (App.state.prefs.reduceMotion) sp *= 0.6;
      cur.y = Math.min(maxY, cur.y + sp * dt);
      if (cur.aimX != null) {
        cur.aimX = Math.max(0, Math.min(arena.clientWidth - 110, cur.aimX));
        cur.x += (cur.aimX - cur.x) * Math.min(1, dt * 10);
      }
      cur.el.style.transform = "translate(" + cur.x + "px," + cur.y + "px)";
      const ub = underBox();
      boxEls.forEach(function (b) { b.classList.toggle("target", b === ub); });
      if (App.state.prefs.timed) H.timer.lastChild.textContent = String(Math.floor((performance.now() - t0) / 1000));
    });
    const doPause = pausable(L, lp);
    App.bonusStop = function () { lp.stop(); };
    function finish() {
      lp.stop(); App.keyHandler = null;
      if (App.state.prefs.timed) stats.timedMs = performance.now() - t0;
      setTimeout(function () { endRound(L, m, g, stats); }, 400);
    }
    newBlock();
  }

  // ================= Gana un objeto =================
  // Escucha una palabra (o letra en el Nivel I) y elígela entre 3. Cada ronda gana un objeto.
  function earnTool(L, m, g) {
    const unit = g.unit;
    const kind = soundKind(unit);
    let pool = unit === "word" ? App.picker.words(m.id, 10).map(function (e) { return e.w; }) : App.picker.lettersWithReview(m.id, 3);
    if (pool.length < 2) pool = ["a", "e", "i", "o", "u"];
    const rounds = App.rng.shuffle(pool).slice(0, 5);
    const stats = { hits: 0, wrong: 0, items: [], speed: "still" };
    let k = 0;
    function ask() {
      if (App.currentScreen !== "bonus") return;
      if (k >= rounds.length) return award();
      const target = rounds[k];
      const opts = App.picker.options(target, pool, 3);
      App.clear(L.stage);
      const row = App.el("div", { class: "row" });
      let first = true;
      opts.forEach(function (o) {
        const c = App.ui.tile(o, { cls: "big" + (unit === "word" ? " word" : "") });
        c.addEventListener("click", function () {
          App.audio.item(kind, o);
          if (App.lower(o) === App.lower(target)) {
            App.ui.good(c); stats.hits++; stats.items.push(o);
            App.state.bonus.streak++;
            if (first) App.progress.answered(kind + ":" + App.lower(o), true);
            k++; setTimeout(ask, 800);
          } else {
            App.ui.bounce(c); stats.wrong++; first = false; App.state.bonus.streak = 0;
          }
        });
        row.appendChild(c);
      });
      L.stage.appendChild(row);
      App.owl.setClick(function () { App.audio.item(kind, target); });
      L.instr.set(App.t(unit === "word" ? "bonus.earnThis" : "ex.auditory"), { after: function () { return App.audio.item(kind, target); } });
    }
    function award() {
      const pending = App.TOOLS.filter(function (t) { return App.state.tools.indexOf(t.id) < 0; });
      const tool = pending.length ? App.rng.pick(pending.filter(function (t) { return t.level === m.level; }).concat(pending).slice(0, 3)) : null;
      if (tool) { App.state.tools.push(tool.id); App.save(); }
      const text = tool ? App.t("bonus.toolWon", { name: tool.name || tool.id }) : App.t("bonus.allToolsWon");
      App.ui.celebrate(text, { image: tool ? (App.WORD_IMAGES[tool.id] || App.WORD_IMAGE_PLACEHOLDER) : App.ICONS.star, hold: 900 })
        .then(function () { endRound(L, m, g, stats); });
    }
    ask();
  }
})();
