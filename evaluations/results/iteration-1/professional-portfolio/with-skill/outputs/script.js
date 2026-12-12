// Mejora progresiva: sin JS, todo el contenido sigue visible y legible.
(function () {
  "use strict";

  // 1) Resaltado de capas en el diagrama del Caso 1 (botones nativos: Tab + Enter/Espacio).
  var spread = document.querySelector(".spread");
  var note = document.getElementById("nota-caso1");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".layers button"));
  var notes = {
    narracion: "Narración resaltada: la columna que se lee de principio a fin.",
    citas: "Citas resaltadas: la voz textual, siempre en la misma posición para localizarla.",
    notas: "Notas de contexto resaltadas: datos y aclaraciones al margen, sin interrumpir la narración."
  };

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var layer = button.getAttribute("data-layer");
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      });
      if (spread) spread.setAttribute("data-active-layer", layer);
      if (note && notes[layer]) note.textContent = notes[layer];
    });
  });

  // 2) Marca la sección visible en la navegación principal (no bloquea el foco del teclado).
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (section) { observer.observe(section); });
  }
})();
