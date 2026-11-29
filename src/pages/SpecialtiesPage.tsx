import { useRef } from 'react';
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { ServiceIcon } from '../components/ServiceIcon';
import { getDoctorById, SERVICES } from '../data/hospital';
import { MOTION_TOKENS } from '../motion/tokens';
import { useDeferredScrollMotion } from '../motion/useDeferredAnimation';
import { Link } from '../router';

export function SpecialtiesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useDeferredScrollMotion(pageRef, () => {
    const rows = gsap.utils.toArray<HTMLElement>('[data-specialty-page-row]', pageRef.current);
    if (!rows.length) return;
    gsap.fromTo(
      rows,
      { y: MOTION_TOKENS.distance.sm, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: MOTION_TOKENS.duration.base,
        stagger: MOTION_TOKENS.stagger.base,
        ease: MOTION_TOKENS.ease.out,
        clearProps: 'transform,opacity',
      }
    );
  });

  return (
    <div ref={pageRef} className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
            Published Medical Services
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem]">
            Specialties &amp; services
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Explore the four clinical care services offered at Vaibhav Hospital, Kalaburagi. Select
            any specialty below to view consultant guidance and appointment details.
          </p>
        </div>

        {/* Alternating Editorial Rows */}
        <div className="mt-12 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
          {SERVICES.map((service, index) => {
            const lead = getDoctorById(service.leadDoctorId);
            return (
              <article
                key={service.slug}
                data-specialty-page-row
                className="grid grid-cols-1 items-center gap-8 py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--service-icon-bg)]">
                      <ServiceIcon slug={service.slug} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--color-ink-teal-text)]">
                        0{index + 1} · {service.stageLabel}
                      </p>
                      <h2 className="font-display text-2xl font-semibold text-[var(--color-ink-primary)]">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 text-base text-[var(--color-ink-muted)]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-xs font-semibold text-[var(--color-ink-muted)]">
                    Consultant Lead
                  </p>
                  <p className="font-display mt-1 text-base font-semibold text-[var(--color-ink-primary)]">
                    {lead.name}
                  </p>
                  <p className="text-xs font-medium text-[var(--color-ink-teal-text)]">
                    {lead.qualifications}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                  <Link
                    to={`/specialties/${service.slug}`}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
                  >
                    <span>View {service.title}</span>
                    <ArrowRightIcon
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/appointments"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
                  >
                    <PhoneIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                    <span>Book</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
