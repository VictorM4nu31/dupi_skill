(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      toggle.querySelector('.nav-toggle-text').textContent = open ? 'Cerrar' : 'Menú';
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a') && window.matchMedia('(max-width: 640px)').matches) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
        toggle.querySelector('.nav-toggle-text').textContent = 'Menú';
      }
    });
  }

  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = 'hola@trazo.example';
      function done() {
        copyBtn.textContent = '¡Copiada! (demo)';
        copyBtn.classList.add('is-copied');
        window.setTimeout(function () {
          copyBtn.textContent = 'Copiar dirección';
          copyBtn.classList.remove('is-copied');
        }, 2600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, done);
      } else { done(); }
    });
  }
})();
