// tools/check_content.js — revisa el contenido editable. Uso: node tools/check_content.js
// No cambia nada: solo muestra avisos.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const files = [
  "content/strings.js", "content/letters.js", "content/words.js", "content/exercises.js", "content/levels.js",
  "content/missions/L1.js", "content/missions/L2_L7.js", "content/bonusGames.js", "content/badges.js",
  "content/rewards.js", "content/tools.js", "content/prizes.js", "content/avatar.js",
  "content/images/icons.js", "content/images/characters.js", "content/images/words.js",
  "content/pictures/pictures.js", "content/audioManifest.js",
];
const sandbox = { window: {} };
sandbox.App = sandbox.window.App = {};
vm.createContext(sandbox);
files.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sandbox, { filename: f }); });
const App = sandbox.App;

let warnings = 0;
function warn(msg) { warnings++; console.log("  ! " + msg); }
function section(t) { console.log("\n== " + t + " =="); }
const strip = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "ñ"); };

const order = [];
App.LEVELS.forEach(function (l) { l.missions.forEach(function (m) { order.push(m); }); });

section("Misiones y llamas");
order.forEach(function (id) {
  const m = App.MISSIONS[id];
  if (!m) return warn("Falta la misión " + id);
  m.phases.forEach(function (p) {
    if (!p.exercises.length) warn(id + "/" + p.id + ": fase sin ejercicios");
    const first = p.exercises[0];
    if (first && first.flames > 2 && !m.review) warn(id + "/" + p.id + ": el primer ejercicio debería tener 1 o 2 llamas");
    p.exercises.forEach(function (e) { if (!App.EXERCISES[e.ex]) warn(id + ": ejercicio desconocido " + e.ex); });
  });
  const lastPhase = m.phases[m.phases.length - 1];
  const last = lastPhase.exercises[lastPhase.exercises.length - 1];
  if (last.flames !== 5) warn(id + ": la misión debería terminar con un ejercicio Legendario (5 llamas)");
  (m.bonusGames || []).forEach(function (b) { if (!App.BONUS_GAMES.find(function (g) { return g.id === b; })) warn(id + ": falta el juego extra " + b); });
});

section("Dibujos para colorear");
const usedPics = {};
order.forEach(function (id) {
  const m = App.MISSIONS[id];
  m.phases.forEach(function (p) {
    p.exercises.forEach(function (e) {
      if (App.EXERCISES[e.ex].engine !== "color") return;
      const pic = (m.pictures || {})[e.ex];
      if (!pic || !App.PICTURES[pic]) return warn(id + " ejercicio " + e.ex + ": falta el dibujo " + pic);
      if (usedPics[pic]) warn("El dibujo " + pic + " se repite (" + usedPics[pic] + " y " + id + ")");
      usedPics[pic] = id;
      const n = App.PICTURES[pic].regions.length;
      if (n < 6 || n > 14) warn(pic + ": tiene " + n + " zonas (debería tener entre 6 y 14)");
    });
  });
});
console.log("  " + Object.keys(usedPics).length + " dibujos en uso, " + Object.keys(App.PICTURES).length + " definidos.");

section("Palabras");
const learned = {};
let acc = "aeiou";
order.forEach(function (id) {
  acc += (App.MISSIONS[id].letters || []).join("");
  learned[id] = acc;
});
Object.keys(App.WORDS).forEach(function (id) {
  if (!App.MISSIONS[id]) return warn("words.js: misión desconocida " + id);
  const all = App.WORDS[id].main.concat(App.WORDS[id].extra);
  const notYet = [];
  all.forEach(function (e) {
    if (e.syl.join("") !== e.w) warn(id + ": la división \"" + e.syl.join("-") + "\" no forma \"" + e.w + "\"");
    if (!strip(e.w).split("").every(function (c) { return learned[id].indexOf(c) >= 0; })) notYet.push(e.w);
  });
  if (notYet.length) console.log("  " + id + ": no se usan aún (tienen letras de misiones futuras): " + notYet.join(", "));
  if (!App.WORDS[id].main.length) console.log("  " + id + ": no tiene palabras principales; se usan las extra.");
  const withImg = all.filter(function (e) { return App.WORD_IMAGES[e.w.toLowerCase()] && notYet.indexOf(e.w) < 0; });
  if (withImg.length < App.EXERCISES["15"].wordsPerRun) warn(id + ": solo " + withImg.length + " palabras con dibujo para el ejercicio 15");
});
// Palabras que en español llevan tilde y en la hoja aparecen sin ella.
const ACCENTS = { menu: "menú", telefono: "teléfono", mani: "maní", sofa: "sofá", domino: "dominó", rubi: "rubí" };
Object.keys(App.WORDS).forEach(function (id) {
  App.WORDS[id].main.concat(App.WORDS[id].extra).forEach(function (e) {
    if (ACCENTS[e.w.toLowerCase()]) console.log("  " + id + ": \"" + e.w + "\" se escribe \"" + ACCENTS[e.w.toLowerCase()] + "\"");
  });
});

section("Recompensas, herramientas e insignias");
const phases = order.reduce(function (n, id) { return n + App.MISSIONS[id].phases.length; }, 0);
if (App.TOOLS.length !== phases) warn("Hay " + App.TOOLS.length + " herramientas y " + phases + " fases (deberían ser iguales)");
if (App.REWARDS.length !== order.length) warn("Hay " + App.REWARDS.length + " recompensas y " + order.length + " misiones (deberían ser iguales)");
App.TOOLS.forEach(function (t) { if (!App.WORD_IMAGES[t.id]) warn("La herramienta " + t.id + " no tiene dibujo"); });
App.REWARDS.forEach(function (r) {
  const ok = r.kind === "robe" ? App.AVATAR.robes.some(function (x) { return x.id === r.id; })
    : r.kind === "hat" ? App.ART.hats[r.id] != null : r.kind === "tool" ? App.ART.tools[r.id] != null : App.ART.owlAcc[r.id] != null;
  if (!ok) warn("La recompensa " + r.id + " no tiene dibujo");
});
App.LEVELS.filter(function (l) { return !l.hidden; }).forEach(function (l) {
  if (!App.BADGES.find(function (b) { return b.level === l.id; })) warn("El nivel " + l.id + " no tiene insignia");
});

section("Sonidos");
const missing = [];
order.forEach(function (id) {
  (App.MISSIONS[id].letters || []).forEach(function (l) {
    const info = App.LETTERS[l];
    if (!info) return warn("letters.js: falta la letra " + l);
    if (!info.vowel && (App.AUDIO_MANIFEST.letters || []).indexOf(l) < 0 && missing.indexOf(l) < 0) missing.push(l);
  });
});
if (missing.length) console.log("  Consonantes sin grabar (usa tools/grabadora.html): " + missing.join(", "));

section("testing.html");
const scriptsOf = function (f) { return (fs.readFileSync(path.join(root, f), "utf8").match(/<script src="[^"]+"/g) || []).join("\n"); };
if (scriptsOf("index.html") !== scriptsOf("testing.html")) warn("testing.html no carga los mismos scripts que index.html (mismo orden)");

console.log("\n" + (warnings ? warnings + " aviso(s)." : "Todo bien."));
