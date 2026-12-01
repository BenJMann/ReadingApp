// js/core/audio.js — todo el sonido de la app.
//  - Sonidos de letras, sílabas y palabras: primero un archivo grabado (content/audioManifest.js);
//    si no existe, la voz del navegador en español latinoamericano.
//  - Las letras consonantes NUNCA pasan por la voz del navegador (diría el nombre: "eme").
//    Solo se usa content/letters.js -> ttsFallback, si existe.
//  - Instrucciones y frases: archivo pregenerado si existe; si no, voz del navegador.
//  - Campana, rebote y chispas: se sintetizan aquí (no necesitan archivos).
window.App = window.App || {};

(function () {
  // Voces preferidas (español latinoamericano); si no hay, cualquier voz en español.
  const VOICE_LANGS = ["es-419", "es-MX", "es-US"];
  let ctx = null;
  let voice = null;
  let current = null;        // { audio | utterance, timers }
  let token = 0;

  function pickVoice() {
    if (!window.speechSynthesis) return;
    const voices = speechSynthesis.getVoices();
    const langOf = function (x) { return x.lang.replace("_", "-").toLowerCase(); };
    for (const lang of VOICE_LANGS) {
      const v = voices.find(function (x) { return langOf(x) === lang.toLowerCase(); });
      if (v) { voice = v; return; }
    }
    // Cualquier otra voz en español (es-ES, es-AR, "es"…): mejor que una voz en inglés.
    voice = voices.find(function (x) { return langOf(x) === "es" || langOf(x).indexOf("es-") === 0; }) || null;
  }
  if (window.speechSynthesis) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }

  function stop() {
    token++;
    if (current) {
      if (current.audio) { current.audio.pause(); }
      (current.timers || []).forEach(clearTimeout);
      current = null;
    }
    if (window.speechSynthesis) speechSynthesis.cancel();
  }

  function playFile(src, onWord, timings) {
    return new Promise(function (resolve) {
      const audio = new Audio(src);
      const my = ++token;
      current = { audio: audio, timers: [] };
      if (onWord && timings) {
        timings.forEach(function (ms, i) {
          current.timers.push(setTimeout(function () { if (my === token) onWord(i); }, ms));
        });
      }
      audio.onended = function () { resolve(my === token ? true : "stopped"); };
      audio.onpause = function () { if (my !== token) resolve("stopped"); };
      audio.onerror = function () { resolve(false); };
      audio.play().catch(function () { resolve(false); });
    });
  }

  // Voz del navegador. onWord(i) marca la palabra i mientras se habla.
  function speak(text, onWord) {
    return new Promise(function (resolve) {
      if (!window.speechSynthesis) return resolve(false);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : "es-MX";
      if (voice) u.voice = voice;
      u.rate = 0.85;
      const my = ++token;
      current = { utterance: u, timers: [] };
      const words = text.split(/\s+/);
      const starts = []; let pos = 0;
      words.forEach(function (w) { const i = text.indexOf(w, pos); starts.push(i); pos = i + w.length; });
      let gotBoundary = false;
      u.onboundary = function (e) {
        if (e.name && e.name !== "word") return;
        gotBoundary = true;
        let idx = 0;
        for (let i = 0; i < starts.length; i++) if (starts[i] <= e.charIndex) idx = i;
        if (onWord && my === token) onWord(idx);
      };
      u.onstart = function () {
        // Si la voz no avisa de cada palabra, estimamos el tiempo por longitud.
        if (!onWord) return;
        onWord(0);
        let t = 0;
        words.forEach(function (w, i) {
          if (i === 0) { t += 120 + w.length * 75; return; }
          current && current.timers.push(setTimeout(function () {
            if (!gotBoundary && my === token) onWord(i);
          }, t));
          t += 120 + w.length * 75;
        });
      };
      // Resultado: true = terminó, "stopped" = otro sonido lo interrumpió, false = falló.
      // Seguro: si la voz nunca avisa que terminó, seguimos igual.
      const guard = setTimeout(function () { resolve(my === token ? false : "stopped"); }, 2500 + text.length * 160);
      u.onend = function () { clearTimeout(guard); resolve(my === token ? true : "stopped"); };
      u.onerror = function (e) {
        clearTimeout(guard);
        resolve(my !== token || e.error === "interrupted" || e.error === "canceled" ? "stopped" : false);
      };
      speechSynthesis.speak(u);
    });
  }

  function manifest() { return App.AUDIO_MANIFEST || { ext: "webm", letters: [], syllables: [], words: [], phrases: {} }; }

  App.audio = {
    onPending: null,   // la interfaz muestra "sonido pendiente de grabar"

    unlock: function () {
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
      } catch (e) { ctx = null; }
      pickVoice();
    },

    stop: stop,

    // Voz del navegador en uso (null = no hay ninguna voz en español en este equipo).
    voiceInfo: function () { return voice ? voice.name + " (" + voice.lang + ")" : null; },

    // Frase o instrucción. Devuelve promesa al terminar.
    say: function (text, onWord) {
      stop();
      const p = manifest().phrases[text];
      if (p) return playFile("audio/phrases/" + p.file, onWord, p.timings).then(function (ok) {
        return ok || speak(text, onWord);
      });
      return speak(text, onWord);
    },

    // Sonido de un elemento: kind = "letter" | "syl" | "word"
    item: function (kind, value) {
      stop();
      const v = App.lower(value);
      const m = manifest();
      const listName = kind === "letter" ? "letters" : kind === "syl" ? "syllables" : "words";
      const folder = kind === "letter" ? "letters" : kind === "syl" ? "syllables" : "words";
      if ((m[listName] || []).indexOf(v) >= 0) {
        return playFile("audio/" + folder + "/" + App.audio.fileName(v) + "." + (m.ext || "mp3")).then(function (ok) {
          return ok || App.audio.itemFallback(kind, v);
        });
      }
      return App.audio.itemFallback(kind, v);
    },

    itemFallback: function (kind, v) {
      if (kind === "letter") {
        const info = App.LETTERS[v];
        if (info && info.vowel) return speak(v);
        if (info && info.ttsFallback) return speak(info.ttsFallback);
        if (App.audio.onPending) App.audio.onPending(v);
        return Promise.resolve(false);
      }
      return speak(v);
    },

    // Nombre de archivo seguro: "ñ" -> "enie", "que" -> "que".
    fileName: function (v) {
      return v.normalize("NFC").replace(/ñ/g, "nn").replace(/[áéíóú]/g, function (c) {
        return { "á": "a_", "é": "e_", "í": "i_", "ó": "o_", "ú": "u_" }[c];
      });
    },

    // ---------- efectos sintetizados ----------
    sfx: function (name) {
      if (!ctx) return;
      const now = ctx.currentTime;
      function tone(freq, start, dur, type, gain, freqEnd) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || "sine";
        o.frequency.setValueAtTime(freq, now + start);
        if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, now + start + dur);
        g.gain.setValueAtTime(0.0001, now + start);
        g.gain.exponentialRampToValueAtTime(gain || 0.25, now + start + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        o.connect(g).connect(ctx.destination);
        o.start(now + start); o.stop(now + start + dur + 0.05);
      }
      if (name === "bell") {             // campana de acierto
        tone(1318, 0, 0.9, "sine", 0.22);
        tone(2637, 0, 0.6, "sine", 0.08);
        tone(1760, 0.08, 0.8, "sine", 0.12);
      } else if (name === "bounce") {    // rebote juguetón (error)
        tone(330, 0, 0.14, "triangle", 0.25, 180);
        tone(260, 0.15, 0.18, "triangle", 0.22, 420);
      } else if (name === "sparkle") {   // recompensa / celebración
        [1046, 1318, 1568, 2093].forEach(function (f, i) { tone(f, i * 0.07, 0.35, "sine", 0.14); });
      } else if (name === "pop") {
        tone(600, 0, 0.08, "square", 0.08, 900);
      } else if (name === "whoosh") {
        tone(200, 0, 0.35, "sawtooth", 0.04, 900);
      }
    },
  };
})();
