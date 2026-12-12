// Selector de proyectos con navegación por teclado (patrón tabs).
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var live = document.getElementById('live-region');
  if (!tabs.length) return;

  function activate(index, focusTab) {
    tabs.forEach(function (tab, i) {
      var selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focusTab) tabs[index].focus();
    if (live) {
      live.textContent = 'Proyecto mostrado: ' + tabs[index].textContent.trim();
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activate(index, false); });
    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) { event.preventDefault(); activate(next, true); }
    });
  });

  activate(0, false);
})();
