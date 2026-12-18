(() => {
  const strip = document.querySelector('.shelf');
  const arrows = document.querySelector('.arrows');
  const [back, more] = arrows.querySelectorAll('button');
  function refresh() {
    back.disabled = strip.scrollLeft < 1;
    more.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
  }
  function step(direction) {
    const cards = strip.children;
    const width = cards[1].offsetLeft - cards[0].offsetLeft;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    strip.scrollBy({ left: width * direction, behavior });
  }
  back.addEventListener('click', () => step(-1));
  more.addEventListener('click', () => step(1));
  strip.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('resize', refresh);
  arrows.hidden = false;
  refresh();
})();
