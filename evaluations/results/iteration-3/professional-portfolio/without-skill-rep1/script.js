// Copiar el correo de demostración y marcar la sección actual en la navegación.
// Todo el contenido funciona sin JavaScript; esto solo lo mejora.
(function () {
  "use strict";

  var copyBtn = document.getElementById("copy-email");
  var feedback = document.getElementById("copy-feedback");
  var email = "mara@portfolio.example";

  if (copyBtn && feedback) {
    copyBtn.addEventListener("click", function () {
      function done(ok) {
        feedback.textContent = ok
          ? "Dirección copiada: " + email + " (es una dirección de demostración)"
          : "Copia manual: " + email;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { done(true); },
          function () { done(false); }
        );
      } else {
        // Respaldo para contextos sin portapapeles del navegador.
        var ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        done(ok);
      }
    });
  }

  // Resalta en el menú la sección visible (decorativo; no afecta al teclado).
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var link = map[entry.target.id];
          if (link) link.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
})();
