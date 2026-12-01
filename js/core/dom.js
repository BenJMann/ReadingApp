// js/core/dom.js — pequeñas ayudas para crear elementos y formatear texto.
window.App = window.App || {};

// App.el("div", {class: "x", onclick: fn}, [hijos...])
App.el = function (tag, attrs, children) {
  const node = document.createElement(tag);
  attrs = attrs || {};
  for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k === "text") node.textContent = v;
    else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? "" : v);
  }
  [].concat(children || []).forEach(function (c) {
    if (c == null || c === false) return;
    node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  });
  return node;
};

// Crea un nodo a partir de una cadena SVG.
App.svg = function (markup, cls) {
  const wrap = document.createElement("span");
  wrap.className = "icon" + (cls ? " " + cls : "");
  wrap.innerHTML = markup || "";
  return wrap;
};

App.icon = function (name, cls) {
  return App.svg((App.ICONS && App.ICONS[name]) || "", cls);
};

App.escape = function (s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
};

// Texto de un elemento de aprendizaje (letra, sílaba o palabra).
// Una "a" minúscula sola se muestra con sus dos formas: a (dos pisos) y a (un piso).
// plain = true: solo una forma (por ejemplo, al deletrear una palabra).
App.itemHTML = function (text, plain) {
  if (text === "a" && !plain) return 'a<span class="a-alt">a</span>';
  // En gue, gui, que, qui la "u" es una invitada especial (no suena): se marca.
  return App.escape(text).replace(/([gGqQ])([uU])([eEiIéÉíÍ])/g, '$1<span class="guest">$2</span>$3');
};

// Mayúscula de un elemento: "ll" -> "LL", "ma" -> "MA".
App.upper = function (s) { return s.toLocaleUpperCase("es"); };
App.lower = function (s) { return s.toLocaleLowerCase("es"); };

App.clear = function (node) { while (node.firstChild) node.removeChild(node.firstChild); return node; };

App.wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
