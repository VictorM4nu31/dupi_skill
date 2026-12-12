// Copiar la dirección de demostración. Sin envíos ni red.
(function () {
  var btn = document.getElementById('copyBtn');
  var status = document.getElementById('copyStatus');
  if (!btn || !status) return;
  var address = 'hola@trazo.example';
  btn.addEventListener('click', function () {
    function done(ok) {
      status.textContent = ok
        ? 'Dirección copiada: ' + address + ' (demostración)'
        : 'Copia manualmente: ' + address;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(function () { done(true); }, function () { done(false); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = address; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta); done(ok);
    }
  });
})();
