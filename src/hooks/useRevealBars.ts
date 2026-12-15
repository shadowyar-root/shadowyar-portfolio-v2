import { useCallback, useEffect, type DependencyList } from 'react';

const FALLBACK_WIDTH = '65%';

// Animates every .meter i / .langbar i from 0 to its data-width once it
// enters the viewport. Re-runs when the deps change (e.g. after data loads).
export function useRevealBars(deps: DependencyList = []): void {
  const run = useCallback(() => {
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
  }, []);

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
