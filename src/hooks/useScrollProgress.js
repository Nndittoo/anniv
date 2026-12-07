import { useEffect, useState } from 'react';

const clamp01 = (v) => Math.max(0, Math.min(1, v));

/**
 * Tracks overall page scroll (0..1) and writes `--page-scroll` directly
 * onto documentElement for zero-rerender 60fps CSS animations, while also
 * providing a throttled React state for small UI indicators.
 */
export function usePageScroll() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = clamp01(window.scrollY / maxScroll);
      doc.style.setProperty('--page-scroll', next.toFixed(4));
      setProgress((prev) => (Math.abs(prev - next) > 0.002 ? next : prev));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}

/**
 * Binds normalized scroll progress (0..1) of a section element directly to
 * `--scroll-p` on the target ref (or container ref) at 60fps via rAF.
 *
 * mode:
 * - 'sticky': 0 when section top hits viewport top, 1 when section bottom hits viewport bottom
 * - 'pass':   0 when section enters bottom of viewport, 1 when section leaves top of viewport
 */
export function useScrollProgressVar(sectionRef, { mode = 'pass', onProgress } = {}) {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      let p = 0;

      if (mode === 'sticky') {
        const scrollable = Math.max(1, rect.height - vh);
        p = clamp01(-rect.top / scrollable);
      } else {
        const total = rect.height + vh;
        p = clamp01((vh - rect.top) / Math.max(1, total));
      }

      el.style.setProperty('--scroll-p', p.toFixed(4));
      if (onProgress) onProgress(p);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sectionRef, mode, onProgress]);
}

/**
 * Lightweight IntersectionObserver hook for one-shot cozy pop-in reveals.
 */
export function useReveal(ref, threshold = 0.16) {
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return visible;
}
