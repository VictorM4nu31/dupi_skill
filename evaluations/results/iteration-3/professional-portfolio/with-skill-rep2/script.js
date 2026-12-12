// Progresivo: la página funciona sin JS. Esto solo añade:
// 1) estado del ejemplo de ficha (nombre corto/largo) operable con teclado
// 2) marcación de la sección actual en la navegación
(function () {
  "use strict";

  var nameEl = document.querySelector("[data-ficha-name]");
  var extra = document.querySelectorAll("[data-extra-line]");
  var status = document.getElementById("ficha-status");
  var btnShort = document.getElementById("btn-ficha-corta");
  var btnLong = document.getElementById("btn-ficha-larga");

  function setFicha(mode) {
    var long = mode === "larga";
    if (nameEl) nameEl.textContent = long ? "Tomate «Corazón de la Sierra»" : "Tomate";
    extra.forEach(function (el) { el.hidden = !long; });
    if (btnLong) btnLong.setAttribute("aria-pressed", String(long));
    if (btnShort) btnShort.setAttribute("aria-pressed", String(!long));
    if (status) {
      status.textContent = long
        ? "Ficha con nombre largo: la identificación se mantiene en su posición y el espacio de notas crece."
        : "Ficha con nombre corto: la identificación ocupa el mismo lugar; el espacio de notas se acorta. Nada se desplaza.";
    }
  }
  if (btnShort) btnShort.addEventListener("click", function () { setFicha("corta"); });
  if (btnLong) btnLong.addEventListener("click", function () { setFicha("larga"); });

  // Sección actual en la nav (aria-current) sin mover el foco del usuario
  var links = document.querySelectorAll("[data-nav]");
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("data-nav")] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = byId[e.target.id];
          if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    var hero = document.getElementById("inicio");
    if (hero) io.observe(hero); // al volver arriba, byId no tiene enlace: se limpia el aria-current previo
    ["proyectos", "metodo", "contacto"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
})();
