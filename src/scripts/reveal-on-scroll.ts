const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealImmediately = (el: HTMLElement) => {
  const delay = el.dataset.revealDelay;
  if (delay) {
    el.style.transitionDelay = delay;
  }
  el.classList.add('is-visible');
};

const isCloseToViewport = (el: HTMLElement) => {
  const rect = el.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const topThreshold = viewportHeight * 0.92;
  const bottomThreshold = viewportHeight * 0.08;

  return rect.top <= topThreshold && rect.bottom >= bottomThreshold;
};

const setupReveal = () => {
  const elements = Array.from(document.querySelectorAll('.reveal')) as HTMLElement[];

  if (prefersReducedMotion) {
    elements.forEach(revealImmediately);
    return;
  }

  const existingObserver = (window as typeof window & {
    __aavroRevealObserver?: IntersectionObserver;
  }).__aavroRevealObserver;
  existingObserver?.disconnect();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          revealImmediately(el);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -12% 0px' }
  );

  (
    window as typeof window & {
      __aavroRevealObserver?: IntersectionObserver;
    }
  ).__aavroRevealObserver = observer;

  elements.forEach((el) => {
    const stagger = el.parentElement?.querySelectorAll('.reveal');
    if (stagger && stagger.length > 1) {
      const idx = Array.from(stagger).indexOf(el);
      el.dataset.revealDelay = `${idx * 80}ms`;
    }

    if (el.classList.contains('is-visible') || isCloseToViewport(el)) {
      revealImmediately(el);
      observer.unobserve(el);
      return;
    }

    observer.observe(el);
  });
};

setupReveal();
document.addEventListener('astro:after-swap', setupReveal);
