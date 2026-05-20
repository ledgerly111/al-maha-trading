import { useEffect, useRef } from 'react';

export function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold, rootMargin: '-8% 0px -8% 0px' }
    );

    const items = el.querySelectorAll('.reveal');
    if (items.length === 0) {
      el.classList.add('reveal');
      observer.observe(el);
    } else {
      items.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
