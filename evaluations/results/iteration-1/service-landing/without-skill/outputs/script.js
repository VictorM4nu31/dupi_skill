(function () {
  var botonMenu = document.getElementById("boton-menu");
  var menu = document.getElementById("menu-principal");

  if (botonMenu && menu) {
    botonMenu.addEventListener("click", function () {
      var abierto = menu.classList.toggle("is-open");
      botonMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) {
        menu.classList.remove("is-open");
        botonMenu.setAttribute("aria-expanded", "false");
      }
    });
  }

  var botonCopiar = document.getElementById("boton-copiar");
  var mensaje = document.getElementById("mensaje-copiado");
  var direccion = "hola@trazo.example";

  if (botonCopiar && mensaje) {
    botonCopiar.addEventListener("click", function () {
      function avisar(texto) {
        mensaje.textContent = texto;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(direccion).then(function () {
          avisar("Dirección copiada: " + direccion);
        }, function () {
          avisar("Copia la dirección manualmente: " + direccion);
        });
      } else {
        avisar("Copia la dirección manualmente: " + direccion);
      }
    });
  }
})();
