import { useEffect } from 'react';

export default function useScrollReveal(options = {}) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return undefined;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold || 0.15,
        rootMargin: options.rootMargin || '0px 0px -8% 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);
}
