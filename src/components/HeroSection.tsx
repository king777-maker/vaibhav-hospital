import { useEffect, useRef } from 'react';
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospital';
import { Link } from '../router';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRibbonRef = useRef<SVGSVGElement>(null);
  const parallaxFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ribbonEl = parallaxRibbonRef.current;
    const frameEl = parallaxFrameRef.current;
    const sectionEl = sectionRef.current;
    if (!ribbonEl || !sectionEl) return;

    const ribX = gsap.quickTo(ribbonEl, 'x', { duration: 0.9, ease: 'power3.out' });
    const ribY = gsap.quickTo(ribbonEl, 'y', { duration: 0.9, ease: 'power3.out' });
    const frameX = frameEl ? gsap.quickTo(frameEl, 'x', { duration: 1.0, ease: 'power3.out' }) : null;
    const frameY = frameEl ? gsap.quickTo(frameEl, 'y', { duration: 1.0, ease: 'power3.out' }) : null;

    const handleMove = (e: PointerEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      const normX = gsap.utils.clamp(-1, 1, ((e.clientX - rect.left) / rect.width - 0.5) * 2);
      const normY = gsap.utils.clamp(-1, 1, ((e.clientY - rect.top) / rect.height - 0.5) * 2);
      ribX(normX * -12);
      ribY(normY * -9);
      frameX?.(normX * 6);
      frameY?.(normY * 4);
    };

    const handleLeave = () => {
      ribX(0);
      ribY(0);
      frameX?.(0);
      frameY?.(0);
    };

    sectionEl.addEventListener('pointermove', handleMove);
    sectionEl.addEventListener('pointerleave', handleLeave);

    return () => {
      sectionEl.removeEventListener('pointermove', handleMove);
      sectionEl.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="hero-architectural-surface relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:flex lg:min-h-[min(calc(100dvh-4.5rem),760px)] lg:items-center lg:py-12"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Composition — Editorial Hierarchy & Direct Hospital Actions */}
        <div className="relative z-10 lg:col-span-5 lg:pt-4">
          <div
            data-hero-eyebrow
            className="inline-flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--color-ink-teal-text)] uppercase sm:text-[13px]"
          >
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="h-[2px] w-6 rounded-full bg-[var(--vh-teal-400)]" />
              <span className="h-[2px] w-2.5 rounded-full bg-[var(--vh-gold-400)]" />
            </span>
            <span>Vaibhav Hospital · Kalaburagi</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display mt-5 text-[clamp(2.35rem,5.2vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[var(--color-ink-primary)]"
          >
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                Specialist care
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                for every{' '}
                <span className="text-[var(--color-ink-teal-text)]">stage of life.</span>
              </span>
            </span>
          </h1>

          <p
            data-hero-copy
            className="mt-5 max-w-[42ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-[1.06rem]"
          >
            {HOSPITAL_INFO.heroSupporting}
          </p>

          <div data-hero-ctas className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/appointments"
              className="cta-primary-motion group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--btn-primary-fg)] shadow-[var(--vh-shadow-btn)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
            >
              <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
              <span>Book Appointment</span>
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/doctors"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-6 py-3 text-[15px] font-semibold text-[var(--btn-secondary-fg)] transition-colors duration-200 hover:border-[var(--vh-teal-500)] hover:bg-[var(--btn-secondary-bg-hover)]"
            >
              <span>Meet Our Doctors</span>
            </Link>
          </div>

          {/* Direct Contact & Landmark Bar */}
          <div
            data-hero-phone
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--color-border-subtle)] pt-5 text-sm text-[var(--color-ink-muted)]"
          >
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="editorial-link tabular-nums inline-flex min-h-[44px] items-center gap-2 font-semibold text-[var(--color-ink-primary)]"
            >
              <PhoneIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
              <span>{HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden text-[var(--color-border-strong)] sm:inline" aria-hidden="true">
              /
            </span>
            <a
              href={HOSPITAL_INFO.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink-primary)]"
            >
              <MapPinIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
              <span>Old Jewargi Road, Kalaburagi</span>
            </a>
          </div>
        </div>

        {/* Right Composition — Open Layered Architectural Portrait Staging (Zero Boxed Frame) */}
        <div className="relative lg:col-span-7 lg:pt-1">
          <figure className="relative m-0">
            <div className="relative pt-4 sm:pt-6">
              {/* Layer 0: Architectural Depth Backplate & Framing Lines (heads break cleanly above horizon) */}
              <div
                ref={parallaxFrameRef}
                data-hero-depth
                aria-hidden="true"
                className="pointer-events-none absolute top-[24%] right-3 bottom-0 left-5 border border-[var(--color-border-subtle)] bg-white/85"
              >
                <span className="absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[var(--vh-teal-400)]" />
                <span className="absolute -right-px -bottom-px h-4 w-4 border-r-2 border-b-2 border-[var(--vh-gold-400)]" />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-[var(--color-bg-mint)]/55" />
              </div>

              {/* Organic Tree-of-Life SVG Branch Linework Weaving Behind Doctors */}
              <svg
                ref={parallaxRibbonRef}
                className="pointer-events-none absolute -top-2 -right-4 -left-4 z-0 h-[calc(100%+0.75rem)] w-[calc(100%+2rem)]"
                viewBox="0 0 760 440"
                fill="none"
                aria-hidden="true"
              >
                <path
                  data-hero-ribbon
                  pathLength={1}
                  d="M 14 344 C 118 332, 198 188, 336 122 C 472 56, 608 72, 746 28"
                  stroke="#21CDC0"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeOpacity="0.65"
                />
                <path
                  data-hero-ribbon
                  pathLength={1}
                  d="M 38 386 C 176 378, 282 268, 424 202 C 544 146, 646 144, 742 108"
                  stroke="#C5A45C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeOpacity="0.58"
                />
                <path
                  data-hero-ribbon
                  pathLength={1}
                  d="M 284 152 C 334 102, 398 54, 476 26"
                  stroke="#0F766E"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeOpacity="0.35"
                />
              </svg>

              {/* Layer 1: Authentic Transparent-Cutout Doctors Portrait (Zero Rounded Frame Clip) */}
              <div data-hero-portrait className="relative z-10 px-2 sm:px-6">
                <picture className="block aspect-[2000/986] w-full">
                  <source
                    srcSet="/images/doctors-portrait-cutout-480.avif 640w, /images/doctors-portrait-cutout-mobile.avif 1000w, /images/doctors-portrait-cutout.avif 2000w"
                    sizes="(max-width: 1023px) 92vw, 720px"
                    type="image/avif"
                  />
                  <source
                    srcSet="/images/doctors-portrait-cutout-480.webp 640w, /images/doctors-portrait-cutout-mobile.webp 1000w, /images/doctors-portrait-cutout.webp 2000w"
                    sizes="(max-width: 1023px) 92vw, 720px"
                    type="image/webp"
                  />
                  <img
                    src="/images/doctors-portrait-cutout.png"
                    alt="Dr. Shreyanka Nanda Badsheshi and Dr. Vaibhav Badsheshi of Vaibhav Hospital"
                    width={2000}
                    height={986}
                    fetchPriority="high"
                    decoding="sync"
                    className="block h-auto w-full object-cover object-top"
                  />
                </picture>
              </div>
            </div>

            {/* Layer 2: Split Architectural Horizon Bar & Open Consultant Plaques */}
            <div data-hero-horizon aria-hidden="true" className="relative z-20 flex h-[2px] w-full origin-left">
              <span className="h-full w-1/2 bg-[var(--vh-teal-400)]" />
              <span className="h-full w-1/2 bg-[var(--vh-gold-400)]" />
            </div>

            <figcaption className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
              {DOCTORS.map((doc, idx) => (
                <div
                  key={doc.id}
                  data-hero-doctor
                  className="flex items-start justify-between gap-3 pt-1"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[var(--color-ink-muted)] uppercase">
                      0{idx + 1} · Consultant
                    </p>
                    <p className="font-display mt-0.5 text-base font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[1.08rem]">
                      {doc.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--color-ink-teal-text)]">
                      {doc.qualifications}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)] sm:text-[13px]">
                      {doc.role}
                    </p>
                  </div>
                </div>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
