// content/missions/L2_L7.js — Niveles II a VII.
// Cada misión tiene 3 fases: letras (01–07), sílabas (08–14) y palabras (15–17).
//  letters:   consonantes nuevas
//  syllables: sílabas nuevas (consonante + vocal), en el orden en que se presentan
//  note:      nota que dice el búho al presentar las letras y sílabas (content/strings.js -> ex)
//  pictures:  dibujos para colorear (07 = letras, 14 = sílabas). Nunca se repiten.
//  Las palabras de cada misión están en content/words.js.

function mission(id, level, title, letters, syllables, pictures, extra) {
  App.MISSIONS[id] = Object.assign({
    id: id, level: level, title: title, letters: letters, syllables: syllables,
    phases: App.STANDARD_PHASES(), pictures: pictures,
    bonusGames: [id + "_broom", id + "_sort", id + "_earn"],
  }, extra || {});
}

// ---- Nivel II: m, p, s, l ----
mission("L2M1", "L2", "Misión 1", ["m", "p"], App.cv("m").concat(App.cv("p")),
  { "07": "pic_buho", "14": "pic_pocion" });
mission("L2M2", "L2", "Misión 2", ["s", "l"], App.cv("s").concat(App.cv("l")),
  { "07": "pic_bosque", "14": "pic_montana" });

// ---- Nivel III: t, d, f, n, ñ ----
mission("L3M1", "L3", "Misión 1", ["t", "d"], App.cv("t").concat(App.cv("d")),
  { "07": "pic_escoba", "14": "pic_criatura" });
mission("L3M2", "L3", "Misión 2", ["f"], App.cv("f"),
  { "07": "pic_sombrero", "14": "pic_libro" });
mission("L3M3", "L3", "Misión 3", ["n", "ñ"], App.cv("n").concat(App.cv("ñ")),
  { "07": "pic_lago", "14": "pic_vela" });

// ---- Nivel IV: r, rr, v, b ----
// r: al inicio de palabra, sonido fuerte; en medio, suave. rr: solo en medio, sonido fuerte.
mission("L4M1", "L4", "Misión 1", ["r", "rr"], App.cv("r").concat(App.cv("rr")),
  { "07": "pic_bola", "14": "pic_caldero" }, { note: "rRule" });
mission("L4M2", "L4", "Misión 2", ["v", "b"], App.cv("v").concat(App.cv("b")),
  { "07": "pic_varita", "14": "pic_farol" });

// ---- Nivel V: g (gue/gui), j ----
// Sonido suave de g: ga, gue, gui, go, gu. La "u" es una invitada especial.
mission("L5M1", "L5", "Misión 1", ["g"], ["ga", "gue", "gui", "go", "gu"],
  { "07": "pic_casa", "14": "pic_puente" }, { note: "specialGuest" });
mission("L5M2", "L5", "Misión 2", ["j"], App.cv("j"),
  { "07": "pic_barca", "14": "pic_arbol" });

// ---- Nivel VI: c, q (que/qui) ----
// Sonido /k/: ca, que, qui, co, cu. La "u" es una invitada especial.
mission("L6M1", "L6", "Misión 1", ["c", "q"], ["ca", "que", "qui", "co", "cu"],
  { "07": "pic_escudo", "14": "pic_llave" }, { note: "specialGuest" });

// ---- Nivel VII: ll, ch ----
mission("L7M1", "L7", "Misión 1", ["ll"], App.cv("ll"),
  { "07": "pic_gato", "14": "pic_cofre" });
mission("L7M2", "L7", "Misión 2", ["ch"], App.cv("ch"),
  { "07": "pic_castillo", "14": "pic_estrellas" });
