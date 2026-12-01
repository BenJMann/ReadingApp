// content/audioManifest.js — qué grabaciones existen en la carpeta audio/.
// Cuando grabes un sonido con tools/grabadora.html, pon el archivo en su carpeta
// y añade aquí el elemento tal como se escribe ("m", "ñ", "que"). Lo que no esté aquí usa
// la voz del navegador (y las consonantes sin grabar muestran "sonido pendiente de grabar").
// En los nombres de archivo la ñ se escribe "nn" y las tildes como "a_" (la grabadora ya lo hace).
//  letters:   audio/letters/<letra>.<ext>     (ñ -> audio/letters/nn.<ext>)
//  syllables: audio/syllables/<sílaba>.<ext>
//  words:     audio/words/<palabra>.<ext>
//  phrases:   frases pregeneradas: "texto exacto": { file: "x.mp3", timings: [ms de cada palabra] }
window.App = window.App || {};

App.AUDIO_MANIFEST = {
  // Tipo de archivo de las grabaciones: "webm" (lo que guarda la grabadora) o "mp3".
  ext: "webm",
  letters: [],
  syllables: [],
  words: [],
  phrases: {},
};
