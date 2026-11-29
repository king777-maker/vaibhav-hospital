import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import {
  getDoctorById,
  SERVICES,
  type ServiceDetail,
  type ServiceSlug,
} from '../data/hospital';
import { MOTION_TOKENS, prefersReducedMotion } from '../motion/tokens';
import { useDeferredScrollMotion } from '../motion/useDeferredAnimation';
import { Link } from '../router';
import { ServiceIcon } from './ServiceIcon';

function SpecialtyRowLabel({ service }: { service: ServiceDetail }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--service-icon-bg)]">
        <ServiceIcon slug={service.slug} />
      </span>
      <div>
        <p className="text-xs font-medium text-[var(--color-ink-teal-text)]">
          {service.stageLabel}
        </p>
        <h3 className="font-display mt-0.5 text-lg font-semibold text-[var(--color-ink-primary)]">
          {service.title}
        </h3>
        <p className="mt-0.5 text-sm text-[var(--color-ink-muted)] lg:hidden">
          {service.shortDescription}
        </p>
      </div>
    </div>
  );
}

export function SpecialtyDiscoverySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<unknown>(null);
  const flipModuleRef = useRef<typeof import('gsap/Flip').Flip | null>(null);
  const [activeSlug, setActiveSlug] = useState<ServiceSlug>(SERVICES[0].slug);

  const activeService = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];
  const leadDoctor = getDoctorById(activeService.leadDoctorId);

  const handleSelect = async (slug: ServiceSlug, focusTab = false) => {
    if (slug === activeSlug) return;
    if (!prefersReducedMotion() && listRef.current) {
      if (!flipModuleRef.current) {
        const { Flip } = await import('gsap/Flip');
        gsap.registerPlugin(Flip);
        flipModuleRef.current = Flip;
      }
      const indicator = listRef.current.querySelector('[data-flip-indicator]');
      if (indicator && flipModuleRef.current) {
        flipStateRef.current = flipModuleRef.current.getState(indicator);
      }
    }
    setActiveSlug(slug);
    if (focusTab) {
      window.requestAnimationFrame(() => {
        document.getElementById(`tab-${slug}`)?.focus();
      });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIndex = (index + 1) % SERVICES.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SERVICES.length) % SERVICES.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = SERVICES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    void handleSelect(SERVICES[nextIndex].slug, true);
  };

  useEffect(() => {
    if (flipStateRef.current && flipModuleRef.current) {
      flipModuleRef.current.from(flipStateRef.current as Parameters<typeof flipModuleRef.current.from>[0], {
        duration: 0.34,
        ease: 'power3.out',
        absolute: false,
      });
      flipStateRef.current = null;
    }

    if (!prefersReducedMotion() && detailRef.current) {
      gsap.fromTo(
        detailRef.current,
        { y: 8, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_TOKENS.duration.fast,
          ease: MOTION_TOKENS.ease.out,
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [activeSlug]);

  useDeferredScrollMotion(sectionRef, () => {
    const rows = gsap.utils.toArray<HTMLElement>('[data-specialty-row]', sectionRef.current);
    if (!rows.length) return;

    gsap.fromTo(
      rows,
      { y: MOTION_TOKENS.distance.sm, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: MOTION_TOKENS.duration.base,
        stagger: MOTION_TOKENS.stagger.tight,
        ease: MOTION_TOKENS.ease.out,
        clearProps: 'transform,opacity',
      }
    );
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="specialties-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
              Specialties &amp; services
            </p>
            <h2
              id="specialties-heading"
              className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.2rem]"
            >
              Focused care across four clinical pillars
            </h2>
          </div>
          <Link
            to="/specialties"
            className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]"
          >
            <span>Explore all specialties</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile disclosure list (valid ARIA without tablist child violations) */}
        <div className="mt-10 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)] lg:hidden">
          {SERVICES.map((service) => {
            const isSelected = service.slug === activeSlug;
            return (
              <div key={service.slug} data-specialty-row className="relative">
                <button
                  type="button"
                  aria-expanded={isSelected}
                  aria-controls={`mobile-panel-${service.slug}`}
                  onClick={() => void handleSelect(service.slug)}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[var(--color-bg-mint)]/65'
                      : 'hover:bg-[var(--color-bg-canvas)]'
                  }`}
                >
                  <SpecialtyRowLabel service={service} />
                  <ArrowRightIcon
                    className={`size-5 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-0.5 text-[var(--color-ink-teal-text)]'
                        : 'text-[var(--color-ink-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isSelected && (
                  <div
                    id={`mobile-panel-${service.slug}`}
                    className="flex flex-wrap items-center gap-3 bg-[var(--color-bg-mint)]/40 px-4 pt-1 pb-4"
                  >
                    <Link
                      to={`/specialties/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-ink-primary)]"
                    >
                      <span>View {service.title}</span>
                    </Link>
                    <Link
                      to="/appointments"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-white"
                    >
                      <span>Book Appointment</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop interactive tabs with GSAP Flip active indicator */}
        <div className="mt-10 hidden grid-cols-12 gap-12 lg:grid">
          <div
            ref={listRef}
            role="tablist"
            aria-label="Hospital specialties"
            className="col-span-6 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]"
          >
            {SERVICES.map((service, index) => {
              const isSelected = service.slug === activeSlug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  data-specialty-row
                  id={`tab-${service.slug}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${service.slug}`}
                  onClick={() => void handleSelect(service.slug)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[var(--color-bg-mint)]/65'
                      : 'hover:bg-[var(--color-bg-canvas)]'
                  }`}
                >
                  {isSelected && (
                    <span
                      data-flip-id="specialty-active-bar"
                      data-flip-indicator
                      aria-hidden="true"
                      className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-[var(--vh-teal-400)]"
                    />
                  )}
                  <SpecialtyRowLabel service={service} />
                  <ArrowRightIcon
                    className={`size-5 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-0.5 text-[var(--color-ink-teal-text)]'
                        : 'text-[var(--color-ink-muted)] group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            ref={detailRef}
            role="tabpanel"
            id={`panel-${activeService.slug}`}
            aria-labelledby={`tab-${activeService.slug}`}
            className="col-span-6 flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-teal-text)]">
                  <ServiceIcon
                    slug={activeService.slug}
                    className="size-4 text-[var(--color-ink-teal-text)]"
                  />
                  <span>{activeService.stageLabel}</span>
                </span>
                <span className="h-[2px] w-12 rounded-full bg-[var(--vh-gold-400)]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)]">
                {activeService.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                {activeService.shortDescription}
              </p>

              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                  Consultant Lead
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-[var(--color-ink-primary)]">
                  {leadDoctor.name}
                </p>
                <p className="text-xs font-semibold text-[var(--color-ink-teal-text)]">
                  {leadDoctor.qualifications} — {leadDoctor.role}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/specialties/${activeService.slug}`}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-fg)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <span>View {activeService.title}</span>
                <ArrowRightIcon
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/appointments"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--btn-secondary-fg)] transition-colors duration-200 hover:bg-[var(--btn-secondary-bg-hover)]"
              >
                <PhoneIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
