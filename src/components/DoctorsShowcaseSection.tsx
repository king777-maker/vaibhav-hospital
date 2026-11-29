import { useRef, useState } from 'react';
import { ArrowRightIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { DOCTORS, getServiceBySlug } from '../data/hospital';
import { MOTION_TOKENS } from '../motion/tokens';
import { useDeferredScrollMotion } from '../motion/useDeferredAnimation';
import { Link } from '../router';

export function DoctorsShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useDeferredScrollMotion(sectionRef, () => {
    const panels = gsap.utils.toArray<HTMLElement>('[data-doctor-showcase]', sectionRef.current);
    if (!panels.length) return;

    gsap.fromTo(
      panels,
      { y: MOTION_TOKENS.distance.md, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: MOTION_TOKENS.duration.slow,
        stagger: 0.14,
        ease: MOTION_TOKENS.ease.out,
        clearProps: 'transform,opacity',
      }
    );
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="doctors-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
              Consultant Leadership
            </p>
            <h2
              id="doctors-heading"
              className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.25rem]"
            >
              Meet our doctors
            </h2>
          </div>
          <Link
            to="/doctors"
            className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]"
          >
            <span>View dedicated doctor profiles</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Independent alternating editorial compositions (not generic boxed staff cards) */}
        <div className="mt-12 space-y-16 lg:space-y-20">
          {DOCTORS.map((doc, idx) => {
            const isExpanded = expandedId === doc.id;
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={doc.id}
                data-doctor-showcase
                className="grid grid-cols-1 items-center gap-8 border-t border-[var(--color-border-subtle)] pt-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Portrait Column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="doctor-arch-frame mx-auto max-w-[380px] overflow-hidden pt-3">
                    <div
                      aria-hidden="true"
                      className={`mx-auto mb-1 h-[2px] w-20 rounded-full ${
                        doc.id === 'shreyanka'
                          ? 'bg-[var(--vh-teal-400)]'
                          : 'bg-[var(--vh-gold-400)]'
                      }`}
                    />
                    <picture
                      className="block w-full"
                      style={{ aspectRatio: `${doc.imageWidth} / ${doc.imageHeight}` }}
                    >
                      <source
                        srcSet={`${doc.imageAvif480} 600w, ${doc.imageAvif} 1100w`}
                        sizes="(max-width: 1023px) 90vw, 380px"
                        type="image/avif"
                      />
                      <source
                        srcSet={`${doc.imageWebp480} 600w, ${doc.imageWebp} 1100w`}
                        sizes="(max-width: 1023px) 90vw, 380px"
                        type="image/webp"
                      />
                      <img
                        src={doc.imagePng}
                        alt={`${doc.name}, ${doc.role}`}
                        width={doc.imageWidth}
                        height={doc.imageHeight}
                        loading="lazy"
                        className="block h-auto w-full object-cover object-top"
                      />
                    </picture>
                  </div>
                </div>

                {/* Independent Typographic Profile Column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-sm font-semibold text-[var(--color-ink-teal-text)]">
                    {doc.qualifications}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2rem]">
                    {doc.name}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[var(--color-ink-secondary)]">
                    {doc.role}
                  </p>

                  {/* Related published services */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {doc.relatedServiceSlugs.map((slug) => {
                      const service = getServiceBySlug(slug);
                      if (!service) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/specialties/${slug}`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink-primary)] transition-colors duration-200 hover:border-[var(--vh-teal-500)] hover:bg-[var(--color-bg-mint)]"
                        >
                          <span>{service.title}</span>
                          <ArrowRightIcon className="size-3.5 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>

                  {/* Expandable approved professional information */}
                  <div className="mt-6">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`scope-${doc.id}`}
                      onClick={() => setExpandedId(isExpanded ? null : doc.id)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--color-ink-secondary)] transition-colors duration-200 hover:text-[var(--color-ink-primary)]"
                    >
                      <span>{isExpanded ? 'Hide consultation focus' : 'View consultation focus'}</span>
                      <ChevronDownIcon
                        className={`size-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div
                        id={`scope-${doc.id}`}
                        className="mt-3 border-l-2 border-[var(--vh-teal-400)] pl-4"
                      >
                        <ul className="space-y-1.5 text-sm text-[var(--color-ink-muted)]">
                          {doc.approvedFocus.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <p className="mt-2 text-xs text-[var(--color-ink-muted)]">
                          Schedule directly with the hospital desk via +91 89518 06316.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
