// content/images/icons.js — iconos de interfaz (SVG simples, estilo bloques).
// Usan currentColor para tomar el color del botón. Se pueden reemplazar.
window.App = window.App || {};

(function () {
  const S = function (inner) {
    return '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' + inner + "</svg>";
  };
  App.ICONS = {
    speaker: S('<path d="M8 18h8l10-8v28l-10-8H8z" fill="currentColor"/><path d="M32 17c3 3 3 11 0 14M37 12c6 6 6 18 0 24"/>'),
    close: S('<path d="M12 12l24 24M36 12L12 36"/>'),
    check: S('<path d="M9 25l10 10 20-22"/>'),
    lock: S('<rect x="10" y="22" width="28" height="20" rx="2" fill="currentColor"/><path d="M16 22v-6a8 8 0 0 1 16 0v6"/>'),
    star: '<svg viewBox="0 0 48 48"><path d="M24 4l6 13 14 2-10 10 3 15-13-7-13 7 3-15L4 19l14-2z" fill="#e3c27a" stroke="#141820" stroke-width="3" stroke-linejoin="round"/></svg>',
    flameFull: '<svg viewBox="0 0 40 48"><path d="M20 4l8 12 6-4 2 16c0 10-7 16-16 16S4 38 4 28l4-12 6 4z" fill="currentColor" stroke="#141820" stroke-width="3" stroke-linejoin="round"/><path d="M20 26l5 7c0 4-2 7-5 7s-5-3-5-7z" fill="#ebe7dc" opacity=".55"/></svg>',
    flameEmpty: '<svg viewBox="0 0 40 48"><path d="M20 4l8 12 6-4 2 16c0 10-7 16-16 16S4 38 4 28l4-12 6 4z" fill="none" stroke="#7d8494" stroke-width="3" stroke-dasharray="5 4" stroke-linejoin="round"/></svg>',
    blockFull: '<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="3" fill="#78a872" stroke="#141820" stroke-width="3"/><path d="M11 21l6 6 12-14" fill="none" stroke="#142012" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    blockEmpty: '<svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="3" fill="none" stroke="#a3abbb" stroke-width="3" stroke-dasharray="6 4"/></svg>',
    home: S('<path d="M6 24L24 8l18 16"/><path d="M12 20v20h24V20" fill="currentColor" fill-opacity=".25"/><rect x="20" y="28" width="8" height="12"/>'),
    gallery: S('<rect x="6" y="9" width="36" height="30" rx="2"/><path d="M6 33l11-11 9 9 6-6 10 10"/><circle cx="33" cy="17" r="3" fill="currentColor"/>'),
    trophy: S('<path d="M14 7h20v10a10 10 0 0 1-20 0z" fill="currentColor" fill-opacity=".3"/><path d="M14 11H7c0 7 4 10 8 10M34 11h7c0 7-4 10-8 10M24 27v8M16 41h16M19 35h10"/>'),
    keyboard: S('<rect x="4" y="12" width="40" height="24" rx="3"/><path d="M10 19h2M17 19h2M24 19h2M31 19h2M38 19h0M10 25h2M17 25h2M24 25h2M31 25h2M14 31h20"/>'),
    keyboardHide: S('<rect x="4" y="8" width="40" height="22" rx="3"/><path d="M10 15h2M17 15h2M24 15h2M31 15h2M14 23h20M16 37l8 6 8-6"/>'),
    case: '<svg viewBox="0 0 48 48"><text x="3" y="36" font-family="Atkinson, sans-serif" font-weight="700" font-size="28" fill="currentColor">Aa</text></svg>',
    panelOpen: S('<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M16 6v36M24 18l6 6-6 6"/>'),
    panelClose: S('<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M16 6v36M30 18l-6 6 6 6"/>'),
    broom: S('<path d="M38 6L20 26"/><path d="M20 26l-6-2-8 16 4 2 4 0 12-10z" fill="currentColor" fill-opacity=".35"/><path d="M11 33l5 3M14 28l6 4"/>'),
    box: S('<path d="M6 16l18-8 18 8v20l-18 8-18-8z" fill="currentColor" fill-opacity=".2"/><path d="M6 16l18 8 18-8M24 24v20"/>'),
    gift: S('<rect x="7" y="18" width="34" height="24" rx="2" fill="currentColor" fill-opacity=".25"/><rect x="5" y="12" width="38" height="8"/><path d="M24 12v30M24 12c-4-8-12-6-10-1 1 2 6 1 10 1zM24 12c4-8 12-6 10-1-1 2-6 1-10 1z"/>'),
    stat_energia: S('<path d="M27 4L11 27h11l-3 17 18-25H25z" fill="currentColor" fill-opacity=".35"/>'),
    stat_poder: S('<path d="M10 40L36 14"/><path d="M34 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor"/>'),
    stat_sabiduria: S('<path d="M6 10c7-2 13-1 18 4 5-5 11-6 18-4v28c-7-2-13-1-18 4-5-5-11-6-18-4z" fill="currentColor" fill-opacity=".25"/><path d="M24 14v28"/>'),
    timer: S('<circle cx="24" cy="27" r="16" fill="currentColor" fill-opacity=".2"/><path d="M24 27V17M19 5h10M24 5v6M36 13l3-3"/>'),
    wand: S('<path d="M8 40L30 18"/><path d="M34 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor"/>'),
    play: S('<path d="M15 9l24 15-24 15z" fill="currentColor"/>'),
    pause: S('<rect x="12" y="10" width="8" height="28" fill="currentColor"/><rect x="28" y="10" width="8" height="28" fill="currentColor"/>'),
    download: S('<path d="M24 6v24M14 21l10 10 10-10M8 40h32"/>'),
    upload: S('<path d="M24 32V8M14 17l10-10 10 10M8 40h32"/>'),
    exit: S('<path d="M28 8H10v32h18"/><path d="M22 24h20M35 17l7 7-7 7"/>'),
    repeat: S('<path d="M10 22a14 14 0 0 1 24-9l4 4M38 26a14 14 0 0 1-24 9l-4-4"/><path d="M38 9v8h-8M10 39v-8h8"/>'),
    list: S('<path d="M17 12h24M17 24h24M17 36h24"/><rect x="6" y="9" width="5" height="5" fill="currentColor"/><rect x="6" y="21" width="5" height="5" fill="currentColor"/><rect x="6" y="33" width="5" height="5" fill="currentColor"/>'),
    next: S('<path d="M8 24h30M28 13l11 11-11 11"/>'),
    pencil: S('<path d="M10 38l3-10 20-20 7 7-20 20z" fill="currentColor" fill-opacity=".25"/><path d="M29 12l7 7"/>'),
    pointer: '<svg viewBox="0 0 48 48"><path d="M24 44L10 22h9V4h10v18h9z" fill="#e3c27a" stroke="#141820" stroke-width="3" stroke-linejoin="round"/></svg>',
    syllables: S('<rect x="4" y="14" width="18" height="20" rx="2" fill="currentColor" fill-opacity=".25"/><rect x="26" y="14" width="18" height="20" rx="2" fill="currentColor" fill-opacity=".25"/>'),
    letters: S('<rect x="3" y="16" width="11" height="16" rx="2"/><rect x="18" y="16" width="11" height="16" rx="2"/><rect x="33" y="16" width="11" height="16" rx="2"/>'),
    eye: S('<path d="M4 24c6-10 14-14 20-14s14 4 20 14c-6 10-14 14-20 14S10 34 4 24z"/><circle cx="24" cy="24" r="6" fill="currentColor"/>'),
    picture: S('<rect x="6" y="8" width="36" height="32" rx="2"/><path d="M6 34l10-10 8 8 6-6 12 12"/><circle cx="32" cy="17" r="4" fill="currentColor"/>'),
    still: S('<rect x="10" y="10" width="28" height="28" rx="3" fill="currentColor" fill-opacity=".3"/>'),
    slow: S('<path d="M8 34h28c4 0 6-3 6-6M14 34c0-9 5-14 12-14s10 6 10 14" fill="currentColor" fill-opacity=".3"/><circle cx="40" cy="24" r="3" fill="currentColor"/><path d="M14 34v4M30 34v4"/>'),
    normal: S('<path d="M6 30c8 0 10-12 18-12s10 12 18 12" /><path d="M30 10l8 8-8 8"/>'),
    motion: S('<circle cx="24" cy="24" r="16"/><path d="M16 24h16"/>'),
    yes: S('<path d="M9 25l10 10 20-22"/>'),
    no: S('<path d="M12 12l24 24M36 12L12 36"/>'),
    gem: '<svg viewBox="0 0 48 48"><path d="M12 8h24l8 12-20 22L4 20z" fill="#7fb0c9" stroke="#141820" stroke-width="3" stroke-linejoin="round"/><path d="M4 20h40M18 8l-4 12 10 22 10-22-4-12" fill="none" stroke="#141820" stroke-width="2"/></svg>',
  };
})();
