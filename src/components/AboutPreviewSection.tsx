import { useRef } from 'react';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { HOSPITAL_INFO } from '../data/hospital';
import { MOTION_TOKENS } from '../motion/tokens';
import { useDeferredScrollMotion } from '../motion/useDeferredAnimation';
import { Link } from '../router';

export function AboutPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useDeferredScrollMotion(sectionRef, () => {
    const lines = gsap.utils.toArray<SVGPathElement>('[data-about-branch]', sectionRef.current);
    const textItems = gsap.utils.toArray<HTMLElement>('[data-about-reveal]', sectionRef.current);

    if (lines.length) {
      gsap.fromTo(
        lines,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.0,
          stagger: 0.12,
          ease: MOTION_TOKENS.ease.inOut,
        }
      );
    }

    if (textItems.length) {
      gsap.fromTo(
        textItems,
        { y: MOTION_TOKENS.distance.md, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_TOKENS.duration.base,
          stagger: MOTION_TOKENS.stagger.base,
          ease: MOTION_TOKENS.ease.out,
          clearProps: 'transform,opacity',
        }
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[var(--color-bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left: Tree-Inspired Emblem & Organic Branch Linework */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <svg
            className="h-72 w-full max-w-[340px]"
            viewBox="0 0 340 280"
            fill="none"
            aria-hidden="true"
          >
            <path
              data-about-branch
              pathLength={1}
              d="M 170 256 C 170 202, 166 158, 170 112"
              stroke="#C5A45C"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              data-about-branch
              pathLength={1}
              d="M 170 138 C 122 122, 82 94, 48 56"
              stroke="#21CDC0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              data-about-branch
              pathLength={1}
              d="M 170 132 C 216 112, 256 86, 294 48"
              stroke="#21CDC0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              data-about-branch
              pathLength={1}
              d="M 170 226 C 126 232, 90 246, 54 262"
              stroke="#0E204D"
              strokeOpacity="0.22"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              data-about-branch
              pathLength={1}
              d="M 170 226 C 214 232, 250 246, 286 262"
              stroke="#0E204D"
              strokeOpacity="0.22"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              data-about-branch
              pathLength={1}
              d="M 170 112 C 154 78, 128 54, 102 32"
              stroke="#0F766E"
              strokeOpacity="0.45"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              data-about-branch
              pathLength={1}
              d="M 170 112 C 188 76, 214 52, 238 30"
              stroke="#C5A45C"
              strokeOpacity="0.55"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-[var(--vh-shadow-soft)]">
            <picture>
              <source
                srcSet="/images/hospital-logo-sm.avif 360w, /images/hospital-logo.avif 1024w"
                sizes="112px"
                type="image/avif"
              />
              <source
                srcSet="/images/hospital-logo-sm.webp 360w, /images/hospital-logo.webp 1024w"
                sizes="112px"
                type="image/webp"
              />
              <img
                src="/images/hospital-logo-sm.png"
                alt="Vaibhav Hospital tree-of-life emblem"
                width={112}
                height={112}
                loading="lazy"
                className="h-full w-full rounded-full object-contain"
              />
            </picture>
          </div>
        </div>

        {/* Right: Concise Editorial Introduction */}
        <div className="lg:col-span-7">
          <p data-about-reveal className="text-sm font-medium text-[var(--color-ink-teal-text)]">
            About Vaibhav Hospital
          </p>
          <h2
            id="about-heading"
            data-about-reveal
            className="font-display mt-2 max-w-[22ch] text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.35rem]"
          >
            Grounded in attentive care across every stage of life
          </h2>
          <p
            data-about-reveal
            className="mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--color-ink-muted)]"
          >
            Located on Old Jewargi Road beside Chincholi Eye Hospital in Kalaburagi,{' '}
            {HOSPITAL_INFO.name} brings together specialist obstetrics &amp; gynaecology and
            critical care &amp; geriatric medicine under one roof.
          </p>
          <p
            data-about-reveal
            className="mt-4 max-w-[56ch] text-base leading-relaxed text-[var(--color-ink-muted)]"
          >
            From safe and comfortable delivery care and minimally invasive laparoscopic procedures
            to dedicated elderly support and compassionate pain management, our care philosophy is
            built around clarity, calm guidance, and direct access to your consultant doctors.
          </p>

          <div data-about-reveal className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
            >
              <span>Read about Vaibhav Hospital</span>
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
