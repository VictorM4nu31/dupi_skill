/* =========================================================
   Trazo — interacciones de la landing (sin framework)
   1. Copiar la dirección de demostración
   2. Entrada suave de las secciones al hacer scroll
   3. Sección activa en la navegación
   4. Año del pie
   ========================================================= */
(function () {
  'use strict';

  var EMAIL = 'hola@trazo.example';

  /* ---------- 1. Copiar dirección ---------- */
  function setupCopy() {
    var button = document.getElementById('copy-email');
    var status = document.getElementById('copy-status');
    if (!button || !status) return;

    var defaultLabel = button.getAttribute('data-label') || button.textContent;
    var resetTimer = null;

    function fallbackCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.setAttribute('aria-hidden', 'true');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(area);
      return ok;
    }

    function report(message, isButtonLabel) {
      status.textContent = message;
      if (isButtonLabel) {
        button.textContent = isButtonLabel;
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          button.textContent = defaultLabel;
        }, 2500);
      }
    }

    button.addEventListener('click', function () {
      var done = function (ok) {
        if (ok) {
          report('Dirección copiada al portapapeles.', 'Copiada ✓');
        } else {
          report('No se pudo copiar automáticamente. Selecciona la dirección y cópiala a mano.');
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(EMAIL).then(function () {
          done(true);
        }).catch(function () {
          done(fallbackCopy(EMAIL));
        });
      } else {
        done(fallbackCopy(EMAIL));
      }
    });
  }

  /* ---------- 2. Entrada de secciones ---------- */
  function setupReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    var showAll = function () {
      items.forEach(function (el) { el.classList.add('is-in'); });
    };

    if (!('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    try {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

      items.forEach(function (el) { observer.observe(el); });

      // Red de seguridad: nada visible puede quedar oculto si el observer falla.
      window.setTimeout(function () {
        items.forEach(function (el) {
          if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add('is-in');
          }
        });
      }, 1500);
    } catch (err) {
      showAll();
    }
  }

  /* ---------- 3. Sección activa ---------- */
  function setupActiveNav() {
    if (!('IntersectionObserver' in window)) return;

    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    if (!links.length) return;

    var byId = {};
    links.forEach(function (link) {
      byId[link.getAttribute('href').slice(1)] = link;
    });

    var targets = Object.keys(byId)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    if (!targets.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        if (link.getAttribute('href') === '#' + id) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    try {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

      targets.forEach(function (section) { observer.observe(section); });
    } catch (err) {
      /* Sin resaltado: la navegación sigue funcionando por anclas. */
    }
  }

  /* ---------- 4. Año ---------- */
  function setupYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function init() {
    setupCopy();
    setupReveal();
    setupActiveNav();
    setupYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
