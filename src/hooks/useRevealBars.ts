import { useEffect } from 'react';

const FALLBACK_WIDTH = '65%';

// Animates every .meter i / .langbar i from 0 to its data-width once it
// enters the viewport, mirroring the original main.js behavior.
export function useRevealBars(): void {
  useEffect(() => {
    const bars = Array.from(
      document.querySelectorAll<HTMLElement>('.meter i, .langbar i'),
    );

    bars.forEach((bar) => {
      if (bar.dataset.width) {
        bar.style.width = '0';
      }
    });

    if (!('IntersectionObserver' in window)) {
      bars.forEach((bar) => {
        bar.style.width = bar.dataset.width || FALLBACK_WIDTH;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target as HTMLElement;
            bar.style.width = bar.dataset.width || FALLBACK_WIDTH;
            currentObserver.unobserve(bar);
          }
        });
      },
      { threshold: 0.2 },
    );

    bars.forEach((bar) => observer.observe(bar));
    return () => observer.disconnect();
  }, []);
}
