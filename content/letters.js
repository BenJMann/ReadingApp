// content/letters.js
// Letras que usa la app.
//  vowel: true      -> es vocal (otro color en el teclado; la voz del navegador puede decirla)
//  ttsFallback      -> SOLO mientras no exista la grabación (audio/letters/<letra>.mp3).
//                      Para consonantes que se pueden alargar ("mmm"). Si la voz del navegador
//                      dice el NOMBRE de la letra ("eme"), borra el valor (pon null).
//                      Las consonantes sin ttsFallback muestran "sonido pendiente de grabar".
//  "v" y "b" son gemelos de sonido: nunca aparecen juntos como opciones (ver js/core/picker.js).
window.App = window.App || {};

App.LETTERS = {
  a: { vowel: true }, e: { vowel: true }, i: { vowel: true }, o: { vowel: true }, u: { vowel: true },
  m: { ttsFallback: "mmm" },
  p: { ttsFallback: null },
  s: { ttsFallback: "sss" },
  l: { ttsFallback: "lll" },
  t: { ttsFallback: null },
  d: { ttsFallback: null },
  f: { ttsFallback: "fff" },
  n: { ttsFallback: "nnn" },
  "ñ": { ttsFallback: null },
  r: { ttsFallback: null },
  rr: { ttsFallback: null },
  v: { ttsFallback: null },
  b: { ttsFallback: null },
  g: { ttsFallback: null },
  j: { ttsFallback: "jjj" },
  c: { ttsFallback: null },
  q: { ttsFallback: null },
  ll: { ttsFallback: null },
  ch: { ttsFallback: null },
};
