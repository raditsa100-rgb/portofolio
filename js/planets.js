(function () {
  const planets = document.querySelectorAll('.planet');
  if (!planets.length) return;
  function updatePlanets() {
    const y = window.scrollY;
    planets.forEach(function (p) {
      const speed = parseFloat(p.dataset.speed || '0.3');
      p.style.transform = 'translateY(' + (-y * speed) + 'px)';
    });
  }
  window.addEventListener('scroll', updatePlanets, { passive: true });
  updatePlanets();
})();