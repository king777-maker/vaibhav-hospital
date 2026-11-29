import { useRef } from 'react';
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { DoctorPortrait } from '../components/DoctorPortrait';
import { DOCTORS, getServiceBySlug, HOSPITAL_INFO } from '../data/hospital';
import { MOTION_TOKENS } from '../motion/tokens';
import { useDeferredScrollMotion } from '../motion/useDeferredAnimation';
import { Link } from '../router';

export function DoctorsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useDeferredScrollMotion(pageRef, () => {
    const articles = gsap.utils.toArray<HTMLElement>('[data-doctor-row]', pageRef.current);
    if (!articles.length) return;
    gsap.fromTo(
      articles,
      { y: MOTION_TOKENS.distance.md, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: MOTION_TOKENS.duration.base,
        stagger: 0.14,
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
            Medical Leadership
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem]">
            Our doctors
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Meet the consultant specialists at Vaibhav Hospital, Kalaburagi. Contact our desk
            directly to confirm consultation timings.
          </p>
        </div>

        <div className="mt-12 space-y-16">
          {DOCTORS.map((doc, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={doc.id}
                data-doctor-row
                className="grid grid-cols-1 items-center gap-8 border-t border-[var(--color-border-subtle)] pt-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-4 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <DoctorPortrait
                    doctor={doc}
                    sizes="(max-width: 1023px) 90vw, 340px"
                    className="max-w-[340px]"
                  />
                </div>

                <div className={`lg:col-span-8 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="text-sm font-semibold text-[var(--color-ink-teal-text)]">
                    {doc.qualifications}
                  </p>
                  <h2 className="font-display mt-1.5 text-2xl font-semibold text-[var(--color-ink-primary)] sm:text-3xl">
                    {doc.name}
                  </h2>
                  <p className="mt-1.5 text-base font-medium text-[var(--color-ink-secondary)]">
                    {doc.role}
                  </p>

                  <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                    <p className="text-xs font-semibold text-[var(--color-ink-muted)]">
                      Published Care Focus
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--color-ink-primary)]">
                      {doc.approvedFocus.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--vh-teal-400)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="cta-primary-motion inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
                    >
                      <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
                      <span>Call for Consultation</span>
                    </a>

                    {doc.relatedServiceSlugs.map((slug) => {
                      const svc = getServiceBySlug(slug);
                      if (!svc) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/specialties/${slug}`}
                          className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
                        >
                          <span>{svc.title}</span>
                          <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
