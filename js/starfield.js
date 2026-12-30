(function () {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [], scrollY = 0, targetScrollY = 0;
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    buildStars();
  }
  function buildStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 4200);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 2,
        r: Math.random() * 1.6 + 0.3,
        depth: Math.random() * 0.9 + 0.1,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008
      });
    }
  }
  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    scrollY += (targetScrollY - scrollY) * 0.08;
    stars.forEach(function (s) {
      let y = (s.y - scrollY * s.depth) % (canvas.height * 2);
      if (y < -10) y += canvas.height * 2;
      s.twinkle += s.speed;
      const alpha = 0.35 + Math.sin(s.twinkle) * 0.35 + 0.3;
      ctx.beginPath();
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + alpha + ')';
      ctx.fill();
      if (s.r > 1.3) {
        ctx.beginPath();
        ctx.arc(s.x, y, s.r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(180,200,255,' + (alpha * 0.12) + ')';
        ctx.fill();
      }
    });
    requestAnimationFrame(drawStars);
  }
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', function () { targetScrollY = window.scrollY; }, { passive: true });
  resize();
  drawStars();
})();