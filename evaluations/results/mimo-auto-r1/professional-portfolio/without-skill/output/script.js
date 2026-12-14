/* =============================================================
   Portafolio de demostración — Mara Vidal
   JavaScript sin frameworks. Dos utilidades:
   1) Sección activa en la navegación (aria-current)
   2) Copia de la dirección de contacto (solo si hay JS)
   ============================================================= */

document.documentElement.classList.remove('no-js');

(function () {
  'use strict';

  /* ---------------------------------------------------------
     1) Sección visible en la navegación
     --------------------------------------------------------- */
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.nav-enlace[id]'));
  var objetivos = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));

  function marcarSeccion(idNav) {
    enlaces.forEach(function (enlace) {
      if (idNav && enlace.id === idNav) {
        enlace.setAttribute('aria-current', 'true');
      } else {
        enlace.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && objetivos.length > 0) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            marcarSeccion(entrada.target.getAttribute('data-nav'));
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    objetivos.forEach(function (elemento) { observador.observe(elemento); });
  }

  /* ---------------------------------------------------------
     2) Copiar la dirección de contacto
     --------------------------------------------------------- */
  var boton = document.getElementById('copiar-correo');
  var estado = document.getElementById('estado-copia');
  var correo = 'mara@portfolio.example';

  function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto);
    }
    return new Promise(function (resolver, rechazar) {
      var temporal = document.createElement('textarea');
      temporal.value = texto;
      temporal.setAttribute('readonly', '');
      temporal.style.position = 'fixed';
      temporal.style.top = '-1000px';
      document.body.appendChild(temporal);
      temporal.select();
      var correcto = false;
      try {
        correcto = document.execCommand('copy');
      } catch (error) {
        correcto = false;
      }
      document.body.removeChild(temporal);
      if (correcto) { resolver(); } else { rechazar(new Error('no-copy')); }
    });
  }

  if (boton && estado) {
    boton.addEventListener('click', function () {
      copiarTexto(correo).then(function () {
        estado.textContent = 'Dirección copiada al portapapeles.';
      }).catch(function () {
        estado.textContent = 'No se pudo copiar. Selecciona la dirección a mano: ' + correo;
      });
    });
  }
}());
