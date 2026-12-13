import { useEffect } from 'react';

// Only animate the visual copy. The final value stays in the layout and accessibility tree.
function countUp(node: HTMLElement, delay: number) {
  const value = Number(node.dataset.count);
  const started = performance.now() + delay;
  let frame = 0;
  function tick(now: number) {
    const progress = Math.max(0, (now - started) / 580);
    if (progress >= 1) {
      node.textContent = '';
      return;
    }
    const current = Math.floor(value * (1 - (1 - progress) ** 3));
    node.textContent = String(current).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
    frame = requestAnimationFrame(tick);
  }
  tick(performance.now());
  return () => {
    cancelAnimationFrame(frame);
    node.textContent = '';
  };
}

export function usePageMotion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches || !('IntersectionObserver' in window)) return;
    const counters: Array<() => void> = [];
    const observer = new IntersectionObserver((entries) => {
      let cardIndex = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        if (target.hasAttribute('data-count')) {
          const card = target.closest<HTMLElement>('.feature-card');
          counters.push(countUp(target, Number(card?.dataset.delay ?? 0)));
          continue;
        }
        if (target.matches(':focus-within, :target') || target.getBoundingClientRect().top < 0)
          continue;
        if (target.classList.contains('feature-card')) {
          const delay = Math.min(cardIndex++, 2) * 90;
          target.dataset.delay = String(delay);
          target.style.setProperty('--reveal-delay', delay + 'ms');
        }
        target.classList.add('revealed');
      }
    });
    const blocks = document.querySelectorAll(
      '.tracks, .home-main > .home-section, .home-projects .home-section-heading, .feature-card, .case > section, .case-pair, .gallery, .related',
    );
    for (const block of blocks) {
      // Do not replay an entrance on a restored page or a direct anchor jump.
      if (
        block.getBoundingClientRect().top >= window.innerHeight ||
        block.matches('.project-list .feature-card')
      )
        observer.observe(block);
    }
    document.querySelectorAll('[data-count]').forEach((node) => observer.observe(node));
    function skipFocused(event: FocusEvent) {
      if (event.target instanceof Element)
        event.target.closest('.revealed')?.classList.remove('revealed');
    }
    document.addEventListener('focusin', skipFocused);
    function stop() {
      document.removeEventListener('focusin', skipFocused);
      observer.disconnect();
      counters.forEach((cancel) => cancel());
      blocks.forEach((block) => block.classList.remove('revealed'));
      motion.removeEventListener('change', stop);
    }
    motion.addEventListener('change', stop);
    return stop;
  }, []);
}
