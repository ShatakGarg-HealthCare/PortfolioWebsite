import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver hook for subtle, reduced-motion-safe section reveals.
 * Defaults to visible immediately when prefers-reduced-motion is active or observer is unavailable.
 */
export function useScrollReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const rect = node.getBoundingClientRect();
    // Never hide elements already in or near the initial viewport
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    setIsVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}
