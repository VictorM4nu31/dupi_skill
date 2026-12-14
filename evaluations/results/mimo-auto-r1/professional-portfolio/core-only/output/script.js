/* ============================================================
   Portafolio de demostración · Mara Vidal
   JavaScript sin frameworks. Mejora progresiva: todo el
   contenido es legible y navegable sin este archivo.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Utilidad: mover foco a una sección ---------- */
  function goTo(selector, options) {
    var target = document.querySelector(selector);
    if (!target) return;

    var opts = options || {};
    if (typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
    if (typeof target.scrollIntoView === "function") {
      target.scrollIntoView({
        behavior: reduceMotion.matches ? "auto" : "smooth",
        block: "start"
      });
    }
    if (opts.announce) {
      var heading = target.querySelector("h1, h2, h3");
      if (heading) announce(heading.textContent.trim());
    }
  }

  /* ---------- Región aria-live del pie (estado de foco) ---------- */
  var liveRegion = document.getElementById("estado-foco");
  function announce(text) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    window.setTimeout(function () { liveRegion.textContent = text; }, 60);
  }

  /* ---------- 1. Foco tras activar un enlace de ancla ----------
     Las secciones tienen tabindex="-1"; reforzamos el movimiento
     para que el foco del teclado quede siempre en el destino. */
  var anchors = document.querySelectorAll('a[href^="#"]');
  Array.prototype.forEach.call(anchors, function (link) {
    link.addEventListener("click", function (event) {
      // Se respeta la apertura en otra pestaña / ventana
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      goTo(id);
      try { history.replaceState(null, "", id); } catch (err) { /* file:// */ }
    });
  });

  /* ---------- 2. Estado activo de la navegación ---------- */
  var navLinks = {};
  Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
    navLinks[a.getAttribute("data-nav")] = a;
  });

  var sectionToNav = {
    inicio: "inicio",
    proyectos: "proyectos",
    "cuaderno-de-barrio": "proyectos",
    "archivo-de-semillas": "proyectos",
    metodo: "metodo",
    contacto: "contacto"
  };

  function setActive(id) {
    var key = sectionToNav[id];
    if (!key) return;
    Object.keys(navLinks).forEach(function (k) {
      if (k === key) {
        navLinks[k].setAttribute("aria-current", "location");
      } else {
        navLinks[k].removeAttribute("aria-current");
      }
    });
  }

  var watched = document.querySelectorAll("main [id]");
  if ("IntersectionObserver" in window && watched.length) {
    var visible = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        // Se elige la sección visible más cercana al tercio superior
        var chosen = null;
        Array.prototype.forEach.call(watched, function (el) {
          if (chosen) return;
          if (visible[el.id] && sectionToNav[el.id]) chosen = el.id;
        });
        if (chosen) setActive(chosen);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    Array.prototype.forEach.call(watched, function (el) { observer.observe(el); });
  }

  /* ---------- 3. Atajos de teclado ----------
     Sólo con teclas simples y sin modificar, nunca mientras se
     escribe en un campo ni si el navegador ya usó la tecla. */
  var shortcuts = {
    "0": "#inicio",
    "1": "#cuaderno-de-barrio",
    "2": "#archivo-de-semillas",
    m: "#metodo",
    c: "#contacto"
  };

  function isTyping(target) {
    if (!target) return false;
    var tag = (target.tagName || "").toLowerCase();
    return (
      tag === "input" ||
      tag === "textarea" ||
      tag === "select" ||
      target.isContentEditable
    );
  }

  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key.length !== 1) return;
    if (isTyping(event.target)) return;

    var destination = shortcuts[event.key.toLowerCase()];
    if (!destination) return;

    event.preventDefault();
    goTo(destination, { announce: true });
  });

  /* ---------- 4. Copiar el correo de demostración ---------- */
  var copyButton = document.getElementById("copiar-correo");
  var copyStatus = document.getElementById("estado-copia");

  function setStatus(message) {
    if (copyStatus) copyStatus.textContent = message;
  }

  function selectAddress(anchor) {
    try {
      var range = document.createRange();
      range.selectNodeContents(anchor);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    } catch (err) {
      return false;
    }
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var address = copyButton.getAttribute("data-email");
      if (!address) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(
          function () { setStatus("Correo copiado: " + address); },
          function () {
            var mail = document.querySelector(".mail");
            var selected = mail ? selectAddress(mail) : false;
            setStatus(
              selected
                ? "No se pudo copiar automáticamente. El correo está seleccionado: " + address
                : "No se pudo copiar. Anote el correo: " + address
            );
          }
        );
      } else {
        var mailLink = document.querySelector(".mail");
        var ok = mailLink ? selectAddress(mailLink) : false;
        setStatus(
          ok
            ? "El correo está seleccionado: " + address
            : "Anote el correo: " + address
        );
      }
    });
  }

  /* ---------- 5. Marcar la sección inicial ---------- */
  setActive("inicio");
})();
