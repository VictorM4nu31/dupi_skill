// Usa un botón con etiqueta estable y una región separada con role="status".
// Devuelve una función de limpieza para el desmontaje del componente.
export function bindCopyFeedback(button, status, value, duration = 4000) {
  let latest = 0;
  let timer;

  async function copy() {
    const request = ++latest;
    clearTimeout(timer);
    status.textContent = 'Copiando…';
    try {
      if (!value.trim()) throw new Error('Sin contenido');
      await navigator.clipboard.writeText(value);
    } catch {
      if (request === latest) {
        status.textContent = value?.trim()
          ? 'No se pudo copiar. Copia manualmente este texto: ' + value
          : 'No hay texto para copiar.';
      }
      return;
    }
    if (request !== latest) return;
    status.textContent = 'Texto copiado.';
    timer = setTimeout(() => {
      if (request === latest) status.textContent = '';
    }, duration);
  }

  button.addEventListener('click', copy);
  return () => {
    ++latest;
    clearTimeout(timer);
    button.removeEventListener('click', copy);
    status.textContent = '';
  };
}
