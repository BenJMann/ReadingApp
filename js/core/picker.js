// js/core/picker.js — elige los elementos de cada ejercicio.
//  - Primero los elementos NUEVOS de la misión; luego repaso (~30%), con prioridad
//    a los marcados para repaso.
//  - Nunca pone "gemelos de sonido" (v/b, va/ba) como opciones de la misma pregunta.
//  - Solo usa palabras hechas con letras ya aprendidas.
window.App = window.App || {};

App.picker = (function () {
  const R = function () { return App.rng; };

  function strip(s) {
    return App.lower(s).normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  // Clave de sonido: "va" y "ba" suenan igual.
  function soundKey(s) { return strip(s).replace(/v/g, "b"); }
  function twins(a, b) { return App.lower(a) !== App.lower(b) && soundKey(a) === soundKey(b); }

  function uniq(arr) { return arr.filter(function (x, i) { return arr.indexOf(x) === i; }); }

  // Repaso: primero los marcados, luego al azar.
  function review(kind, candidates, n) {
    const flagged = App.progress.flagged(kind).filter(function (x) { return candidates.indexOf(x) >= 0; });
    const rest = R().shuffle(candidates.filter(function (x) { return flagged.indexOf(x) < 0; }));
    return flagged.concat(rest).slice(0, n);
  }

  // Caracteres permitidos hasta esta misión (vocales + letras aprendidas).
  function allowedChars(missionId) {
    const set = "aeiou";
    return App.content.lettersUpTo(missionId, true).join("") + set;
  }
  function wordAllowed(word, missionId) {
    const ok = allowedChars(missionId);
    return strip(word).split("").every(function (c) { return ok.indexOf(c) >= 0; });
  }

  return {
    soundKey: soundKey,
    twins: twins,
    strip: strip,
    wordAllowed: wordAllowed,

    // Letras de repaso (de misiones anteriores).
    reviewLetters: function (missionId, n) {
      const prev = App.content.lettersUpTo(missionId, false);
      const mine = App.MISSIONS[missionId].letters;
      return review("letter", prev.filter(function (l) { return mine.indexOf(l) < 0; }), n);
    },
    reviewSyllables: function (missionId, n) {
      const prev = App.content.syllablesUpTo(missionId, false);
      return review("syl", prev, n);
    },

    // Letras de la misión, completadas con repaso hasta tener al menos `min`.
    lettersWithReview: function (missionId, min, extraReview) {
      const mine = App.MISSIONS[missionId].letters.slice();
      const need = Math.max(0, min - mine.length) + (extraReview || 0);
      let rev = App.picker.reviewLetters(missionId, need + 3)
        .filter(function (r) { return !mine.some(function (m) { return twins(m, r); }); });
      if (rev.length < need) {
        // Primeras misiones: completar con vocales u otras letras conocidas.
        const all = ["a", "e", "i", "o", "u"].concat(App.content.lettersUpTo(missionId, false));
        rev = uniq(rev.concat(R().shuffle(all).filter(function (x) { return mine.indexOf(x) < 0; })));
      }
      return mine.concat(rev.slice(0, need));
    },
    syllablesWithReview: function (missionId, min, extraReview) {
      const mine = App.MISSIONS[missionId].syllables.slice();
      const need = Math.max(0, min - mine.length) + (extraReview || 0);
      const rev = App.picker.reviewSyllables(missionId, need + 3)
        .filter(function (r) { return !mine.some(function (m) { return twins(m, r); }); });
      return mine.concat(rev.slice(0, need));
    },

    // Opciones para una pregunta: el objetivo + distractores sin gemelos de sonido.
    options: function (target, pool, n) {
      const out = [target];
      R().shuffle(pool).forEach(function (p) {
        if (out.length >= n) return;
        if (out.some(function (o) { return App.lower(o) === App.lower(p) || twins(o, p); })) return;
        out.push(p);
      });
      return R().shuffle(out);
    },

    // Palabras de la misión: principales primero, luego las extra.
    // opts.image = true -> solo palabras con dibujo (si no alcanza, completa sin dibujo).
    words: function (missionId, n, opts) {
      opts = opts || {};
      const list = App.WORDS[missionId] || { main: [], extra: [] };
      const flagged = App.progress.flagged("word");
      function ok(e) { return wordAllowed(e.w, missionId); }
      function rank(arr) {
        const f = arr.filter(function (e) { return flagged.indexOf(App.lower(e.w)) >= 0; });
        return f.concat(R().shuffle(arr.filter(function (e) { return f.indexOf(e) < 0; })));
      }
      let pool = rank(list.main.filter(ok)).concat(rank(list.extra.filter(ok)));
      if (opts.image) {
        const withImg = pool.filter(function (e) { return App.WORD_IMAGES[App.lower(e.w)]; });
        pool = withImg.concat(pool.filter(function (e) { return withImg.indexOf(e) < 0; }));
      }
      const seen = {};
      pool = pool.filter(function (e) { const k = App.lower(e.w); if (seen[k]) return false; seen[k] = 1; return true; });
      return pool.slice(0, n);
    },

    // Letras para bancos de letras (ejercicio 15) y distractores.
    distractorLetters: function (missionId, exclude, n) {
      const pool = App.content.lettersUpTo(missionId, true).concat(["a", "e", "i", "o", "u"])
        .filter(function (l) { return l.length === 1 && exclude.indexOf(l) < 0; });
      return R().sample(uniq(pool), n);
    },
    distractorSyllables: function (missionId, exclude, n) {
      const pool = App.content.syllablesUpTo(missionId, true)
        .filter(function (s) { return exclude.indexOf(App.lower(s)) < 0; });
      return R().sample(uniq(pool), n);
    },
  };
})();
