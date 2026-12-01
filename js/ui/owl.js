// js/ui/owl.js — el búho que acompaña al mago. Al hacer clic repite la
// instrucción actual o, después de un error, da una pista.
window.App = window.App || {};

App.owl = (function () {
  let node = null;
  let onClick = null;

  return {
    // Crea un búho nuevo para la pantalla actual.
    create: function (size) {
      node = App.el("button", { class: "owl " + (size || ""), "aria-label": App.t("owlHelp") });
      node.appendChild(App.svg(App.ART.owl, "owl-art"));
      node.appendChild(App.svg(App.owl.accessorySvg(), "owl-acc"));
      node.addEventListener("click", function () {
        App.owl.hop();
        if (onClick) onClick();
        else if (App.ui.currentInstruction) App.ui.currentInstruction.replay();
      });
      onClick = null;
      return node;
    },
    // Accesorio del búho elegido como recompensa (si hay).
    accessorySvg: function () {
      const id = App.state.avatar.owl;
      return (id && App.ART.owlAcc[id]) || "";
    },
    setClick: function (fn) { onClick = fn; },
    talk: function (on) { if (node) node.classList.toggle("talking", !!on); },
    happy: function () {
      if (!node) return;
      node.classList.remove("happy"); void node.offsetWidth; node.classList.add("happy");
    },
    hop: function () {
      if (!node) return;
      node.classList.remove("hop"); void node.offsetWidth; node.classList.add("hop");
    },
  };
})();
