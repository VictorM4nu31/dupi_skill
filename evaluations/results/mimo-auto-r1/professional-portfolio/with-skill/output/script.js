/* Portafolio de demostración — Mara Vidal
   JS sin framework: dos comportamientos.
   1) Indicador de sección actual en la navegación (aria-current).
   2) Aislamiento de capas del diagrama del caso 01 (botones con aria-pressed).
   Todo funciona con el teclado: los controles son botones nativos. */

(function () {
  'use strict';

  /* ---------- 1. Sección actual en la navegación ---------- */
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var porId = {};
  enlaces.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    if (id) porId[id] = a;
  });
  var secciones = Object.keys(porId)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function marcar(id) {
    enlaces.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) {
        a.setAttribute('aria-current', 'true');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && secciones.length) {
    var visibles = {};
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { visibles[e.target.id] = e.isIntersecting; });
      var ninguna = true;
      for (var i = 0; i < secciones.length; i++) {
        if (visibles[secciones[i].id]) { marcar(secciones[i].id); ninguna = false; break; }
      }
      // fuera de las secciones de la navegación (p. ej. en la portada): sin marca
      if (ninguna) { marcar(''); }
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    secciones.forEach(function (s) { obs.observe(s); });
  }

  /* ---------- 2. Capas del diagrama (caso 01) ---------- */
  var svg = document.getElementById('diagrama-capas');
  var capas = Array.prototype.slice.call(document.querySelectorAll('.chip[data-capa]'));
  var reset = document.querySelector('.chip[data-reset]');

  if (svg && capas.length) {
    var sincronizar = function (activa) {
      if (activa) { svg.setAttribute('data-aislar', activa); }
      else { svg.removeAttribute('data-aislar'); }
      capas.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-capa') === activa ? 'true' : 'false');
      });
    };

    capas.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var capa = btn.getAttribute('data-capa');
        // segundo pulso sobre la misma capa: volver a mostrar las tres
        sincronizar(svg.getAttribute('data-aislar') === capa ? '' : capa);
      });
    });

    if (reset) {
      reset.addEventListener('click', function () { sincronizar(''); });
    }

    // estado inicial: las tres capas visibles
    sincronizar('');
  }

  /* ---------- 3. Sólo enfocable el diagrama si de verdad desborda ----------
     En pantallas estrechas el diagrama se desplaza horizontalmente; en ese
     caso se convierte en un área con desplazamiento utilizable con el
     teclado. Si no desborda, se retira el foco para no añadir una parada
     sin función. Sin JS conserva el tabindex del marcado. */
  var marco = document.querySelector('.diagrama-scroll');
  if (marco) {
    var ajustarFoco = function () {
      var desborda = marco.scrollWidth > marco.clientWidth + 1;
      if (desborda) { marco.setAttribute('tabindex', '0'); }
      else { marco.removeAttribute('tabindex'); }
    };
    ajustarFoco();
    window.addEventListener('resize', ajustarFoco);
  }
})();
