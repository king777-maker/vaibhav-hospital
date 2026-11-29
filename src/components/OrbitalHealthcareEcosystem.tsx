import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRightIcon, PauseIcon, PlayIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { getDoctorById, SERVICES, type ServiceDetail, type ServiceSlug } from '../data/hospital';
import { MOTION_TOKENS, prefersReducedMotion } from '../motion/tokens';
import { Link } from '../router';
import { ServiceIcon } from './ServiceIcon';

const BASE_ANGLES: readonly number[] = [
  -Math.PI / 2, // 12 o'clock — Maternity Care (Painless Normal Delivery)
  0, // 3 o'clock — Laparoscopic Surgery
  Math.PI / 2, // 6 o'clock — Geriatric Care
  Math.PI, // 9 o'clock — Pain & Palliative Care
];

const ORB_LABELS: Record<ServiceSlug, { short: string; ariaTitle: string }> = {
  'painless-normal-delivery': {
    short: 'Maternity Care',
    ariaTitle: 'Maternity Care — Painless Normal Delivery',
  },
  'laparoscopic-surgery': {
    short: 'Laparoscopic Surgery',
    ariaTitle: 'Laparoscopic Surgery',
  },
  'geriatric-care': {
    short: 'Geriatric Care',
    ariaTitle: 'Geriatric Care',
  },
  'pain-palliative-care': {
    short: 'Pain & Palliative',
    ariaTitle: 'Pain & Palliative Care',
  },
};

interface OrbitMetrics {
  stage: number;
  center: number;
  logo: number;
  orb: number;
  radius: number;
}

function computeOrbitMetrics(width: number): OrbitMetrics {
  const stage = gsap.utils.clamp(284, 560, Math.round(width));
  const logo = Math.round(gsap.utils.clamp(98, 212, stage * 0.375));
  const orb = Math.round(gsap.utils.clamp(78, 112, stage * 0.21));
  const padding = stage >= 440 ? 10 : 5;
  const maxRadius = stage / 2 - orb / 2 - padding;
  const minSafeRadius = logo / 2 + orb / 2 + (stage >= 440 ? 16 : 10);
  const radius = Math.round(Math.max(minSafeRadius, maxRadius));

  return {
    stage,
    center: stage / 2,
    logo,
    orb,
    radius,
  };
}

interface OrbitalHealthcareEcosystemProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Interactive 4-node orbital ecosystem centering the stationary Vaibhav Hospital crest.
 * Uses pure transform positioning (x = cx + R cos θ, y = cy + R sin θ) and upright nodes.
 */
export function OrbitalHealthcareEcosystem({ sectionRef }: OrbitalHealthcareEcosystemProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const spokesGroupRef = useRef<SVGGElement>(null);
  const orbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const spokeRefs = useRef<(SVGLineElement | null)[]>([]);
  const leaveTimerRef = useRef<number | null>(null);

  const [stageWidth, setStageWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return 540;
    return window.innerWidth < 640 ? Math.max(284, window.innerWidth - 32) : 540;
  });
  const [hoveredSlug, setHoveredSlug] = useState<ServiceSlug | null>(null);
  const [lockedSlug, setLockedSlug] = useState<ServiceSlug | null>(null);
  const [userPaused, setUserPaused] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => prefersReducedMotion());

  const orbitTlRef = useRef<gsap.core.Timeline | null>(null);
  const orbitAngleRef = useRef<{ theta: number }>({ theta: 0 });
  const metricsRef = useRef<OrbitMetrics>(computeOrbitMetrics(540));
  const hasEnteredRef = useRef<boolean>(false);
  const gsapActiveRef = useRef<boolean>(false);
  const isInViewRef = useRef<boolean>(false);
  const userPausedRef = useRef<boolean>(false);
  const activeSlugRef = useRef<ServiceSlug | null>(null);

  const detailRegionId = useId();
  const activeSlug = lockedSlug ?? hoveredSlug;
  const metrics = useMemo(() => computeOrbitMetrics(stageWidth), [stageWidth]);
  metricsRef.current = metrics;
  activeSlugRef.current = activeSlug;
  userPausedRef.current = userPaused;

  const activeService: ServiceDetail | null = useMemo(() => {
    if (!activeSlug) return null;
    return SERVICES.find((s) => s.slug === activeSlug) ?? null;
  }, [activeSlug]);

  const activeDoctor = useMemo(
    () => (activeService ? getDoctorById(activeService.leadDoctorId) : null),
    [activeService]
  );

  // Sync orb coordinates via pure GPU transforms without layout recalculation
  const syncOrbPositions = () => {
    const { radius } = metricsRef.current;
    const baseTheta = orbitAngleRef.current.theta;

    orbRefs.current.forEach((btn, idx) => {
      if (!btn) return;
      const angle = BASE_ANGLES[idx] + baseTheta;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      gsap.set(btn, { x, y });
    });
  };

  // Measure container cleanly outside animation frames without forced boot reflow
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = Math.round(entry.contentRect.width);
        if (nextWidth > 0) {
          setStageWidth((prev) => (Math.abs(prev - nextWidth) >= 4 ? nextWidth : prev));
        }
      }
    });
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  // Reposition orbs strictly after GSAP takes control
  useEffect(() => {
    if (gsapActiveRef.current) {
      syncOrbPositions();
    }
  }, [metrics]);

  // Helper to coordinate timeline play/pause state across hover, click-lock, manual pause, visibility & viewport
  const syncOrbitPlayback = (smooth = true) => {
    const tl = orbitTlRef.current;
    if (!tl || isReducedMotion || !hasEnteredRef.current) return;

    const shouldPause =
      userPausedRef.current ||
      Boolean(activeSlugRef.current) ||
      !isInViewRef.current ||
      (typeof document !== 'undefined' && document.visibilityState === 'hidden');

    gsap.killTweensOf(tl);

    if (shouldPause) {
      if (!tl.paused()) {
        if (smooth && isInViewRef.current) {
          gsap.to(tl, {
            timeScale: 0,
            duration: 0.32,
            ease: 'power2.out',
            onComplete: () => {
              tl.pause();
            },
          });
        } else {
          tl.timeScale(0).pause();
        }
      }
    } else {
      tl.play();
      if (smooth) {
        gsap.to(tl, {
          timeScale: 1,
          duration: 0.45,
          ease: 'power2.out',
        });
      } else {
        tl.timeScale(1);
      }
    }
  };

  // Defer GSAP setup until the section approaches the viewport so page boot stays fast
  useEffect(() => {
    const container = sectionRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => {
      setIsReducedMotion(motionQuery.matches);
    };
    motionQuery.addEventListener('change', handleMotionChange);

    if (motionQuery.matches) {
      hasEnteredRef.current = true;
      gsapActiveRef.current = false;
      return () => {
        motionQuery.removeEventListener('change', handleMotionChange);
      };
    }

    let cancelled = false;
    let ctx: gsap.Context | undefined;
    let cleanupListeners: (() => void) | undefined;

    const initMotionSystem = () => {
      if (cancelled || !sectionRef.current || !stageRef.current) return;

      gsapActiveRef.current = true;
      ctx = gsap.context(() => {
        syncOrbPositions();

        const period = window.innerWidth < 640 ? 40 : 28;
        const orbitTl = gsap.timeline({ paused: true, repeat: -1 });
        orbitTl
          .to(
            orbitAngleRef.current,
            {
              theta: Math.PI * 2,
              duration: period,
              ease: 'none',
              onUpdate: syncOrbPositions,
            },
            0
          )
          .to(
            spokesGroupRef.current,
            {
              rotation: 360,
              duration: period,
              ease: 'none',
              svgOrigin: '300 300',
            },
            0
          );

        orbitTlRef.current = orbitTl;

        const ringsDraw = gsap.utils.toArray<SVGElement>('[data-orbit-ring-draw]', stage);
        const ringsFade = gsap.utils.toArray<SVGElement>('[data-orbit-ring-fade]', stage);
        const spokes = spokeRefs.current.filter((el): el is SVGLineElement => Boolean(el));
        const orbs = orbRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));
        const rightCopy = gsap.utils.toArray<HTMLElement>('[data-about-reveal]', container);

        const startOrbitAfterEntrance = () => {
          hasEnteredRef.current = true;
          syncOrbitPlayback(false);
        };

        const entranceTl = gsap.timeline({
          onComplete: startOrbitAfterEntrance,
        });

        // 0.0 - 0.4s: Reveal stationary central hospital logo
        if (logoRef.current) {
          entranceTl.fromTo(
            logoRef.current,
            { scale: 0.9, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              ease: MOTION_TOKENS.ease.out,
              clearProps: 'transform,opacity',
            },
            0
          );
        }

        // 0.1 - 0.8s: Synchronized right-side content entrance (never delays readability)
        if (rightCopy.length) {
          entranceTl.fromTo(
            rightCopy,
            { y: MOTION_TOKENS.distance.md, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_TOKENS.duration.base,
              stagger: MOTION_TOKENS.stagger.base,
              ease: MOTION_TOKENS.ease.out,
              clearProps: 'transform,opacity',
            },
            0.1
          );
        }

        // 0.2 - 0.8s: Draw concentric orbital tracks
        if (ringsDraw.length) {
          entranceTl.fromTo(
            ringsDraw,
            { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0.2 },
            {
              strokeDashoffset: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: MOTION_TOKENS.ease.inOut,
            },
            0.2
          );
        }

        if (ringsFade.length) {
          entranceTl.fromTo(
            ringsFade,
            { opacity: 0, scale: 0.94, svgOrigin: '300 300' },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: MOTION_TOKENS.ease.out,
              clearProps: 'transform',
            },
            0.22
          );
        }

        // 0.5 - 1.2s: Sequential reveal of the four specialty orbs
        if (orbs.length) {
          entranceTl.fromTo(
            orbs,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              stagger: 0.1,
              ease: MOTION_TOKENS.ease.out,
              clearProps: 'opacity',
            },
            0.5
          );
        }

        // 0.8 - 1.4s: Reveal connecting radial spokes sequentially
        if (spokes.length) {
          entranceTl.fromTo(
            spokes,
            { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 },
            {
              strokeDashoffset: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.06,
              ease: MOTION_TOKENS.ease.inOut,
            },
            0.8
          );
        }

        // Guarantee 1.4s minimum cue mark before continuous revolution starts
        entranceTl.to({}, { duration: 0.05 }, 1.35);

        const presenceObserver = new IntersectionObserver(
          (entries) => {
            isInViewRef.current = entries.some((e) => e.isIntersecting);
            syncOrbitPlayback(true);
          },
          { threshold: 0.02 }
        );
        presenceObserver.observe(container);

        const handleVisibility = () => {
          syncOrbitPlayback(false);
        };
        document.addEventListener('visibilitychange', handleVisibility);

        cleanupListeners = () => {
          presenceObserver.disconnect();
          document.removeEventListener('visibilitychange', handleVisibility);
        };
      }, container);
    };

    const enterObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          enterObserver.disconnect();
          isInViewRef.current = true;
          initMotionSystem();
        }
      },
      { threshold: 0.12 }
    );
    enterObserver.observe(container);

    return () => {
      cancelled = true;
      motionQuery.removeEventListener('change', handleMotionChange);
      enterObserver.disconnect();
      cleanupListeners?.();
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      ctx?.revert();
      orbitTlRef.current = null;
      hasEnteredRef.current = false;
      gsapActiveRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReducedMotion]);

  // Coordinate orb scale, emphasis, and playback on interaction changes
  useEffect(() => {
    if (!hasEnteredRef.current) return;
    syncOrbitPlayback(true);

    if (isReducedMotion) return;

    orbRefs.current.forEach((btn, idx) => {
      if (!btn) return;
      const slug = SERVICES[idx]?.slug;
      const isSelected = activeSlug === slug;
      const hasAnySelection = Boolean(activeSlug);

      gsap.to(btn, {
        scale: isSelected ? 1.08 : hasAnySelection ? 0.96 : 1,
        opacity: isSelected ? 1 : hasAnySelection ? 0.65 : 1,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSlug, userPaused, isReducedMotion]);

  const clearPendingLeave = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const scheduleHoverClear = () => {
    clearPendingLeave();
    leaveTimerRef.current = window.setTimeout(() => {
      setHoveredSlug(null);
    }, 180);
  };

  const handleOrbClick = (slug: ServiceSlug) => {
    clearPendingLeave();
    setLockedSlug((prev) => (prev === slug ? null : slug));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && (lockedSlug || hoveredSlug)) {
      clearPendingLeave();
      setLockedSlug(null);
      setHoveredSlug(null);
    }
  };

  // Convert pixel radii into SVG 600x600 coordinate space cleanly inside bounds
  const vbScale = 600 / metrics.stage;
  const vbInnerR = Math.round((metrics.logo / 2 + (metrics.stage >= 440 ? 18 : 10)) * vbScale);
  const vbOrbitR = Math.round(metrics.radius * vbScale);
  const vbOuterR = Math.min(292, Math.round((metrics.radius + metrics.orb * 0.42) * vbScale));
  const vbSpokeStart = Math.round((metrics.logo / 2 + 2) * vbScale);
  const vbSpokeEnd = Math.round((metrics.radius - metrics.orb / 2 + 2) * vbScale);

  const effectivelyPaused = userPaused || Boolean(activeSlug) || isReducedMotion;

  return (
    <div
      ref={wrapperRef}
      onKeyDown={handleKeyDown}
      className="mx-auto w-full max-w-[560px]"
    >
      {/* Orbital Canvas */}
      <div
        ref={stageRef}
        className="relative mx-auto select-none"
        style={{
          width: `${metrics.stage}px`,
          height: `${metrics.stage}px`,
          background:
            'radial-gradient(50% 50% at 50% 50%, rgba(232, 248, 246, 0.95) 0%, rgba(232, 248, 246, 0.45) 56%, rgba(245, 247, 250, 0) 82%)',
        }}
      >
        {/* Concentric Orbital Rings & Dynamic Connecting Lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          {/* Inner thin gold ring */}
          <circle
            data-orbit-ring-draw
            pathLength={1}
            cx="300"
            cy="300"
            r={vbInnerR}
            stroke="#C5A45C"
            strokeOpacity="0.6"
            strokeWidth="1.25"
          />

          {/* Primary teal orbital track */}
          <circle
            data-orbit-ring-draw
            pathLength={1}
            cx="300"
            cy="300"
            r={vbOrbitR}
            stroke="#21CDC0"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Outer subtle dashed ring */}
          <circle
            data-orbit-ring-fade
            cx="300"
            cy="300"
            r={vbOuterR}
            stroke="#213360"
            strokeOpacity="0.16"
            strokeWidth="1.15"
            strokeDasharray="5 7"
          />

          {/* Rotating spokes group locked 1:1 with orbital angle */}
          <g ref={spokesGroupRef}>
            {SERVICES.map((svc, idx) => {
              const angle = BASE_ANGLES[idx];
              const x1 = 300 + vbSpokeStart * Math.cos(angle);
              const y1 = 300 + vbSpokeStart * Math.sin(angle);
              const x2 = 300 + vbSpokeEnd * Math.cos(angle);
              const y2 = 300 + vbSpokeEnd * Math.sin(angle);
              const isSelected = activeSlug === svc.slug;

              return (
                <line
                  key={svc.slug}
                  ref={(el) => {
                    spokeRefs.current[idx] = el;
                  }}
                  pathLength={1}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isSelected ? '#C5A45C' : '#0F766E'}
                  strokeOpacity={isSelected ? 0.92 : activeSlug ? 0.16 : 0.36}
                  strokeWidth={isSelected ? 2.4 : 1.3}
                  strokeLinecap="round"
                  className="transition-[stroke,stroke-opacity,stroke-width] duration-200"
                />
              );
            })}
          </g>
        </svg>

        {/* Stationary Central Vaibhav Hospital Crest */}
        <div
          ref={logoRef}
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_18px_44px_-14px_rgba(14,32,77,0.18)]"
          style={{
            width: `${metrics.logo}px`,
            height: `${metrics.logo}px`,
          }}
        >
          <picture className="block h-full w-full p-1">
            <source
              srcSet="/images/hospital-logo-sm.avif 360w, /images/hospital-logo.avif 1024w"
              sizes="(max-width: 639px) 130px, 220px"
              type="image/avif"
            />
            <source
              srcSet="/images/hospital-logo-sm.webp 360w, /images/hospital-logo.webp 1024w"
              sizes="(max-width: 639px) 130px, 220px"
              type="image/webp"
            />
            <img
              src="/images/hospital-logo.png"
              alt="Vaibhav Hospital — Caring for every stage of life crest"
              width={212}
              height={212}
              decoding="async"
              className="h-full w-full rounded-full object-contain"
            />
          </picture>
        </div>

        {/* Four Interactive Specialty Orbs (Upright Content & Accessible Targets) */}
        {SERVICES.map((svc, idx) => {
          const labels = ORB_LABELS[svc.slug];
          const isSelected = activeSlug === svc.slug;
          const initX = Math.round(metrics.radius * Math.cos(BASE_ANGLES[idx]));
          const initY = Math.round(metrics.radius * Math.sin(BASE_ANGLES[idx]));

          return (
            <button
              key={svc.slug}
              ref={(el) => {
                orbRefs.current[idx] = el;
              }}
              type="button"
              aria-pressed={lockedSlug === svc.slug}
              aria-controls={detailRegionId}
              aria-label={`${labels.ariaTitle}: ${svc.shortDescription}`}
              onMouseEnter={() => {
                clearPendingLeave();
                setHoveredSlug(svc.slug);
              }}
              onMouseLeave={scheduleHoverClear}
              onFocus={() => {
                clearPendingLeave();
                setHoveredSlug(svc.slug);
              }}
              onBlur={scheduleHoverClear}
              onClick={() => handleOrbClick(svc.slug)}
              style={{
                width: `${metrics.orb}px`,
                height: `${metrics.orb}px`,
                marginLeft: `-${metrics.orb / 2}px`,
                marginTop: `-${metrics.orb / 2}px`,
                transform: `translate3d(${initX}px, ${initY}px, 0)`,
              }}
              className={`group absolute top-1/2 left-1/2 z-20 flex cursor-pointer flex-col items-center justify-center rounded-full border p-1.5 text-center shadow-[var(--vh-shadow-card)] transition-[border-color,background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)] ${
                isSelected
                  ? 'border-[var(--vh-gold-400)] bg-white shadow-[0_14px_32px_-12px_rgba(14,32,77,0.22)]'
                  : 'border-[var(--vh-teal-400)] bg-[var(--vh-mint-50)] hover:border-[var(--vh-gold-400)] hover:bg-white'
              }`}
            >
              <span
                className={`flex shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                  metrics.orb >= 94 ? 'h-8 w-8' : 'h-6 w-6'
                } ${
                  isSelected
                    ? 'bg-[var(--vh-navy-950)] text-white'
                    : 'bg-[var(--color-bg-mint)] text-[var(--color-ink-teal-text)]'
                }`}
                aria-hidden="true"
              >
                <ServiceIcon
                  slug={svc.slug}
                  className={metrics.orb >= 94 ? 'size-4' : 'size-3.5'}
                />
              </span>
              <span
                style={{
                  fontSize: metrics.orb < 96 ? '0.64rem' : '0.75rem',
                  lineHeight: metrics.orb < 96 ? '1.12' : '1.18',
                }}
                className="mt-1 block max-w-[92%] font-semibold text-balance text-[var(--color-ink-primary)]"
              >
                {labels.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Reserved-height Interaction & Controls Bar (Zero CLS) */}
      <div
        id={detailRegionId}
        onMouseEnter={clearPendingLeave}
        onMouseLeave={scheduleHoverClear}
        onFocusCapture={clearPendingLeave}
        onBlurCapture={scheduleHoverClear}
        className="mt-5 min-h-[124px] rounded-xl border border-[var(--color-border-subtle)] bg-white p-4 shadow-[var(--vh-shadow-card)] sm:p-5"
        aria-live="polite"
      >
        {activeService && activeDoctor ? (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[var(--color-ink-gold-text)]">
                  {activeService.stageLabel}
                </span>
                <span className="text-xs text-[var(--color-ink-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs font-medium text-[var(--color-ink-teal-text)]">
                  {activeDoctor.name}
                </span>
              </div>
              <h3 className="font-display mt-1 text-lg font-semibold text-[var(--color-ink-primary)]">
                {activeService.title}
              </h3>
              <p className="mt-0.5 text-sm text-[var(--color-ink-muted)]">
                {activeService.shortDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                to={`/specialties/${activeService.slug}`}
                aria-label={`Learn more about ${activeService.title}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <span>Learn More</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
              {lockedSlug && (
                <button
                  type="button"
                  onClick={() => setLockedSlug(null)}
                  aria-label="Clear selected specialty and resume orbit"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--btn-secondary-border)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-muted)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)] hover:text-[var(--color-ink-primary)]"
                >
                  <XMarkIcon className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[var(--color-ink-primary)]">
                Four specialties connected through one hospital
              </p>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                {isReducedMotion
                  ? 'Select any specialty node to inspect clinical focus and appointment guidance.'
                  : 'Hover, focus, or tap any specialty node to pause the orbit and view care details.'}
              </p>
            </div>

            {!isReducedMotion && (
              <button
                type="button"
                aria-pressed={userPaused}
                onClick={() => setUserPaused((p) => !p)}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-[var(--color-bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
              >
                {effectivelyPaused ? (
                  <>
                    <PlayIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                    <span>Resume orbit</span>
                  </>
                ) : (
                  <>
                    <PauseIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                    <span>Pause orbit</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
