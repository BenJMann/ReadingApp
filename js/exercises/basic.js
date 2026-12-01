// js/exercises/basic.js — motores: presentar (01, 08), buscar en el banco (02, 09),
// encontrar la tecla (03, 10) y emparejar por sonido (04, 11, 16).
window.App = window.App || {};
App.engines = App.engines || {};

(function () {
  const X = function () { return App.ex; };

  // ================= 01 / 08: presentar forma y sonido =================
  App.engines.present = function (ctx) {
    const items = X().missionItems(ctx);
    const isLetter = ctx.unit === "letter";
    const stage = ctx.stage;
    const ptr = X().pointer(stage);
    const clicksPer = ctx.def.clicksPerItem;

    function part1(i) {
      if (!ctx.alive()) return;
      if (i >= items.length) return part2();
      const item = items[i];
      App.clear(stage); stage.appendChild(ptr.el);
      const up = App.ui.tile(X().upper(item, ctx.unit), { cls: "big" + (isLetter && App.content.isVowel(item) ? " vowel" : "") });
      const low = App.ui.tile(item, { cls: "big" + (isLetter && App.content.isVowel(item) ? " vowel" : "") });
      const dots = X().dots(clicksPer);
      stage.appendChild(App.el("div", { class: "col" }, [App.el("div", { class: "row" }, [up, low]), dots.el]));
      let n = 0, which = 0;
      const cards = [up, low];
      function invite() { requestAnimationFrame(function () { ptr.at(cards[which]); }); }
      cards.forEach(function (c, ci) {
        c.addEventListener("click", function () {
          if (ci !== which) { ctx.sound(item); return; }
          ctx.sound(item);
          c.classList.remove("glow"); void c.offsetWidth; c.classList.add("glow");
          n++; dots.fill(n);
          which = 1 - which;
          if (n >= clicksPer) {
            ptr.hide();
            App.audio.sfx("bell");
            setTimeout(function () { part1(i + 1); }, 900);
          } else invite();
        });
      });
      ctx.setHint(function () { ctx.instr.replay(); });
      ctx.sayKey(isLetter ? "presentClick" : "presentClickSyl", { after: function () { return ctx.sound(item); } });
      invite();
    }

    function part2() {
      // Opciones: elementos de la misión (+ repaso si hay pocos). Nunca gemelos de sonido.
      let pool = isLetter ? App.picker.lettersWithReview(ctx.m.id, 2) : App.picker.syllablesWithReview(ctx.m.id, 3);
      const rounds = [];
      for (let r = 0; r < ctx.def.askRounds; r++) App.rng.shuffle(items).forEach(function (x) { rounds.push(x); });
      let k = 0;
      function ask() {
        if (!ctx.alive()) return;
        if (k >= rounds.length) { ptr.hide(); return ctx.finish(App.t("praise.presentDone")); }
        const target = rounds[k];
        const n = isLetter ? Math.min(3, pool.length) : Math.min(4, pool.length);
        const opts = App.picker.options(target, pool, n);
        App.clear(stage); stage.appendChild(ptr.el);
        const row = App.el("div", { class: "row" });
        const q = ctx.question();
        const cards = opts.map(function (o) {
          const c = X().pairCard(o, ctx.unit);
          c.addEventListener("click", function () {
            ctx.sound(o);
            if (App.lower(o) === App.lower(target)) {
              ptr.hide(); ctx.right(c, target, q.first());
              k++; setTimeout(ask, 900);
            } else {
              ctx.wrong(c);
              if (q.miss()) reveal();
            }
          });
          row.appendChild(c);
          return c;
        });
        function reveal() {
          const good = cards[opts.indexOf(target)];
          good.classList.add("reveal"); ctx.flag(target);
          ptr.hide();
          ctx.say(App.t("showAnswer"), { after: function () { return ctx.sound(target); } }).then(function () {
            k++; setTimeout(ask, 600);
          });
        }
        stage.appendChild(row);
        ctx.setHint(function () { cards[opts.indexOf(target)].classList.add("hint"); ctx.sound(target); });
        ctx.sayKey(isLetter ? "presentFind" : "presentFindSyl", { after: function () { return ctx.sound(target); } })
          .then(function () { if (ctx.alive()) ptr.hop(cards); });
      }
      ask();
    }

    if (ctx.m.note) ctx.sayKey(ctx.m.note).then(function () { part1(0); });
    else part1(0);
  };

  // ================= 02 / 09: encontrar todas en el banco =================
  App.engines.bank = function (ctx) {
    const isLetter = ctx.unit === "letter";
    const def = ctx.def;
    const ALL = "abcdefghijklmnñopqrstuvwxyz".split("");
    const level1 = ctx.m.level === "L1";

    // Qué se busca
    let targets = X().missionItems(ctx);
    if (!isLetter) {
      // Unas pocas sílabas de la misión, repartidas entre sus consonantes.
      const flagged = App.progress.flagged("syl");
      const byFirst = {};
      targets.forEach(function (s) { const k = s.replace(/[aeiou]+$/, ""); (byFirst[k] = byFirst[k] || []).push(s); });
      const groups = Object.keys(byFirst).map(function (k) {
        const g = byFirst[k];
        return g.filter(function (s) { return flagged.indexOf(s) >= 0; }).concat(App.rng.shuffle(g.filter(function (s) { return flagged.indexOf(s) < 0; })));
      });
      const pick = [];
      for (let i = 0; pick.length < def.syllablesToFind && i < 5; i++) groups.forEach(function (g) { if (g[i] && pick.length < def.syllablesToFind) pick.push(g[i]); });
      targets = pick;
    }

    // Banco de cada "forma" (way)
    function poolFor(way) {
      if (!isLetter) return App.content.syllablesUpTo(ctx.m.id, true);
      if (level1) return way === 1 ? ["a", "e", "i", "o", "u"] : ALL;
      if (way === 1) return ["a", "e", "i", "o", "u"].concat(App.content.lettersUpTo(ctx.m.id, true));
      return ALL.concat(App.content.lettersUpTo(ctx.m.id, true).filter(function (l) { return l.length > 1; }));
    }

    function buildGrids() {
      const grids = [];
      for (let way = 1; way <= def.ways; way++) {
        targets.forEach(function (t) {
          ["upper", "lower"].forEach(function (cs) {
            const show = function (x) { return cs === "upper" ? X().upper(x, ctx.unit) : x; };
            const n = def.cols * def.rows;
            const nT = App.rng.pick(def.targetsPerGrid);
            const others = poolFor(way).filter(function (x) { return App.lower(x) !== App.lower(t); });
            const cells = [];
            for (let i = 0; i < nT; i++) cells.push({ v: show(t), target: true });
            while (cells.length < n) cells.push({ v: show(App.rng.pick(others)), target: false });
            grids.push({ target: t, model: show(t), cells: App.rng.shuffle(cells) });
          });
        });
      }
      return grids;
    }

    // Juega una lista de cuadrículas. timer = {start, el} para el modo con tiempo.
    function play(grids, onDone) {
      let gi = 0;
      function next() {
        if (!ctx.alive()) return;
        if (gi >= grids.length) return onDone();
        const g = grids[gi];
        App.clear(ctx.stage);
        const model = App.ui.tile(g.model, { cls: "big model" + (isLetter && App.content.isVowel(g.target) ? " vowel" : "") });
        model.addEventListener("click", function () { ctx.sound(g.target); });
        const grid = App.el("div", { class: "bank-grid", style: { gridTemplateColumns: "repeat(" + def.cols + ", 1fr)" } });
        let left = g.cells.filter(function (c) { return c.target; }).length;
        const q = ctx.question();
        g.cells.forEach(function (c) {
          const b = App.ui.tile(c.v, { cls: "cell" });
          b.addEventListener("click", function () {
            if (b.classList.contains("found")) return;
            ctx.sound(c.v);
            if (c.target) {
              b.classList.add("found"); App.audio.sfx("bell");
              left--;
              if (left === 0) {
                App.progress.answered(ctx.itemKey(g.target), q.first());
                setTimeout(function () { gi++; next(); }, 800);
              }
            } else {
              ctx.wrong(b);
              if (q.miss() && !grid.classList.contains("revealed")) {
                grid.classList.add("revealed"); ctx.flag(g.target);
              }
            }
          });
          grid.appendChild(b);
        });
        ctx.stage.appendChild(App.el("div", { class: "bank-wrap" }, [
          App.el("div", { class: "row model-row" }, [model, timerEl || null]), grid]));
        ctx.setHint(function () { grid.classList.add("revealed"); ctx.sound(g.target); });
        ctx.sayKey(isLetter ? "bankFind" : "bankFindSyl", { after: function () { return ctx.sound(g.target); } });
      }
      next();
    }

    let timerEl = null;
    play(buildGrids(), function () { ctx.finish(App.t("praise.allFound"), def.timed ? timedOffer : null); });

    // Variación con tiempo: opcional, nunca bloquea. Solo marca personal.
    function timedOffer() {
      return App.ui.dialog({ image: App.ICONS.timer, say: App.t("timedAsk"), buttons: [
        { label: App.t("yes"), icon: "yes", value: true, primary: true },
        { label: App.t("no"), icon: "no", value: false },
      ] }).then(function (yes) {
        if (!yes || !ctx.alive()) return;
        return new Promise(function (resolve) {
          App.clear(ctx.stage);
          const startBtn = App.el("button", { class: "btn primary big-btn" }, [App.icon("timer"), App.t("timerStart")]);
          ctx.stage.appendChild(App.el("div", { class: "col" }, [startBtn]));
          ctx.say(App.t("timerStart"));
          startBtn.addEventListener("click", function () {
            const t0 = performance.now();
            timerEl = App.el("div", { class: "timer" }, [App.icon("timer"), App.el("span", { text: "0" })]);
            const tick = setInterval(function () {
              if (!ctx.alive()) return clearInterval(tick);
              timerEl.lastChild.textContent = String(Math.floor((performance.now() - t0) / 1000));
            }, 250);
            play(buildGrids(), function () {
              clearInterval(tick); timerEl = null;
              const ms = performance.now() - t0;
              const key = App.content.exKey(ctx.m.id, ctx.phaseId, ctx.ex);
              const rec = App.state.ex[key] || (App.state.ex[key] = { done: true, plays: 1 });
              const prev = rec.best;
              const secs = Math.round(ms / 1000);
              let msg = App.t("timeResult", { t: secs });
              if (prev && ms < prev) msg += " " + App.t("newRecord");
              else if (prev) msg += " " + App.t("bestTime", { t: Math.round(prev / 1000) });
              if (!prev || ms < prev) rec.best = ms;
              App.save();
              App.ui.celebrate(msg, { hold: 1200 }).then(resolve);
            });
          });
        });
      });
    }
  };

  // ================= 03 / 10: encontrar la tecla =================
  App.engines.keys = function (ctx) {
    const isLetter = ctx.unit === "letter";
    const mine = X().missionItems(ctx);
    const seq = [];
    if (isLetter) {
      for (let i = 0; i < ctx.def.reps; i++) seq.push(App.ex.randomCase(mine[i % mine.length], "letter"));
      const rev = App.picker.reviewLetters(ctx.m.id, ctx.def.reviewReps);
      rev.forEach(function (r) { seq.push(App.ex.randomCase(r, "letter")); });
    } else {
      App.rng.shuffle(mine).slice(0, ctx.def.reps).forEach(function (s) { seq.push(App.ex.randomCase(s, "syl")); });
      App.picker.reviewSyllables(ctx.m.id, ctx.def.reviewReps).forEach(function (s) { seq.push(App.ex.randomCase(s, "syl")); });
    }
    const ordered = seq.slice(0, ctx.def.reps).sort(function () { return Math.random() - 0.5; }).concat(seq.slice(ctx.def.reps));
    let k = 0;

    function next() {
      if (!ctx.alive()) return;
      if (k >= ordered.length) return ctx.finish(App.t(isLetter ? "praise.keyRight" : "praise.syllableDone"));
      const item = ordered[k];
      const chars = X().typeChars(item);
      let pos = 0;
      const q = ctx.question();
      App.clear(ctx.stage);
      const big = App.ui.tile(item, { cls: "big model" + (isLetter && App.content.isVowel(item) ? " vowel" : "") });
      big.addEventListener("click", function () { ctx.sound(item); });
      const slots = App.el("div", { class: "row slots" });
      chars.forEach(function () { slots.appendChild(App.el("div", { class: "slot" })); });
      ctx.stage.appendChild(App.el("div", { class: "col" }, [big, slots]));

      function fill(i, ok) {
        const s = slots.children[i];
        s.textContent = item.charAt(i) || chars[i];
        s.classList.add(ok ? "filled" : "revealed");
      }
      function done(first) {
        App.keyHandler = null;
        ctx.right(big, App.lower(item), first);
        k++; setTimeout(next, 800);
      }
      ctx.onKey(function (e) {
        if (e.key.length !== 1 || e.key === " ") return false;
        const c = X().normKey(e.key);
        App.kb.press(c);
        if (c === chars[pos]) {
          fill(pos, true); pos++;
          if (pos >= chars.length) done(q.first());
          else App.audio.sfx("pop");
        } else {
          ctx.wrong(slots.children[pos] || big);
          App.kb.light(chars[pos]);
          if (q.miss()) {
            ctx.flag(App.lower(item));
            for (let i = pos; i < chars.length; i++) fill(i, false);
            App.kb.light(chars.slice(pos).join(""), 2500);
            App.keyHandler = null;
            ctx.say(App.t("showAnswer")).then(function () { k++; setTimeout(next, 400); });
          }
        }
        return true;
      });
      ctx.setHint(function () { App.kb.light(chars[pos]); ctx.sound(item); });
      ctx.sayKey(isLetter ? "keyFind" : "keyFindSyl", { after: function () { return ctx.sound(item); } });
    }
    next();
  };

  // ================= 04 / 11 / 16: emparejar por sonido =================
  App.engines.auditory = function (ctx) {
    const unit = ctx.unit;
    let targets, pool;
    if (unit === "letter") {
      pool = App.picker.lettersWithReview(ctx.m.id, 3);
      targets = [];
      for (let r = 0; r < ctx.def.reps; r++) App.rng.shuffle(ctx.m.letters).forEach(function (l) { targets.push(l); });
    } else if (unit === "syl") {
      pool = App.picker.syllablesWithReview(ctx.m.id, 3, 2);
      targets = App.rng.shuffle(ctx.m.syllables);
    } else {
      const words = App.picker.words(ctx.m.id, Math.max(ctx.def.minWords, 8)).map(function (e) { return e.w; });
      pool = words;
      const main = (App.WORDS[ctx.m.id] || { main: [] }).main.filter(function (e) { return App.picker.wordAllowed(e.w, ctx.m.id); }).map(function (e) { return e.w; });
      targets = App.rng.shuffle(main.length >= ctx.def.minWords ? main : words.slice(0, ctx.def.minWords));
    }
    let k = 0;
    function ask() {
      if (!ctx.alive()) return;
      if (k >= targets.length) return ctx.finish(App.t("praise.exerciseDone"));
      const target = targets[k];
      const opts = App.picker.options(target, pool, Math.min(ctx.def.options, Math.max(2, pool.length)));
      const shown = opts.map(function (o) { return unit === "word" ? o : App.ex.randomCase(o, unit); });
      const q = ctx.question();
      App.clear(ctx.stage);
      const row = App.el("div", { class: "row" });
      const cards = shown.map(function (s, i) {
        const c = App.ui.tile(s, { cls: "big" + (unit === "word" ? " word" : "") + (unit === "letter" && App.content.isVowel(s) ? " vowel" : "") });
        c.addEventListener("click", function () {
          ctx.sound(opts[i]);
          if (App.lower(opts[i]) === App.lower(target)) {
            ctx.right(c, target, q.first());
            k++; setTimeout(ask, 900);
          } else {
            ctx.wrong(c);
            if (q.miss()) {
              const good = cards[opts.indexOf(target)];
              good.classList.add("reveal"); ctx.flag(target);
              ctx.say(App.t("showAnswer"), { after: function () { return ctx.sound(target); } })
                .then(function () { k++; setTimeout(ask, 500); });
            }
          }
        });
        row.appendChild(c);
        return c;
      });
      ctx.stage.appendChild(row);
      ctx.setHint(function () { ctx.sound(target); });
      ctx.sayKey({ letter: "auditory", syl: "auditorySyl", word: "auditoryWord" }[unit], { after: function () { return ctx.sound(target); } });
    }
    ask();
  };
})();
