(() => {
  const CLAVE = 'valen-bologna';
  let guardado = {};
  try { guardado = JSON.parse(localStorage.getItem(CLAVE) || '{}'); } catch (e) { guardado = {}; }
  document.querySelectorAll('input[data-k]').forEach((el) => {
    el.checked = !!guardado[el.dataset.k];
    el.addEventListener('change', () => {
      guardado[el.dataset.k] = el.checked;
      try { localStorage.setItem(CLAVE, JSON.stringify(guardado)); } catch (e) {}
    });
  });
})();
