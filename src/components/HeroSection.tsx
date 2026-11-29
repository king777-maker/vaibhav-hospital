import { useEffect, useRef } from 'react';
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospital';
import { Link } from '../router';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRibbonRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ribbonEl = parallaxRibbonRef.current;
    const sectionEl = sectionRef.current;
    if (!ribbonEl || !sectionEl) return;

    const ribX = gsap.quickTo(ribbonEl, 'x', { duration: 0.9, ease: 'power3.out' });
    const ribY = gsap.quickTo(ribbonEl, 'y', { duration: 0.9, ease: 'power3.out' });

    const handleMove = (e: PointerEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      const normX = gsap.utils.clamp(-1, 1, ((e.clientX - rect.left) / rect.width - 0.5) * 2);
      const normY = gsap.utils.clamp(-1, 1, ((e.clientY - rect.top) / rect.height - 0.5) * 2);
      ribX(normX * -10);
      ribY(normY * -8);
    };

    const handleLeave = () => {
      ribX(0);
      ribY(0);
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
      className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:min-h-[calc(100dvh-5rem)] lg:pt-14 lg:pb-16"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Composition — Editorial Typography & Patient-First Actions */}
        <div className="lg:col-span-5">
          <div
            data-hero-eyebrow
            className="inline-flex items-center gap-3 text-sm font-medium text-[var(--color-ink-teal-text)]"
          >
            <span
              className="inline-block h-[2px] w-7 rounded-full bg-[var(--vh-teal-400)]"
              aria-hidden="true"
            />
            <span>Vaibhav Hospital, Kalaburagi</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display mt-5 text-[2.35rem] leading-[1.08] font-semibold tracking-[-0.025em] text-[var(--color-ink-primary)] sm:text-[3.15rem] lg:text-[3.4rem] xl:text-[3.75rem]"
          >
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                Caring for every
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                stage of life.
              </span>
            </span>
          </h1>

          <p
            data-hero-copy
            className="mt-5 max-w-[44ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-[1.075rem]"
          >
            {HOSPITAL_INFO.heroSupporting} Specialist consultation in obstetrics &amp; gynaecology,
            critical care, geriatric care, laparoscopic surgery, and pain &amp; palliative care.
          </p>

          <div data-hero-ctas className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/appointments"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--btn-primary-fg)] shadow-[var(--vh-shadow-btn)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-[var(--btn-secondary-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--btn-secondary-fg)] transition-colors duration-200 hover:border-[var(--vh-teal-500)] hover:bg-[var(--btn-secondary-bg-hover)]"
            >
              <span>Meet Our Doctors</span>
            </Link>
          </div>

          {/* Direct Contact & Landmark */}
          <div
            data-hero-phone
            className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--color-border-subtle)] pt-5 text-sm text-[var(--color-ink-muted)]"
          >
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="editorial-link tabular-nums inline-flex min-h-[44px] items-center gap-2 font-semibold text-[var(--color-ink-primary)]"
            >
              <PhoneIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
              <span>{HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden text-[var(--color-border-strong)] sm:inline" aria-hidden="true">
              |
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

        {/* Right Composition — Authentic Doctors Portrait */}
        <div className="relative lg:col-span-7 lg:pt-2">
          <svg
            ref={parallaxRibbonRef}
            className="pointer-events-none absolute -top-6 -right-4 -left-4 z-0 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] opacity-90"
            viewBox="0 0 760 440"
            fill="none"
            aria-hidden="true"
          >
            <path
              data-hero-ribbon
              pathLength={1}
              d="M 18 355 C 120 342, 195 215, 325 148 C 460 78, 590 92, 742 36"
              stroke="#21CDC0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.55"
            />
            <path
              data-hero-ribbon
              pathLength={1}
              d="M 48 390 C 175 385, 290 290, 420 230 C 535 178, 635 175, 735 140"
              stroke="#C5A45C"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeOpacity="0.45"
            />
          </svg>

          <figure className="relative z-10 m-0">
            <div data-hero-portrait className="portrait-canopy-frame relative overflow-hidden pt-3 sm:pt-4">
              <div
                aria-hidden="true"
                className="mx-auto mb-1 h-[2px] w-24 rounded-full bg-[var(--vh-gold-400)] opacity-75"
              />
              <picture className="block aspect-[2000/986] w-full">
                <source
                  srcSet="/images/doctors-portrait-480.avif 640w, /images/doctors-portrait-mobile.avif 1000w, /images/doctors-portrait.avif 2000w"
                  sizes="(max-width: 1023px) 92vw, 680px"
                  type="image/avif"
                />
                <source
                  srcSet="/images/doctors-portrait-480.webp 640w, /images/doctors-portrait-mobile.webp 1000w, /images/doctors-portrait.webp 2000w"
                  sizes="(max-width: 1023px) 92vw, 680px"
                  type="image/webp"
                />
                <img
                  src="/images/doctors-portrait.png"
                  alt="Dr. Shreyanka Nanda Badsheshi and Dr. Vaibhav Badsheshi of Vaibhav Hospital"
                  width={2000}
                  height={986}
                  fetchPriority="high"
                  decoding="sync"
                  className="block h-auto w-full object-cover object-top"
                />
              </picture>
            </div>

            <figcaption className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              {DOCTORS.map((doc) => (
                <div
                  key={doc.id}
                  data-hero-doctor
                  className={`border-t-2 pt-3 ${
                    doc.side === 'left'
                      ? 'border-[var(--vh-teal-400)]'
                      : 'border-[var(--vh-gold-400)]'
                  }`}
                >
                  <p className="font-display text-base font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[1.06rem]">
                    {doc.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--color-ink-teal-text)]">
                    {doc.qualifications}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)] sm:text-[13px]">
                    {doc.role}
                  </p>
                </div>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
