// content/strings.js
// TODOS los textos que se ven o se escuchan en la app están aquí.
// Puedes corregir cualquier frase sin tocar el código.
// Reglas: español latinoamericano neutro, "tú" (haz clic, escucha, elige),
// instrucciones cortas (unas 6 palabras), y NUNCA nombres de letras ("eme"):
// las letras se presentan por su sonido, así que no las escribas dentro de las frases.
// {x} se reemplaza por un valor (por ejemplo {name} = nombre del nivel).
window.App = window.App || {};

App.STRINGS = {
  appTitle: "Entrenamiento en códigos secretos",
  start: "Comenzar",
  startHint: "Haz clic para empezar.",

  // Navegación
  home: "Inicio",
  gallery: "Galería",
  trophies: "Trofeos",
  back: "Volver",
  close: "Cerrar",
  panelOpen: "Abrir panel",
  panelClose: "Cerrar panel",
  fontBigger: "Letra más grande",
  fontSmaller: "Letra más pequeña",
  exportProgress: "Exportar progreso",
  importProgress: "Importar progreso",
  exportDone: "Tu progreso está guardado en un archivo.",
  importDone: "Tu progreso se cargó.",
  importFail: "Ese archivo no sirve.",
  soundPending: "Sonido pendiente de grabar.",
  listen: "Escuchar",

  // Teclado en pantalla
  kbHide: "Ocultar teclado",
  kbShow: "Mostrar teclado",
  kbCaseUpper: "MAYÚSCULAS",
  kbCaseLower: "minúsculas",
  kbCaseBoth: "Ambas",

  // Pantalla de inicio
  chooseLevel: "Elige tu nivel.",
  levelLocked: "Nivel bloqueado.",
  levelLabel: "Nivel {num}",

  // Nuevo nivel / pergamino
  owlBringsLevel: "Nivel {num}: {name}.",
  chooseMission: "Elige una misión.",
  mission: "Misión {num}",
  missionTitle: "Misión {num}",
  phases: { main: "Misión", letras: "Fase letras", silabas: "Fase sílabas", palabras: "Fase palabras" },
  bonusTime: "¡Hora de un juego!",
  bonusButton: "Juego extra",
  missionLocked: "Misión bloqueada.",

  // Barras del mago
  stats: { energia: "Energía", poder: "Poder", sabiduria: "Sabiduría" },

  // Llamas de dificultad
  flames: {
    1: "Inofensivo",
    2: "Amistoso",
    3: "Desafiante",
    4: "Peligroso",
    5: "Legendario",
  },

  // Instrucciones de ejercicios (cortas, una idea a la vez)
  ex: {
    presentClick: "Haz clic en la letra.",
    presentClickSyl: "Haz clic en la sílaba.",
    presentFind: "Escucha y elige la letra.",
    presentFindSyl: "Escucha y elige la sílaba.",
    bankFind: "Encuentra todas iguales a esta.",
    bankFindSyl: "Encuentra todas las sílabas iguales.",
    keyFind: "Presiona esta letra en tu teclado.",
    keyFindSyl: "Escribe esta sílaba en tu teclado.",
    auditory: "Escucha y elige la letra.",
    auditorySyl: "Escucha y elige la sílaba.",
    auditoryWord: "Escucha y elige la palabra.",
    pairUpperLower: "Une la mayúscula con su minúscula.",
    pairSameLower: "Une las parejas iguales.",
    pairSameUpper: "Une las parejas iguales.",
    memory: "Encuentra las parejas escondidas.",
    memorySameUpper: "Parejas iguales en mayúscula.",
    memorySameLower: "Parejas iguales en minúscula.",
    memoryUpperLower: "Mayúscula con su minúscula.",
    color: "Toca una zona y su color.",
    wordLook: "Mira y escucha la palabra.",
    wordWand: "Toca la varita y la palabra.",
    wordSyl: "Forma la palabra con sílabas.",
    wordLetters: "Forma la palabra con letras.",
    wordType: "Escribe la palabra en tu teclado.",
    wordPicture: "Mira el dibujo y escucha.",
    rRule: "Al inicio suena fuerte. En medio, suave.",
    specialGuest: "La u es una invitada especial: no suena.",
  },

  // Retroalimentación (breve y específica)
  praise: {
    letterFound: "¡La encontraste!",
    allFound: "¡Encontraste todas!",
    keyRight: "¡Tecla correcta!",
    pair: "¡Pareja encontrada!",
    allPairs: "¡Todas las parejas unidas!",
    memoryDone: "¡Memoria de mago!",
    syllableDone: "¡Sílaba escrita!",
    wordDone: "¡Palabra formada!",
    pictureDone: "¡Dibujo completo! Va a tu galería.",
    presentDone: "¡Ya conoces estos sonidos!",
    exerciseDone: "¡Lo lograste!",
  },
  hint: "Casi. Escucha otra vez.",
  hintLook: "Mira bien y prueba otra vez.",
  showAnswer: "Esta es la respuesta. Seguimos.",
  owlHelp: "Te ayudo.",

  // Modo con tiempo
  timedAsk: "¿Jugar con tiempo?",
  yes: "Sí",
  no: "No",
  timerStart: "Empezar",
  timeResult: "Tu tiempo: {t} segundos.",
  newRecord: "¡Superaste tu marca!",
  bestTime: "Tu mejor marca: {t} segundos.",

  // Celebraciones y premios
  phaseDone: "¡Fase completa!",
  missionDone: "¡Misión completa!",
  chooseTool: "Elige una herramienta.",
  chooseReward: "Elige una recompensa.",
  toolAdded: "¡Nueva herramienta en tu inventario!",
  rewardAdded: "¡Nueva recompensa para tu mago!",
  levelDone: "¡Nivel completo!",
  badgeEarned: "¡Felicidades! Ahora eres {badge}.",
  acceptBadge: "Aceptar insignia",
  afterLevel: "¿Qué quieres hacer ahora?",
  finishSession: "Terminar sesión",
  repeatMission: "Repetir una misión",
  chooseLevelBtn: "Elegir nivel",

  // Fin de la sesión
  endSession: "Fin de la sesión",
  endSessionSay: "Fin de la sesión. ¿Qué quieres hacer?",
  endExit: "Salir",
  endRepeatPhase: "Repetir la fase",
  endRepeatExercise: "Repetir un ejercicio",
  endContinue: "Seguir",
  chooseExercise: "Elige un ejercicio.",
  goodbye: "¡Hasta pronto, mago! Ya puedes cerrar la ventana.",

  // Descanso
  restSuggest: "Llevas un buen rato. ¿Descansas un poco?",
  restYes: "Descansar",
  restNo: "Seguir",

  // Juegos extra
  bonus: {
    broom: "Escoba voladora",
    sort: "Cubos a su caja",
    earnTool: "Gana un objeto",
    catchThis: "Atrapa esta esfera.",
    sortThis: "Lleva el cubo a su caja.",
    earnThis: "Escucha y elige la palabra.",
    speed: "Velocidad",
    speeds: { still: "Quieto", slow: "Lento", normal: "Normal" },
    timed: "Con tiempo",
    reduceMotion: "Menos movimiento",
    pause: "Pausa",
    resume: "Seguir",
    play: "Jugar",
    roundDone: "¡Ronda terminada!",
    caught: "Esto atrapaste:",
    sorted: "Esto ordenaste:",
    collectible: "¡Ganaste una gema mágica!",
    prizeEarned: "¡Nuevo premio: {name}!",
    playAgain: "Jugar otra vez",
    toolWon: "¡Ganaste: {name}!",
    allToolsWon: "¡Hechizo de chispas!",
  },

  // Trofeos
  trophySections: {
    badges: "Insignias",
    rewards: "Recompensas",
    tools: "Inventario",
    prizes: "Premios",
  },
  gems: "Gemas mágicas",
  notYet: "Todavía no.",

  // Galería
  galleryEmpty: "Aquí verás tus dibujos coloreados.",

  // Mago
  avatarTitle: "Tu mago",
  avatarRobe: "Túnica",
  avatarHat: "Sombrero",
  avatarTool: "Herramienta",
  avatarReady: "Listo",
  editAvatar: "Cambiar mi mago",
};

// Texto con variables: App.t("levelLabel", {num: "II"})
App.t = function (path, vars) {
  let v = path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, App.STRINGS);
  if (v == null) return path;
  if (vars) for (const k in vars) v = v.split("{" + k + "}").join(vars[k]);
  return v;
};
