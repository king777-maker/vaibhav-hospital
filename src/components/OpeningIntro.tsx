import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { HOSPITAL_INFO } from '../data/hospital';
import { MOTION_TOKENS, prefersReducedMotion } from '../motion/tokens';

interface OpeningIntroProps {
  onRevealHero: () => void;
  onFinish: () => void;
}

export function OpeningIntro({ onRevealHero, onFinish }: OpeningIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stemPathRef = useRef<SVGPathElement>(null);
  const leftBranchRef = useRef<SVGPathElement>(null);
  const rightBranchRef = useRef<SVGPathElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onRevealHero();
        onFinish();
        return;
      }

      gsap.set(logoWrapRef.current, { autoAlpha: 0, scale: 0.9 });
      gsap.set([titleRef.current, taglineRef.current], { autoAlpha: 0, y: 12 });

      const tl = gsap.timeline({
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.display = 'none';
          onFinish();
        },
      });

      if (stemPathRef.current) {
        tl.to(
          stemPathRef.current,
          { strokeDashoffset: 0, duration: 0.24, ease: MOTION_TOKENS.ease.inOut },
          0
        );
      }

      if (leftBranchRef.current && rightBranchRef.current && ringRef.current) {
        tl.to(
          [leftBranchRef.current, rightBranchRef.current, ringRef.current],
          { strokeDashoffset: 0, duration: 0.28, ease: MOTION_TOKENS.ease.smooth },
          0.16
        );
      }

      tl.to(
        logoWrapRef.current,
        { autoAlpha: 1, scale: 1, duration: 0.28, ease: MOTION_TOKENS.ease.out },
        0.14
      );

      tl.to(
        titleRef.current,
        { autoAlpha: 1, y: 0, duration: 0.2, ease: MOTION_TOKENS.ease.out },
        0.24
      ).to(
        taglineRef.current,
        { autoAlpha: 1, y: 0, duration: 0.2, ease: MOTION_TOKENS.ease.out },
        0.28
      );

      tl.call(onRevealHero, [], 0.2).to(
        overlayRef.current,
        {
          autoAlpha: 0,
          y: -8,
          duration: 0.42,
          ease: MOTION_TOKENS.ease.inOut,
          onStart: () => {
            if (overlayRef.current) overlayRef.current.style.pointerEvents = 'none';
          },
        },
        0.34
      );
    },
    { scope: overlayRef }
  );

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg-canvas)] px-6"
      role="presentation"
    >
      <div className="relative flex flex-col items-center text-center">
        <svg
          className="pointer-events-none absolute -top-10 h-60 w-72 sm:h-64 sm:w-80"
          viewBox="0 0 320 260"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={stemPathRef}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M 24 198 C 90 194, 132 162, 160 124 C 188 86, 234 52, 296 46"
            stroke="#21CDC0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            ref={leftBranchRef}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M 160 124 C 122 104, 88 84, 58 58"
            stroke="#21CDC0"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            ref={rightBranchRef}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M 160 124 C 194 148, 228 164, 268 172"
            stroke="#C5A45C"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle
            ref={ringRef}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            cx="160"
            cy="104"
            r="68"
            stroke="#21CDC0"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
        </svg>

        <div
          ref={logoWrapRef}
          className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-[var(--vh-shadow-soft)] will-change-transform sm:h-32 sm:w-32"
        >
          <picture>
            <source
              srcSet="/images/hospital-logo-sm.avif 360w, /images/hospital-logo.avif 1024w"
              sizes="128px"
              type="image/avif"
            />
            <source
              srcSet="/images/hospital-logo-sm.webp 360w, /images/hospital-logo.webp 1024w"
              sizes="128px"
              type="image/webp"
            />
            <img
              src="/images/hospital-logo-sm.png"
              alt="Vaibhav Hospital emblem"
              width={128}
              height={128}
              className="h-full w-full rounded-full object-contain"
              decoding="sync"
            />
          </picture>
        </div>

        <p
          ref={titleRef}
          className="font-display relative z-10 mt-5 text-xl font-semibold tracking-wide text-[var(--color-ink-primary)] sm:text-2xl"
        >
          {HOSPITAL_INFO.name}
        </p>
        <p
          ref={taglineRef}
          className="relative z-10 mt-1.5 text-sm font-medium text-[var(--color-ink-teal-text)] sm:text-base"
        >
          {HOSPITAL_INFO.tagline}
        </p>
      </div>
    </div>
  );
}
