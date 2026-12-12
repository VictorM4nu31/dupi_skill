// Mara Vidal — portafolio de demostración.
// Mejoras progresivas: el contenido y la navegación funcionan sin este archivo.

(function () {
  "use strict";

  // 1) Marca la sección visible en la navegación principal (aria-current).
  var navLinks = document.querySelectorAll("[data-nav]");
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("data-nav");
    var section = document.getElementById(id);
    if (section) sections.push({ link: link, section: section });
  });

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("data-nav") === id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (item) { observer.observe(item.section); });
  }

  // 2) Copiar el correo de demostración, con aviso en vivo.
  var copyButton = document.getElementById("copy-email");
  var feedback = document.getElementById("copy-feedback");
  var emailLink = document.getElementById("email-link");

  if (copyButton && feedback && emailLink) {
    copyButton.addEventListener("click", function () {
      var email = emailLink.textContent.trim();

      function anunciar(mensaje) {
        feedback.textContent = mensaje;
      }

      function copiarConInputTemporal() {
        var input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(input);
        return ok;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { anunciar("Correo copiado al portapapeles: " + email + " (dirección de demostración)"); },
          function () {
            if (copiarConInputTemporal()) {
              anunciar("Correo copiado al portapapeles: " + email + " (dirección de demostración)");
            } else {
              anunciar("No se pudo copiar automáticamente. El correo es " + email + ".");
            }
          }
        );
      } else if (copiarConInputTemporal()) {
        anunciar("Correo copiado al portapapeles: " + email + " (dirección de demostración)");
      } else {
        anunciar("No se pudo copiar automáticamente. El correo es " + email + ".");
      }
    });
  }
})();
