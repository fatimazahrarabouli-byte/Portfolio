(() => {
  const canvas = document.querySelector('.site-network');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.textContent = '↑';
  document.body.append(backToTop);
  const updateBackToTop = () => backToTop.classList.toggle('is-visible', scrollY > 480);
  addEventListener('scroll', updateBackToTop, { passive: true });
  backToTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
  updateBackToTop();

  const points = [];
  let width = 0, height = 0, frame = 0;

  const build = () => {
    points.length = 0;
    const count = innerWidth < 700 ? 22 : 48;
    for (let i = 0; i < count; i++) points.push({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12 });
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x, dy = points[i].y - points[j].y, distance = Math.hypot(dx, dy);
      if (distance < 115) {
        context.strokeStyle = `rgba(123, 140, 255, ${.14 * (1 - distance / 115)})`;
        context.lineWidth = .6;
        context.beginPath(); context.moveTo(points[i].x, points[i].y); context.lineTo(points[j].x, points[j].y); context.stroke();
      }
    }
    context.fillStyle = 'rgba(123, 140, 255, .48)';
    points.forEach(point => { context.beginPath(); context.arc(point.x, point.y, 1.5, 0, Math.PI * 2); context.fill(); });
  };

  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(width * ratio)); canvas.height = Math.max(1, Math.round(height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0); build(); draw();
  };

  const animate = () => {
    if (document.hidden) return;
    points.forEach(point => { point.x += point.vx; point.y += point.vy; if (point.x < 0 || point.x > width) point.vx *= -1; if (point.y < 0 || point.y > height) point.vy *= -1; });
    draw(); frame = requestAnimationFrame(animate);
  };

  const visibility = () => { cancelAnimationFrame(frame); if (!reduced && !document.hidden) frame = requestAnimationFrame(animate); };
  addEventListener('resize', resize, { passive: true }); document.addEventListener('visibilitychange', visibility);
  resize(); if (!reduced) visibility();
})();
