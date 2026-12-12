// Trazo demo: navegación móvil, copiar correo y año. Sin envíos externos.
(function () {
  'use strict';

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav-principal');

  function setOpen(open) {
    if (!toggle || !nav) return;
    nav.dataset.open = open ? 'true' : 'false';
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    var label = toggle.querySelector('.nav-toggle-text');
    if (label) label.textContent = open ? 'Cerrar' : 'Menú';
    var icon = toggle.querySelector('[aria-hidden="true"]');
    if (icon) icon.textContent = open ? '✕' : '☰';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setOpen(nav.dataset.open !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.dataset.open === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    // Al pasar a escritorio, cerrar el menú móvil
    var mq = window.matchMedia('(min-width: 861px)');
    var onChange = function (e) { if (e.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  }

  // Copiar la dirección de demostración (no envía nada)
  var copyBtn = document.getElementById('copy-email');
  var copyStatus = document.getElementById('copy-status');
  var EMAIL = 'hola@trazo.example';
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', function () {
      function done(ok) {
        copyStatus.textContent = ok
          ? 'Dirección copiada: ' + EMAIL + ' (demo, no real).'
          : 'No se pudo copiar automáticamente. La dirección es ' + EMAIL;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(false); });
      } else {
        // Fallback para navegadores sin Clipboard API
        var ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        done(ok);
      }
    });
  }
})();
