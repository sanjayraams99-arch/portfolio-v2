/**
 * Smoothly scroll to an element or position with a gentle ease.
 * Used for page-to-page navigation so the movement feels deliberate.
 */
export function smoothScrollTo(target, duration = 900) {
  const root = document.documentElement;
  const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  // Snap-to-page and CSS smooth scrolling would both fight our animation.
  root.style.scrollSnapType = 'none';
  root.style.scrollBehavior = 'auto';
  const start = window.scrollY;
  const destination =
    typeof target === 'number'
      ? target
      : target.getBoundingClientRect().top + window.scrollY - pad;
  const distance = destination - start;

  if (!distance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, destination);
    root.style.scrollSnapType = '';
    root.style.scrollBehavior = '';
    return;
  }

  const startedAt = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function frame(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    window.scrollTo(0, start + distance * ease(progress));
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      root.style.scrollSnapType = '';
      root.style.scrollBehavior = '';
    }
  }

  requestAnimationFrame(frame);
}
