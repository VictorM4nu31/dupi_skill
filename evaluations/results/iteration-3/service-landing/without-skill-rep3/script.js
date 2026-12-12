// Menú móvil, copia de correo de demostración. Sin envíos ni formularios.
(function () {
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('mainNav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
    var barLink = document.querySelector('.mobile-contact-bar a');
    if (barLink) barLink.addEventListener('click', function () {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  }

  var copyBtn = document.getElementById('copyBtn');
  var status = document.getElementById('copyStatus');
  var email = 'hola@trazo.example';
  if (copyBtn && status) {
    copyBtn.addEventListener('click', function () {
      function done(ok) {
        status.textContent = ok
          ? 'Correo copiado: ' + email + ' (dirección de demostración).'
          : 'No se pudo copiar automáticamente. Puedes copiarlo a mano: ' + email;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = email; document.body.appendChild(ta); ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        done(ok);
      }
    });
  }
})();
