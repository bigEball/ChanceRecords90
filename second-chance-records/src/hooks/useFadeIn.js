import { useEffect, useRef } from 'react';

export function useFadeIn() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const fadeEls = el.querySelectorAll('.fade-in');
    fadeEls.forEach((fadeEl) => observer.observe(fadeEl));

    return () => observer.disconnect();
  }, []);

  return ref;
}
