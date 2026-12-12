/* Trazo (demo): menú móvil, ejemplo interactivo, copiar correo, CTA fija y revelado.
   Sin JS, todo el contenido sigue visible y los enlaces funcionan. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  function init() {
    /* --- Menú móvil --- */
    var toggle = document.getElementById("nav-toggle");
    var navList = document.getElementById("nav-list");
    if (toggle && navList) {
      var nav = navList.closest(".main-nav");
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
      });
      navList.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
        }
      });
    }

    /* --- Ejemplo interactivo del mapa --- */
    var tabs = document.querySelectorAll("[data-map-tab]");
    var panelTitle = document.getElementById("map-panel-title");
    var panelText = document.getElementById("map-panel-text");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
        tab.setAttribute("aria-pressed", "true");
        panelTitle.textContent = tab.getAttribute("data-title");
        panelText.textContent = tab.getAttribute("data-text");
      });
    });

    /* --- Copiar la dirección de demostración --- */
    var copyBtn = document.getElementById("copy-email");
    var copyStatus = document.getElementById("copy-status");
    if (copyBtn && copyStatus) {
      copyBtn.addEventListener("click", function () {
        var email = "hola@trazo.example";
        function ok() {
          copyStatus.textContent = "Dirección de demostración copiada: " + email;
        }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = email;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
            ok();
          } catch (e) {
            copyStatus.textContent = "Copia manualmente: " + email;
          }
          document.body.removeChild(ta);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(ok, fallback);
        } else {
          fallback();
        }
      });
    }

    /* --- Resaltar enlace actual según la sección visible --- */
    var currentLinks = document.querySelectorAll(".main-nav a[href^='#']");
    if ("IntersectionObserver" in window && currentLinks.length) {
      var byId = {};
      currentLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && byId[entry.target.id]) {
            currentLinks.forEach(function (a) { a.classList.remove("is-current"); });
            byId[entry.target.id].classList.add("is-current");
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      ["servicio", "entregables", "proceso", "preguntas", "contacto"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      });
    }

    /* --- Ocultar la CTA fija cuando el contacto ya es visible --- */
    var mobileCta = document.getElementById("mobile-cta");
    var contact = document.getElementById("contacto");
    if (mobileCta && contact && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          mobileCta.classList.toggle("is-hidden", entry.isIntersecting);
        });
      }, { threshold: 0.12 }).observe(contact);
    }

    /* --- Revelado progresivo al hacer scroll --- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
