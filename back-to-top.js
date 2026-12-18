(() => {
  if (document.querySelector('.back-to-top')) return;
  const button = document.createElement('button');
  button.className = 'back-to-top is-visible';
  button.type = 'button';
  button.setAttribute('aria-label', 'Back to top');
  button.title = 'Back to top';
  button.textContent = '↑';
  document.body.append(button);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  button.addEventListener('click', () => scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
})();
