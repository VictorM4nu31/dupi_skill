// Mejoras progresivas: todo el contenido es legible sin JavaScript.

// 1) Capas del diagrama del Caso 01: botones que muestran/ocultan cada zona.
document.querySelectorAll(".toggle-btn[data-layer]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const activo = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", String(!activo));
    document
      .querySelectorAll(`[data-layer-target="${btn.dataset.layer}"]`)
      .forEach((el) => el.classList.toggle("layer-hidden", activo));
  });
});

// 2) Fichas del Caso 02: pestañas con navegación por flechas, Inicio y Fin.
//    Tab entra en la pestaña activa; las flechas mueven el foco y activan.
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activarTab(tab, { moverFoco = false } = {}) {
  tabs.forEach((t) => {
    const esActual = t === tab;
    t.setAttribute("aria-selected", String(esActual));
    t.tabIndex = esActual ? 0 : -1;
  });
  panels.forEach((p) => {
    p.hidden = p.getAttribute("aria-labelledby") !== tab.id;
  });
  if (moverFoco) tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => activarTab(tab));
  tab.addEventListener("keydown", (ev) => {
    let destino = null;
    if (ev.key === "ArrowRight") destino = tabs[(i + 1) % tabs.length];
    else if (ev.key === "ArrowLeft") destino = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (ev.key === "Home") destino = tabs[0];
    else if (ev.key === "End") destino = tabs[tabs.length - 1];
    if (destino) {
      ev.preventDefault();
      activarTab(destino, { moverFoco: true });
    }
  });
});

// 3) Resaltar la sección activa en la navegación mientras se desplaza.
const enlacesNav = document.querySelectorAll("[data-nav]");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          enlacesNav.forEach((a) =>
            a.toggleAttribute("aria-current", a.dataset.nav === entrada.target.id)
          );
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  ["proyectos", "metodo", "contacto"].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) observador.observe(sec);
  });
}
