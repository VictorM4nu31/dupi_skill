/* =========================================================
   Trazo — demo
   JS sin dependencias: navegación móvil, sección activa
   y control de la CTA fija de contacto.
   ========================================================= */

(function () {
  'use strict';

  var boton = document.querySelector('.nav__boton');
  var nav = document.getElementById('nav-principal');
  var enlaces = nav ? nav.querySelectorAll('a[href^="#"]') : [];
  var ctaFija = document.querySelector('.cta-fija');
  var contacto = document.getElementById('contacto');
  var escritorio = window.matchMedia('(min-width: 46rem)');

  /* ---------- Menú móvil ---------- */

  function abrirNav(abrir) {
    if (!boton || !nav) return;
    nav.classList.toggle('nav--abierto', abrir);
    boton.setAttribute('aria-expanded', String(abrir));
  }

  if (boton && nav) {
    boton.addEventListener('click', function () {
      abrirNav(boton.getAttribute('aria-expanded') !== 'true');
    });

    // Cerrar al elegir una sección
    enlaces.forEach(function (enlace) {
      enlace.addEventListener('click', function () {
        abrirNav(false);
      });
    });

    // Cerrar con Escape y devolver el foco al botón
    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
        abrirNav(false);
        boton.focus();
      }
    });

    // Al pasar a escritorio el menú siempre visible
    var alCambiar = function (evento) {
      if (evento.matches) abrirNav(false);
    };
    if (typeof escritorio.addEventListener === 'function') {
      escritorio.addEventListener('change', alCambiar);
    } else if (typeof escritorio.addListener === 'function') {
      escritorio.addListener(alCambiar);
    }
  }

  /* ---------- Sección activa en la navegación ---------- */

  var secciones = document.querySelectorAll('main section[id]');
  var porId = {};
  enlaces.forEach(function (enlace) {
    porId[enlace.getAttribute('href').slice(1)] = enlace;
  });

  function marcarActiva(id) {
    Object.keys(porId).forEach(function (clave) {
      if (clave === id) {
        porId[clave].setAttribute('aria-current', 'true');
      } else {
        porId[clave].removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && secciones.length) {
    var visible = {};
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        visible[entrada.target.id] = entrada.isIntersecting;
      });

      var activa = null;
      for (var i = 0; i < secciones.length; i++) {
        if (visible[secciones[i].id]) { activa = secciones[i].id; break; }
      }
      if (activa) marcarActiva(activa);
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    secciones.forEach(function (seccion) { observador.observe(seccion); });
  }

  /* ---------- CTA fija: se oculta cuando el contacto ya está a la vista ---------- */

  if (ctaFija && contacto && 'IntersectionObserver' in window) {
    // Se oculta cuando la sección de contacto entra en la parte baja de la pantalla,
    // para que no tape el contenido.
    var contactoVisible = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        ctaFija.hidden = entrada.isIntersecting;
      });
    }, { rootMargin: '0px 0px -25% 0px', threshold: 0 });
    contactoVisible.observe(contacto);
  }

  /* ---------- Ancho mínimo garantizado (320 px) ----------
     Aviso en consola si algo provoca desbordamiento horizontal.
     No se fuerza overflow-x en <html> para no romper el
     position: sticky de la cabecera. */

  function controlarDesborde() {
    var desborde = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (desborde > 1 && window.console && console.warn) {
      console.warn('[Trazo] Desbordamiento horizontal de ' + desborde + ' px.');
    }
  }

  window.addEventListener('resize', controlarDesborde);
  window.addEventListener('load', controlarDesborde);
  controlarDesborde();
})();
