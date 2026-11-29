import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from './tokens';

interface DeferredScrollOptions {
  loadScrollTrigger?: boolean;
}

/**
 * Triggers below-the-fold GSAP animations strictly when the section approaches
 * the viewport via compositor-backed IntersectionObserver, keeping initial page
 * boot free of forced reflows and ScrollTrigger overhead.
 */
export function useDeferredScrollMotion(
  scopeRef: RefObject<HTMLElement | null>,
  setup: () => void,
  options?: DeferredScrollOptions
) {
  useEffect(() => {
    const el = scopeRef.current;
    if (!el || prefersReducedMotion()) return;

    let cancelled = false;
    let ctx: gsap.Context | undefined;

    const triggerReveal = async () => {
      if (cancelled || !scopeRef.current) return;
      if (options?.loadScrollTrigger) {
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        if (cancelled || !scopeRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
      }
      ctx = gsap.context(() => {
        setup();
      }, scopeRef);
    };

    if (typeof IntersectionObserver === 'undefined') {
      void triggerReveal();
      return () => {
        cancelled = true;
        ctx?.revert();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void triggerReveal();
        }
      },
      { rootMargin: '220px 0px' }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      ctx?.revert();
    };
    // Setup closure relies strictly on stable refs within the caller scope.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
