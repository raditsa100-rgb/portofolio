(function () {
  const sections = document.querySelectorAll('section[data-nebula]');
  const layers = document.querySelectorAll('.nebula-layer');
  if (!sections.length || !layers.length) return;
  function updateNebula() {
    const mid = window.innerHeight * 0.5;
    let activeIdx = 0, minDist = Infinity;
    sections.forEach(function (sec) {
      const rect = sec.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - mid);
      if (dist < minDist) {
        minDist = dist;
        activeIdx = parseInt(sec.dataset.nebula, 10);
      }
    });
    layers.forEach(function (layer, i) {
      layer.classList.toggle('active', i === activeIdx);
    });
  }
  window.addEventListener('scroll', updateNebula, { passive: true });
  window.addEventListener('resize', updateNebula);
  updateNebula();
})();