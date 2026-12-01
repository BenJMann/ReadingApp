// js/exercises/boards.js — motores: unir parejas (05, 12, 17), memoria (06, 13),
// colorear por código (07, 14) y formar palabras (15).
window.App = window.App || {};
App.engines = App.engines || {};

(function () {
  const X = function () { return App.ex; };

  // Elementos para tableros: los de la misión primero. Si hay pocos (o fillToN),
  // se completan con repaso de misiones anteriores.
  function boardItems(ctx, n, fillToN) {
    if (ctx.unit === "letter") {
      if (!fillToN && ctx.m.letters.length >= 2) return ctx.m.letters.slice(0, n);
      return App.picker.lettersWithReview(ctx.m.id, n).slice(0, n);
    }
    if (ctx.unit === "syl") {
      const mine = App.rng.shuffle(ctx.m.syllables);
      const rev = App.picker.reviewSyllables(ctx.m.id, 1);
      return mine.slice(0, n - rev.length).concat(rev).slice(0, n);
    }
    return App.picker.words(ctx.m.id, n).map(function (e) { return e.w; });
  }
  // Dos caras de una pareja según el modo.
  function faces(item, mode, unit) {
    const up = X().upper(item, unit);
    if (mode === "upperLower") return [up, item];
    if (mode === "sameUpper" || mode === "upper") return [up, up];
    return [item, item];
  }

  // ================= 05 / 12 / 17: unir parejas con clic-clic =================
  App.engines.pairs = function (ctx) {
    const parts = ctx.def.parts;
    const keyFor = { upperLower: "pairUpperLower", sameLower: "pairSameLower", sameUpper: "pairSameUpper" };
    let pi = 0;
    let used = [];
    function part() {
      if (!ctx.alive()) return;
      if (pi >= parts.length) return ctx.finish(App.t("praise.allPairs"));
      const mode = parts[pi];
      // Elementos distintos en cada parte cuando se puede.
      let items = boardItems(ctx, ctx.unit === "letter" ? 3 : 8).filter(function (x) { return used.indexOf(x) < 0; });
      if (items.length < 2) items = boardItems(ctx, 3);
      items = items.slice(0, 3);
      used = used.concat(items);
      const cards = [];
      items.forEach(function (it) { faces(it, mode, ctx.unit).forEach(function (f) { cards.push({ item: it, face: f }); }); });
      const shuffled = App.rng.shuffle(cards);

      App.clear(ctx.stage);
      const board = App.el("div", { class: "pair-board" });
      const tray = App.el("div", { class: "pair-tray" });
      ctx.stage.appendChild(App.el("div", { class: "col" }, [board, tray]));
      let sel = null, left = items.length;
      const q = ctx.question();
      const nodes = shuffled.map(function (c) {
        const t = App.ui.tile(c.face, { cls: (ctx.unit === "word" ? "word " : "") + "pair-card" + (ctx.unit === "letter" && App.content.isVowel(c.item) ? " vowel" : "") });
        t._card = c;
        t.addEventListener("click", function () {
          if (t.classList.contains("matched")) return;
          ctx.sound(c.item);
          if (!sel) { sel = t; t.classList.add("selected"); return; }
          if (sel === t) { t.classList.remove("selected"); sel = null; return; }
          const a = sel; sel = null; a.classList.remove("selected");
          if (a._card.item === c.item) match(a, t, q.first());
          else {
            ctx.wrong(t); ctx.wrong(a);
            if (q.miss()) reveal();
          }
        });
        board.appendChild(t);
        return t;
      });
      function match(a, b, first) {
        ctx.right(null, a._card.item, first);
        a.classList.add("matched"); b.classList.add("matched");
        tray.appendChild(App.el("div", { class: "pair-done" }, [a, b]));
        left--;
        if (left === 0) setTimeout(function () { pi++; part(); }, 900);
      }
      function reveal() {
        const free = nodes.filter(function (n) { return !n.classList.contains("matched"); });
        const a = free[0];
        const b = free.find(function (n) { return n !== a && n._card.item === a._card.item; });
        ctx.flag(a._card.item);
        a.classList.add("reveal"); b.classList.add("reveal");
        setTimeout(function () { a.classList.remove("reveal"); b.classList.remove("reveal"); match(a, b, false); }, 1200);
      }
      ctx.setHint(function () {
        const free = nodes.filter(function (n) { return !n.classList.contains("matched"); });
        const a = sel || free[0];
        const b = free.find(function (n) { return n !== a && n._card.item === a._card.item; });
        if (a && b) { a.classList.add("hint"); b.classList.add("hint"); setTimeout(function () { a.classList.remove("hint"); b.classList.remove("hint"); }, 1500); }
      });
      ctx.sayKey(keyFor[mode]);
    }
    part();
  };

  // ================= 06 / 13: memoria =================
  App.engines.memory = function (ctx) {
    const ways = ctx.def.ways;
    const keyFor = { upper: "memorySameUpper", lower: "memorySameLower", upperLower: "memoryUpperLower" };
    let wi = 0;
    const nPairs = ctx.m.review ? ctx.m.letters.length : ctx.def.pairs;
    function round() {
      if (!ctx.alive()) return;
      if (wi >= ways.length) return ctx.finish(App.t("praise.memoryDone"));
      const mode = ways[wi];
      const items = ctx.m.review ? ctx.m.letters.slice() : boardItems(ctx, nPairs, true);
      const cards = [];
      items.forEach(function (it) { faces(it, mode, ctx.unit).forEach(function (f) { cards.push({ item: it, face: f }); }); });
      const deck = App.rng.shuffle(cards);
      App.clear(ctx.stage);
      const cols = deck.length > 8 ? 5 : 4;
      const board = App.el("div", { class: "memory-board", style: { gridTemplateColumns: "repeat(" + cols + ", auto)" } });
      ctx.stage.appendChild(board);
      let open = [], busy = false, left = items.length;
      deck.forEach(function (c) {
        const card = App.el("button", { class: "mem-card" }, [
          App.el("div", { class: "mem-back" }, [App.icon("star")]),
          App.el("div", { class: "mem-front", html: App.itemHTML(c.face) }),
        ]);
        card._card = c;
        card.addEventListener("click", function () {
          if (busy || card.classList.contains("flipped") || card.classList.contains("gone")) return;
          card.classList.add("flipped"); ctx.sound(c.item);
          open.push(card);
          if (open.length < 2) return;
          busy = true;
          const a = open[0], b = open[1]; open = [];
          if (a._card.item === b._card.item) {
            setTimeout(function () {
              App.audio.sfx("bell");
              a.classList.add("gone"); b.classList.add("gone");
              busy = false; left--;
              if (left === 0) setTimeout(function () { wi++; round(); }, 700);
            }, 600);
          } else {
            setTimeout(function () { a.classList.remove("flipped"); b.classList.remove("flipped"); busy = false; }, 1300);
          }
        });
        board.appendChild(card);
      });
      ctx.sayKey("memory", { after: function () { return App.audio.say(App.t("ex." + keyFor[mode])); } });
    }
    round();
  };

  // ================= 07 / 14: colorear por código =================
  // Colores apagados pero claramente distintos (nunca dos parecidos seguidos).
  const PALETTE = ["#c9785f", "#5b86b0", "#d9b35c", "#9a6fb0", "#6f9e63", "#c47a9a", "#5aa6a0", "#a08060"];
  const BLANK = "#3b4458";

  App.color = {
    regionsSvg: function (pic, fills, withLabels, labels) {
      let s = '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" class="color-svg">';
      pic.regions.forEach(function (r) {
        s += '<path data-r="' + r.id + '" d="' + r.d + '" fill="' + ((fills && fills[r.id]) || BLANK) + '" stroke="#141820" stroke-width="5" stroke-linejoin="round"/>';
      });
      if (pic.decor) s += '<g stroke="#141820" fill="none" pointer-events="none">' + pic.decor + "</g>";
      if (withLabels) {
        pic.regions.forEach(function (r) {
          s += '<text class="code" data-l="' + r.id + '" x="' + r.lx + '" y="' + r.ly + '" text-anchor="middle" dominant-baseline="central">' + App.escape(labels[r.id]) + "</text>";
        });
      }
      return s + "</svg>";
    },
    finishedSvg: function (g) {
      const pic = App.PICTURES[g.pic];
      return pic ? App.color.regionsSvg(pic, g.fills, false) : "";
    },
  };

  App.engines.color = function (ctx) {
    ctx.kbHidden(true);
    const picId = (ctx.m.pictures || {})[ctx.ex];
    const pic = App.PICTURES[picId];
    // Códigos: ~70% de la misión, 1 o 2 de repaso; al menos 3 colores.
    let mine = ctx.unit === "letter" ? ctx.m.letters.slice() : App.rng.shuffle(ctx.m.syllables).slice(0, 3);
    let review = ctx.unit === "letter" ? App.picker.reviewLetters(ctx.m.id, 2) : App.picker.reviewSyllables(ctx.m.id, 1);
    if (ctx.m.review) { mine = ctx.m.letters.slice(); review = []; }
    review = review.filter(function (r) { return !mine.some(function (m) { return App.picker.twins(m, r); }); });
    if (mine.length + review.length < 3) review = review.concat(App.picker.lettersWithReview(ctx.m.id, 3).filter(function (x) { return mine.indexOf(x) < 0 && review.indexOf(x) < 0; })).slice(0, 3 - mine.length);
    if (ctx.unit === "letter" && mine.length === 1 && review.length < 2) review = App.picker.lettersWithReview(ctx.m.id, 3).slice(1, 3);
    const codes = mine.concat(review.slice(0, ctx.m.review ? 0 : 2));
    const colorOf = {};
    codes.forEach(function (c, i) { colorOf[c] = PALETTE[i % PALETTE.length]; });

    // Asignar códigos a zonas: primero todos los códigos una vez, luego ~70% misión.
    const regions = App.rng.shuffle(pic.regions);
    const assign = {}, labels = {};
    regions.forEach(function (r, i) {
      let code;
      if (i < codes.length) code = codes[i];
      else code = Math.random() < 0.7 || !review.length ? App.rng.pick(mine) : App.rng.pick(review);
      assign[r.id] = code;
      labels[r.id] = App.ex.randomCase(code, ctx.unit);
    });

    const fills = {};
    App.clear(ctx.stage);
    const picBox = App.el("div", { class: "color-pic", html: App.color.regionsSvg(pic, fills, true, labels) });
    const key = App.el("div", { class: "color-key" });
    ctx.stage.appendChild(App.el("div", { class: "color-wrap" }, [picBox, key]));
    const svg = picBox.querySelector("svg");
    let selected = null;
    const misses = {};
    const keyRows = {};
    codes.forEach(function (c) {
      const row = App.el("button", { class: "key-row" }, [
        App.el("span", { class: "swatch", style: { background: colorOf[c] } }),
        App.el("span", { class: "key-code", html: App.escape(X().upper(c, ctx.unit)) + " " + App.itemHTML(c) }),
      ]);
      row.addEventListener("click", function () {
        ctx.sound(c);
        if (!selected) return;
        const rid = selected.getAttribute("data-r");
        if (assign[rid] === c) paint(rid, misses[rid] ? false : true);
        else {
          ctx.wrong(row);
          misses[rid] = (misses[rid] || 0) + 1;
          if (misses[rid] === 2) keyRows[assign[rid]].classList.add("hint");
          if (misses[rid] >= 3) { ctx.flag(assign[rid]); paint(rid, false); }
        }
      });
      keyRows[c] = row;
      key.appendChild(row);
    });
    function paint(rid, first) {
      const path = svg.querySelector('[data-r="' + rid + '"]');
      fills[rid] = colorOf[assign[rid]];
      path.setAttribute("fill", fills[rid]);
      path.classList.remove("sel"); path.classList.add("painted");
      Object.keys(keyRows).forEach(function (k) { keyRows[k].classList.remove("hint"); });
      ctx.right(null, assign[rid], first);
      selected = null;
      if (Object.keys(fills).length === pic.regions.length) done();
    }
    svg.querySelectorAll("path[data-r]").forEach(function (path) {
      path.addEventListener("click", function () {
        const rid = path.getAttribute("data-r");
        if (fills[rid]) return;
        if (selected) selected.classList.remove("sel");
        selected = path; path.classList.add("sel");
        // Llevar la zona al frente para ver el contorno resaltado sin tapar etiquetas.
        ctx.sound(assign[rid]);
      });
    });
    // Las etiquetas también seleccionan su zona.
    svg.querySelectorAll("text[data-l]").forEach(function (t) {
      t.addEventListener("click", function () {
        const p = svg.querySelector('[data-r="' + t.getAttribute("data-l") + '"]');
        p.dispatchEvent(new MouseEvent("click"));
      });
    });
    function done() {
      picBox.classList.add("finished");
      App.state.gallery.push({ pic: picId, fills: Object.assign({}, fills), date: App.today() });
      App.save();
      setTimeout(function () { ctx.finish(App.t("praise.pictureDone")); }, 1200);
    }
    ctx.setHint(function () {
      if (selected) { const c = assign[selected.getAttribute("data-r")]; keyRows[c].classList.add("hint"); ctx.sound(c); }
      else ctx.instr.replay();
    });
    ctx.sayKey("color");
  };

  // ================= 15: formar palabras =================
  App.engines.wordBuild = function (ctx) {
    const words = App.picker.words(ctx.m.id, ctx.def.wordsPerRun, { image: true });
    let wi = 0;

    function img(word) { return App.WORD_IMAGES[App.lower(word)] || App.WORD_IMAGE_PLACEHOLDER; }

    function nextWord() {
      if (!ctx.alive()) return;
      if (wi >= words.length) return ctx.finish(App.t("praise.wordDone"));
      const entry = words[wi];
      partOne(entry).then(function () { return partTwo(entry); }).then(function () {
        if (!ctx.alive()) return;
        App.ui.celebrate(App.t("praise.wordDone")).then(function () { wi++; nextWord(); });
      });
    }

    function rowEl(icon) {
      const content = App.el("div", { class: "wb-content" });
      const r = App.el("div", { class: "wb-row" }, [App.icon(icon, "wb-icon"), content]);
      return { el: r, content: content };
    }
    function picture(entry, withWord) {
      const pic = App.el("button", { class: "wb-pic" }, [App.svg(img(entry.w), "wb-img")]);
      pic.addEventListener("click", function () { ctx.sound(entry.w, "word"); });
      return pic;
    }

    // Construir con bloques (sílabas o letras). Devuelve promesa al terminar.
    function buildRow(container, targets, distractors, kind) {
      return new Promise(function (resolve) {
        const slots = App.el("div", { class: "row slots" });
        targets.forEach(function () { slots.appendChild(App.el("div", { class: "slot wb-slot" })); });
        const bank = App.el("div", { class: "row wb-bank" });
        const tiles = App.rng.shuffle(targets.map(function (t, i) { return { v: t, idx: i }; }).concat(distractors.map(function (d) { return { v: d, idx: -1 }; })));
        let pos = 0;
        const q = ctx.question();
        tiles.forEach(function (t) {
          const b = App.ui.tile(t.v, { cls: "small", plain: true });
          b._t = t;
          b.addEventListener("click", function () {
            if (b.classList.contains("used")) return;
            ctx.sound(t.v, kind);
            if (App.lower(t.v) === App.lower(targets[pos])) place(b);
            else {
              ctx.wrong(b);
              if (q.miss()) {
                ctx.flag(container._word, "word");
                const good = Array.from(bank.children).find(function (x) { return !x.classList.contains("used") && App.lower(x._t.v) === App.lower(targets[pos]); });
                good.classList.add("reveal");
                setTimeout(function () { good.classList.remove("reveal"); place(good); }, 1000);
              }
            }
          });
          bank.appendChild(b);
        });
        function place(b) {
          b.classList.add("used");
          const s = slots.children[pos];
          s.innerHTML = App.itemHTML(targets[pos], true); s.classList.add("filled");
          App.audio.sfx("pop");
          pos++;
          if (pos >= targets.length) {
            bank.remove();
            App.audio.sfx("bell");
            setTimeout(function () { ctx.sound(container._word, "word").then(function () { resolve(q.first()); }); }, 300);
          }
        }
        container.appendChild(slots);
        container.appendChild(bank);
      });
    }

    function typeRow(container, word) {
      return new Promise(function (resolve) {
        const chars = X().typeChars(word);
        const slots = App.el("div", { class: "row slots" });
        chars.forEach(function () { slots.appendChild(App.el("div", { class: "slot wb-slot" })); });
        container.appendChild(slots);
        let pos = 0;
        const q = ctx.question();
        ctx.onKey(function (e) {
          if (e.key.length !== 1 || e.key === " ") return false;
          const c = X().normKey(e.key);
          App.kb.press(c);
          if (c === chars[pos]) {
            slots.children[pos].textContent = word.charAt(pos);
            slots.children[pos].classList.add("filled");
            pos++; App.audio.sfx("pop");
            if (pos >= chars.length) { App.keyHandler = null; App.audio.sfx("bell"); ctx.sound(word, "word").then(function () { resolve(); }); }
          } else {
            ctx.wrong(slots.children[pos]);
            App.kb.light(chars[pos]);
            if (q.miss()) {
              ctx.flag(word, "word");
              for (let i = pos; i < chars.length; i++) { slots.children[i].textContent = word.charAt(i); slots.children[i].classList.add("revealed"); }
              App.keyHandler = null;
              setTimeout(resolve, 1500);
            }
          }
          return true;
        });
        ctx.setHint(function () { App.kb.light(chars[pos]); ctx.sound(word, "word"); });
      });
    }

    function sylDistractors(entry) {
      const n = App.rng.pick([ctx.def.distractors[0], ctx.def.distractors[1]]);
      return App.picker.distractorSyllables(ctx.m.id, entry.syl.map(App.lower), n).map(function (s) {
        return entry.w[0] === entry.w[0].toUpperCase() && Math.random() < 0.2 ? App.upper(s[0]) + s.slice(1) : s;
      });
    }
    function letterDistractors(entry) {
      const n = App.rng.pick([ctx.def.distractors[0], ctx.def.distractors[1]]);
      return App.picker.distractorLetters(ctx.m.id, X().units(entry.w), n);
    }
    function lettersOf(entry) {
      // Respeta la mayúscula inicial de nombres (Fido).
      const u = X().units(entry.w);
      if (entry.w[0] !== App.lower(entry.w[0])) u[0] = X().upper(u[0], "letter");
      return u;
    }

    // Parte 1: modelo -> varita -> sílabas -> letras -> teclado
    function partOne(entry) {
      App.clear(ctx.stage);
      const wrap = App.el("div", { class: "wb" });
      wrap._word = entry.w;
      ctx.stage.appendChild(wrap);
      const ptr = X().pointer(ctx.stage);
      const r0 = rowEl("eye");
      const model = App.ui.tile(entry.w, { cls: "word wb-model" });
      model.addEventListener("click", function () { ctx.sound(entry.w, "word"); });
      r0.content.appendChild(picture(entry));
      r0.content.appendChild(model);
      wrap.appendChild(r0.el);
      return ctx.sayKey("wordLook", { after: function () { return ctx.sound(entry.w, "word"); } }).then(function () {
        if (!ctx.alive()) return;
        // Varita: tocar la varita y luego la palabra para dividirla en sílabas.
        return new Promise(function (resolve) {
          const wand = App.el("button", { class: "btn wand glowing", "aria-label": App.t("ex.wordWand") }, [App.icon("wand")]);
          r0.content.appendChild(wand);
          ptr.at(wand);
          let armed = false;
          wand.addEventListener("click", function () { armed = true; wand.classList.add("armed"); App.audio.sfx("sparkle"); ptr.at(model); });
          model.addEventListener("click", function () {
            if (!armed) return;
            armed = false; ptr.hide(); wand.remove();
            const split = App.el("div", { class: "row wb-split" });
            entry.syl.forEach(function (s) { const t = App.ui.tile(s, { cls: "small syl-block" }); t.addEventListener("click", function () { ctx.sound(s, "syl"); }); split.appendChild(t); });
            model.replaceWith(split);
            // Cada sílaba suena, de izquierda a derecha.
            let chain = Promise.resolve();
            Array.from(split.children).forEach(function (t, i) {
              chain = chain.then(function () { t.classList.add("glow"); return ctx.sound(entry.syl[i], "syl"); }).then(function () { return App.wait(250); });
            });
            chain.then(resolve);
          });
          ctx.sayKey("wordWand");
        });
      }).then(function () {
        if (!ctx.alive()) return;
        const r1 = rowEl("syllables"); wrap.appendChild(r1.el); r1.content._word = entry.w;
        ctx.sayKey("wordSyl");
        return buildRow(r1.content, entry.syl, sylDistractors(entry), "syl");
      }).then(function () {
        if (!ctx.alive()) return;
        const r2 = rowEl("letters"); wrap.appendChild(r2.el); r2.content._word = entry.w;
        ctx.sayKey("wordLetters");
        return buildRow(r2.content, lettersOf(entry), letterDistractors(entry), "letter");
      }).then(function () {
        if (!ctx.alive()) return;
        const r3 = rowEl("keyboard"); wrap.appendChild(r3.el);
        ctx.sayKey("wordType");
        return typeRow(r3.content, entry.w);
      });
    }

    // Parte 2: solo el dibujo (sin la palabra escrita)
    function partTwo(entry) {
      if (!ctx.alive()) return;
      App.clear(ctx.stage);
      const wrap = App.el("div", { class: "wb" });
      ctx.stage.appendChild(wrap);
      const r0 = rowEl("picture");
      r0.content.appendChild(picture(entry));
      wrap.appendChild(r0.el);
      return ctx.sayKey("wordPicture", { after: function () { return ctx.sound(entry.w, "word"); } }).then(function () {
        if (!ctx.alive()) return;
        const r1 = rowEl("syllables"); wrap.appendChild(r1.el); r1.content._word = entry.w;
        ctx.sayKey("wordSyl");
        return buildRow(r1.content, entry.syl, sylDistractors(entry), "syl");
      }).then(function () {
        if (!ctx.alive()) return;
        const r2 = rowEl("letters"); wrap.appendChild(r2.el); r2.content._word = entry.w;
        ctx.sayKey("wordLetters");
        return buildRow(r2.content, lettersOf(entry), letterDistractors(entry), "letter");
      }).then(function () {
        if (!ctx.alive()) return;
        const r3 = rowEl("keyboard"); wrap.appendChild(r3.el);
        ctx.sayKey("wordType");
        return typeRow(r3.content, entry.w);
      });
    }

    nextWord();
  };
})();
