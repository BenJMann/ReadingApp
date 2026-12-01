# Entrenamiento en códigos secretos

An offline Spanish reading app (phonics method, wizard theme, dark mode), built from the
"2026 reading app prompt" spreadsheet. Levels I–VII are complete. Levels VIII–X are hidden.

## Run it
Open `index.html` in Chrome or Firefox by double-clicking it. It needs no internet, no server and no install.
Progress is saved in the browser. Use **Exportar progreso** / **Importar progreso** on the home
screen to back it up to a file. This matters because browser storage on `file://` is tied to the folder path.

## Edit content (no code changes needed)
| What | File |
|---|---|
| Every on-screen and spoken phrase | `content/strings.js` |
| Words and syllable splits per mission (generated from the sheet) | `content/words.js` |
| Levels, missions, letters, syllables, flame ratings, pictures | `content/levels.js`, `content/missions/*.js` |
| Exercise settings (repetitions, words per run…) | `content/exercises.js` |
| Bonus games (targets, boxes, difficulty) | `content/bonusGames.js` |
| Badges, rewards, inventory tools, prizes, avatar options | `content/badges.js`, `rewards.js`, `tools.js`, `prizes.js`, `avatar.js` |
| Art (owl, wizard, word pictures, colouring pictures) | `content/images/*.js`, `content/pictures/pictures.js` |
| Recorded sounds | `content/audioManifest.js` + `audio/` |

After editing, run `node tools/check_content.js` to catch mistakes. It checks for repeated pictures,
broken syllable splits, flame rules and missing images.

## Sounds: please read
Letter sounds must be **recorded by a person**. The browser voice says letter *names*
("eme"), which the method forbids. Until a sound is recorded:
- the vowels, syllables, words and instructions use the laptop's Spanish voice (Latin American es-419 / es-MX / es-US first,
  otherwise any Spanish voice). If the laptop has no Spanish voice, the browser reads with an English accent: install one
  (Windows: Settings → Time & language → Speech → Add voices; Mac: Accessibility → Spoken Content → Manage Voices).
  The TEST panel in `testing.html` shows which voice is in use;
- m, s, l, n, f and j use a stretched spelling ("mmm") defined in `content/letters.js`. Listen to these, and
  if the voice says the letter name instead, set that letter's `ttsFallback` to `null`;
- the other consonants show "Sonido pendiente de grabar".

To record, open `tools/grabadora.html`, record each letter and syllable, move the downloaded files
into `audio/letters/` and `audio/syllables/`, and paste the generated list into `content/audioManifest.js`.

## Provisional choices (the spreadsheet left these open)
- **Gana un objeto**: hear a word, pick it from 3, five times. Each round awards an inventory tool.
- **Tools vs rewards**: a tool (word picture) is earned at each phase, and a reward (wizard/owl item) at each mission.
- **Bonus-game flames** are fixed per game.
- Not built yet: the phrase/sentence exercises and Levels VIII–X (FUTURE WORK in the sheet). A TTS audio
  script is also not built; the app already plays pre-generated phrase audio with word timings if added to the manifest.

## Testing
Open `testing.html`. It is the same app with a **TEST** panel on the right (click the red tab to hide it):
- jump to any level, mission, phase and exercise (or step with Prev / Next), the level intro, the bonus games, and every other screen;
- **Finish this exercise** runs the real end-of-exercise flow; **Set progress to just before this exercise** lets you reach a phase, mission or level celebration in one click;
- **Unlock everything** (on by default) can be turned off to see the locks as the player will;
- **Give all…** fills the trophies, avatar options and gallery; **Reset test progress** starts over.

Test progress is saved separately, so it never changes the real progress in `index.html`. A reload returns to the same screen.
If you add a script to `index.html`, add it to `testing.html` too (`node tools/check_content.js` warns if they differ).
`index.html?dev=1&go=mission&m=L2M1&p=letras&ex=02` still works as a quick shortcut.
