export const MOTION_TOKENS = {
  duration: {
    fast: 0.24,
    base: 0.48,
    slow: 0.72,
    line: 0.85,
  },
  ease: {
    out: 'power3.out',
    inOut: 'power2.inOut',
    smooth: 'power2.out',
  },
  stagger: {
    tight: 0.06,
    base: 0.09,
  },
  distance: {
    sm: 12,
    md: 18,
  },
} as const;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
