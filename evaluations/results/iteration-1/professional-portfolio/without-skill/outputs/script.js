(function () {
  "use strict";

  // Pestañas de proyecto con el patrón de teclado de ARIA:
  // ←/→ cambian de pestaña, Inicio va a la primera y Fin a la última.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;

  function activate(index, moveFocus) {
    tabs.forEach(function (tab, i) {
      var selected = i === index;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tabs[index].focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activate(i, false); });
    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        activate(next, true);
      }
    });
  });
  activate(0, false);

  // Copiar la dirección de demostración (sin enviar ningún mensaje).
  var copyButton = document.getElementById("copy-email");
  var status = document.getElementById("copy-status");
  var email = document.getElementById("email");
  if (copyButton && email) {
    copyButton.addEventListener("click", function () {
      var text = email.textContent.trim();
      function done(ok) {
        status.textContent = ok
          ? "Dirección copiada: " + text
          : "Copia manual: selecciona la dirección y cópiala.";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }
})();
