// Trazo demo: menú móvil y copia del correo. Sin envíos.
(function () {
  "use strict";

  var menuButton = document.getElementById("menu-button");
  var nav = document.getElementById("site-nav");
  var mobile = window.matchMedia("(max-width: 640px)");

  function setMenu(open) {
    nav.classList.toggle("is-closed", !open);
    menuButton.setAttribute("aria-expanded", String(open));
  }

  if (menuButton && nav) {
    // En móvil el menú empieza cerrado; en escritorio, visible.
    setMenu(!mobile.matches);
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    mobile.addEventListener("change", function (event) {
      setMenu(!event.matches);
    });
    // Al elegir un destino en móvil, cerrar para ver la sección.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && mobile.matches) setMenu(false);
    });
  }

  var copyButton = document.getElementById("copy-button");
  var status = document.getElementById("copy-status");
  var email = "hola@trazo.example";

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      function done(ok) {
        status.textContent = ok
          ? "Dirección copiada: " + email
          : "No se pudo copiar automáticamente. Selecciona la dirección y cópiala manualmente.";
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () { done(true); },
          function () { done(false); }
        );
      } else {
        // Fallback: crear un campo temporal y usar copy del navegador.
        var field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(field);
        done(ok);
      }
    });
  }
})();
