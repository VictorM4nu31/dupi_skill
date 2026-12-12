(function () {
  "use strict";

  // Año del pie (demostración): sin dependencias.
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Copiar la dirección de demostración (feedback accesible, sin enviar nada).
  var btn = document.getElementById("btn-copy");
  var status = document.getElementById("copy-status");
  var demoMail = "mara@portfolio.example";
  if (btn && status && navigator.clipboard && navigator.clipboard.writeText) {
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(demoMail).then(function () {
        status.textContent = "Dirección de demostración copiada: " + demoMail;
      }, function () {
        status.textContent = "No se pudo copiar automáticamente. La dirección es " + demoMail + ".";
      });
    });
  } else if (btn && status) {
    btn.disabled = true;
    status.textContent = "Copia manual: " + demoMail + " (demo).";
  }

  // Nav: marcar sección visible solo como refuerzo visual; la navegación por
  // teclado (Tab/Enter) no depende de este código.
  var links = Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  }).filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var current = null;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) current = entry.target.id;
      });
      links.forEach(function (a) {
        if (a.getAttribute("href") === "#" + current) {
          a.setAttribute("aria-current", "true");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }
})();
