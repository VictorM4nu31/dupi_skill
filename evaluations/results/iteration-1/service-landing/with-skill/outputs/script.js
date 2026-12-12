// Trazo (demo): mejoras progresivas. La página funciona igual sin JavaScript:
// la navegación son anclas y el contacto es un enlace mailto.
(function () {
  "use strict";

  // Año actual en el pie (el HTML ya trae un valor por defecto).
  var yearEl = document.getElementById("anio");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Marca el enlace de navegación correspondiente a la sección visible.
  var links = document.querySelectorAll("[data-nav]");
  if (!("IntersectionObserver" in window) || !links.length) return;

  var linkById = {};
  links.forEach(function (link) {
    linkById[link.getAttribute("data-nav")] = link;
  });

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute("data-nav") === id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var sections = ["servicio", "entregables", "proceso", "contacto"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach(function (section) { observer.observe(section); });
})();
